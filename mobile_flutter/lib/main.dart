import 'package:flutter/material.dart';
import 'models/concept_models.dart';
import 'services/api_service.dart';
import 'screens/concept_detail_screen.dart';
import 'screens/quiz_arena_screen.dart';
import 'screens/games_arcade_screen.dart';
import 'screens/profile_auth_screen.dart';

void main() {
  runApp(const KodAtlasApp());
}

class KodAtlasApp extends StatefulWidget {
  const KodAtlasApp({super.key});

  @override
  State<KodAtlasApp> createState() => _KodAtlasAppState();
}

class _KodAtlasAppState extends State<KodAtlasApp> {
  ThemeMode _themeMode = ThemeMode.system;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'KodAtlas — Yazılım Eğitim Platformu',
      debugShowCheckedModeBanner: false,
      themeMode: _themeMode,
      theme: ThemeData(
        useMaterial3: true,
        colorSchemeSeed: const Color(0xFF4F46E5),
        brightness: Brightness.light,
      ),
      darkTheme: ThemeData(
        useMaterial3: true,
        colorSchemeSeed: const Color(0xFF6366F1),
        brightness: Brightness.dark,
      ),
      home: KodAtlasHomeShell(
        onToggleTheme: () {
          setState(() {
            _themeMode = _themeMode == ThemeMode.dark ? ThemeMode.light : ThemeMode.dark;
          });
        },
      ),
    );
  }
}

class KodAtlasHomeShell extends StatefulWidget {
  final VoidCallback onToggleTheme;

  const KodAtlasHomeShell({super.key, required this.onToggleTheme});

  @override
  State<KodAtlasHomeShell> createState() => _KodAtlasHomeShellState();
}

class _KodAtlasHomeShellState extends State<KodAtlasHomeShell> {
  final KodAtlasApiService _api = KodAtlasApiService();

  int _tabIndex = 0;
  bool _loading = true;
  String? _error;

  String _userId = 'default';
  Map<String, dynamic>? _profile;
  List<CategoryModel> _categories = [];
  List<ConceptModel> _concepts = [];
  List<String> _completedIds = [];
  List<String> _bookmarkedIds = [];

  String _searchQuery = '';
  String _selectedCat = 'all';

  @override
  void initState() {
    super.initState();
    _loadData();
  }

  Future<void> _loadData([String? overrideUserId]) async {
    final uid = overrideUserId ?? _userId;
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      final results = await Future.wait([
        _api.getCategories(),
        _api.getConcepts(),
        _api.getProgress(uid),
        _api.getBookmarks(uid),
        _api.getProfile(uid),
      ]);
      if (!mounted) return;
      setState(() {
        _userId = uid;
        _categories = results[0] as List<CategoryModel>;
        _concepts = results[1] as List<ConceptModel>;
        _completedIds = results[2] as List<String>;
        _bookmarkedIds = results[3] as List<String>;
        _profile = results[4] as Map<String, dynamic>;
        _loading = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = e.toString();
        _loading = false;
      });
    }
  }

  Future<void> _toggleComplete(String id) async {
    final next = await _api.toggleProgress(id, _userId);
    final prof = await _api.getProfile(_userId);
    if (mounted) {
      setState(() {
        _completedIds = next;
        _profile = prof;
      });
    }
  }

  Future<void> _toggleBookmark(String id) async {
    final next = await _api.toggleBookmark(id, _userId);
    if (mounted) setState(() => _bookmarkedIds = next);
  }

  void _openConcept(String id) {
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => ConceptDetailScreen(
          conceptId: id,
          api: _api,
          isCompleted: _completedIds.contains(id),
          isBookmarked: _bookmarkedIds.contains(id),
          onToggleComplete: _toggleComplete,
          onToggleBookmark: _toggleBookmark,
          onSyncCompleted: (ids) {
            if (mounted) setState(() => _completedIds = ids);
          },
        ),
      ),
    );
  }

  void _showApiUrlDialog() {
    final ctrl = TextEditingController(text: _api.baseUrl);
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('REST API Sunucu Adresi'),
        content: TextField(
          controller: ctrl,
          decoration: const InputDecoration(labelText: 'API URL', hintText: 'http://10.0.2.2:3001/api'),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx), child: const Text('İptal')),
          FilledButton(
            onPressed: () {
              _api.baseUrl = ctrl.text.trim();
              Navigator.pop(ctx);
              _loadData();
            },
            child: const Text('Bağlan'),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final xp = _profile?['xp'] ?? (_completedIds.length * 100);

    return Scaffold(
      appBar: AppBar(
        title: const Text('KodAtlas Mobil', style: TextStyle(fontWeight: FontWeight.w800)),
        actions: [
          Padding(
            padding: const EdgeInsets.only(right: 6),
            child: ActionChip(
              visualDensity: VisualDensity.compact,
              avatar: const Icon(Icons.bolt, size: 16, color: Colors.amber),
              label: Text('$xp XP', style: const TextStyle(fontWeight: FontWeight.bold)),
              onPressed: () => setState(() => _tabIndex = 4),
            ),
          ),
          IconButton(
            tooltip: 'API Sunucu Ayarı',
            icon: const Icon(Icons.dns_outlined),
            onPressed: _showApiUrlDialog,
          ),
          IconButton(
            tooltip: 'Tema Değiştir',
            icon: const Icon(Icons.brightness_6_outlined),
            onPressed: widget.onToggleTheme,
          ),
        ],
      ),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : _error != null
              ? _buildErrorState()
              : IndexedStack(
                  index: _tabIndex,
                  children: [
                    _buildExploreTab(),
                    _buildSearchTab(),
                    GamesArcadeScreen(
                      api: _api,
                      userId: _userId,
                      concepts: _concepts,
                      onProfileUpdated: (p) => setState(() => _profile = p),
                    ),
                    QuizArenaScreen(
                      api: _api,
                      userId: _userId,
                      onSyncCompleted: (ids) => setState(() => _completedIds = ids),
                      onProfileUpdated: (p) => setState(() => _profile = p),
                    ),
                    ProfileAuthScreen(
                      api: _api,
                      profile: _profile,
                      onAuthSuccess: (user) => _loadData(user['id'] as String),
                      onLogout: () => _loadData('default'),
                    ),
                  ],
                ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _tabIndex,
        onDestinationSelected: (i) => setState(() => _tabIndex = i),
        destinations: const [
          NavigationDestination(icon: Icon(Icons.explore_outlined), selectedIcon: Icon(Icons.explore), label: 'Keşfet'),
          NavigationDestination(icon: Icon(Icons.search), label: 'A–Z'),
          NavigationDestination(icon: Icon(Icons.sports_esports_outlined), selectedIcon: Icon(Icons.sports_esports), label: 'Oyunlar'),
          NavigationDestination(icon: Icon(Icons.timer_outlined), selectedIcon: Icon(Icons.timer), label: 'Quiz'),
          NavigationDestination(icon: Icon(Icons.person_outline), selectedIcon: Icon(Icons.person), label: 'Profil'),
        ],
      ),
    );
  }

  Widget _buildErrorState() {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.cloud_off, size: 64, color: Colors.redAccent),
            const SizedBox(height: 12),
            const Text('REST API Sunucusuna Bağlanılamadı', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 17)),
            const SizedBox(height: 8),
            Text('Hedef: ${_api.baseUrl}\nÖnce BASLAT.bat ile Backend sunucusunu açın.', textAlign: TextAlign.center),
            const SizedBox(height: 16),
            Wrap(
              spacing: 10,
              children: [
                FilledButton.icon(onPressed: _loadData, icon: const Icon(Icons.refresh), label: const Text('Tekrar Dene')),
                OutlinedButton(onPressed: _showApiUrlDialog, child: const Text('API URL Değiştir')),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildExploreTab() {
    final cs = Theme.of(context).colorScheme;
    final pct = _concepts.isEmpty ? 0 : ((_completedIds.length / _concepts.length) * 100).round();
    final daily = _concepts.isEmpty ? null : _concepts[DateTime.now().day % _concepts.length];

    return RefreshIndicator(
      onRefresh: _loadData,
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Container(
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [Color(0xFF4F46E5), Color(0xFF0EA5E9), Color(0xFF10B981)],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(24),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Merhaba, ${_profile?['fullName'] ?? 'Öğrenci'} 👋',
                  style: const TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 6),
                Text(
                  'Unvan: ${_profile?['rank'] ?? 'Çırak'} • ${_profile?['xp'] ?? 0} XP • %$pct tamamlandı',
                  style: const TextStyle(color: Colors.white70, fontSize: 13),
                ),
                const SizedBox(height: 14),
                LinearProgressIndicator(
                  value: _concepts.isEmpty ? 0 : _completedIds.length / _concepts.length,
                  backgroundColor: Colors.white24,
                  color: Colors.white,
                  minHeight: 8,
                  borderRadius: BorderRadius.circular(99),
                ),
              ],
            ),
          ),
          if (daily != null) ...[
            const SizedBox(height: 16),
            Card(
              color: cs.primaryContainer,
              child: ListTile(
                onTap: () => _openConcept(daily.id),
                leading: const Icon(Icons.local_fire_department, color: Colors.deepOrange),
                title: Text('Günün Kavramı: ${daily.shortTitle}', style: const TextStyle(fontWeight: FontWeight.w800)),
                subtitle: Text(daily.summary, maxLines: 2, overflow: TextOverflow.ellipsis),
                trailing: const Icon(Icons.arrow_forward_ios, size: 16),
              ),
            ),
          ],
          const SizedBox(height: 16),
          const Text('9 Ana Kategori', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w800)),
          const SizedBox(height: 10),
          GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            itemCount: _categories.length,
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 2,
              crossAxisSpacing: 10,
              mainAxisSpacing: 10,
              childAspectRatio: 1.25,
            ),
            itemBuilder: (_, i) {
              final cat = _categories[i];
              return Card(
                clipBehavior: Clip.antiAlias,
                child: InkWell(
                  onTap: () {
                    setState(() {
                      _selectedCat = cat.id;
                      _tabIndex = 1;
                    });
                  },
                  child: Padding(
                    padding: const EdgeInsets.all(14),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Icon(Icons.layers, color: cs.primary),
                            Text('${cat.conceptCount} ders', style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold)),
                          ],
                        ),
                        Text(cat.shortName, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 15)),
                        Text(cat.description, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 11)),
                      ],
                    ),
                  ),
                ),
              );
            },
          ),
        ],
      ),
    );
  }

  Widget _buildSearchTab() {
    final q = _searchQuery.trim().toLowerCase();
    final filtered = _concepts.where((c) {
      if (_selectedCat != 'all' && c.category != _selectedCat) return false;
      if (q.isEmpty) return true;
      return c.title.toLowerCase().contains(q) ||
          c.shortTitle.toLowerCase().contains(q) ||
          c.summary.toLowerCase().contains(q);
    }).toList()
      ..sort((a, b) => a.title.compareTo(b.title));

    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
          child: TextField(
            onChanged: (v) => setState(() => _searchQuery = v),
            decoration: InputDecoration(
              prefixIcon: const Icon(Icons.search),
              hintText: '69 kavram içinde ara...',
              border: OutlineInputBorder(borderRadius: BorderRadius.circular(14)),
              isDense: true,
            ),
          ),
        ),
        SizedBox(
          height: 42,
          child: ListView(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            scrollDirection: Axis.horizontal,
            children: [
              Padding(
                padding: const EdgeInsets.only(right: 8),
                child: ChoiceChip(
                  label: const Text('Tümü'),
                  selected: _selectedCat == 'all',
                  onSelected: (_) => setState(() => _selectedCat = 'all'),
                ),
              ),
              ..._categories.map(
                (cat) => Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: ChoiceChip(
                    label: Text(cat.shortName),
                    selected: _selectedCat == cat.id,
                    onSelected: (_) => setState(() => _selectedCat = cat.id),
                  ),
                ),
              ),
            ],
          ),
        ),
        Expanded(
          child: ListView.builder(
            padding: const EdgeInsets.all(16),
            itemCount: filtered.length,
            itemBuilder: (_, i) {
              final c = filtered[i];
              final done = _completedIds.contains(c.id);
              return Card(
                margin: const EdgeInsets.only(bottom: 10),
                child: ListTile(
                  onTap: () => _openConcept(c.id),
                  title: Text(c.title, style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                  subtitle: Text(c.summary, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 12)),
                  trailing: Icon(done ? Icons.check_circle : Icons.chevron_right, color: done ? Colors.green : null),
                ),
              );
            },
          ),
        ),
      ],
    );
  }
}
