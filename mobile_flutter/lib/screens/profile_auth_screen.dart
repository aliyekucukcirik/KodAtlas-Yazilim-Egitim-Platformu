import 'package:flutter/material.dart';
import '../services/api_service.dart';

class ProfileAuthScreen extends StatefulWidget {
  final KodAtlasApiService api;
  final Map<String, dynamic>? profile;
  final void Function(Map<String, dynamic> user) onAuthSuccess;
  final VoidCallback onLogout;

  const ProfileAuthScreen({
    super.key,
    required this.api,
    required this.profile,
    required this.onAuthSuccess,
    required this.onLogout,
  });

  @override
  State<ProfileAuthScreen> createState() => _ProfileAuthScreenState();
}

class _ProfileAuthScreenState extends State<ProfileAuthScreen> {
  bool _isRegister = false;
  final _userCtrl = TextEditingController();
  final _nameCtrl = TextEditingController();
  final _passCtrl = TextEditingController();
  bool _busy = false;
  String? _error;
  List<Map<String, dynamic>> _leaderboard = [];

  @override
  void initState() {
    super.initState();
    _loadLeaderboard();
  }

  @override
  void dispose() {
    _userCtrl.dispose();
    _nameCtrl.dispose();
    _passCtrl.dispose();
    super.dispose();
  }

  Future<void> _loadLeaderboard() async {
    try {
      final lb = await widget.api.getLeaderboard();
      if (mounted) setState(() => _leaderboard = lb);
    } catch (_) {}
  }

  Future<void> _submitAuth() async {
    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      final user = _isRegister
          ? await widget.api.register(
              username: _userCtrl.text.trim(),
              fullName: _nameCtrl.text.trim().isEmpty ? _userCtrl.text.trim() : _nameCtrl.text.trim(),
              password: _passCtrl.text,
            )
          : await widget.api.login(
              username: _userCtrl.text.trim(),
              password: _passCtrl.text,
            );
      widget.onAuthSuccess(user);
      _userCtrl.clear();
      _nameCtrl.clear();
      _passCtrl.clear();
      _loadLeaderboard();
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Hoş geldin, ${user['fullName']}!')),
        );
      }
    } catch (e) {
      if (mounted) setState(() => _error = e.toString().replaceFirst('Exception: ', ''));
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final p = widget.profile;
    final cs = Theme.of(context).colorScheme;
    final isGuest = p == null || p['id'] == 'default';
    final badges = (p?['badges'] as List? ?? const []);

    return RefreshIndicator(
      onRefresh: _loadLeaderboard,
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          if (p != null)
            Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                gradient: LinearGradient(colors: [cs.primary, cs.secondary]),
                borderRadius: BorderRadius.circular(24),
              ),
              child: Row(
                children: [
                  CircleAvatar(
                    radius: 28,
                    backgroundColor: Colors.white,
                    child: Text(
                      '${p['fullName']}'.substring(0, 1).toUpperCase(),
                      style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800, color: cs.primary),
                    ),
                  ),
                  const SizedBox(width: 14),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('${p['fullName']}', style: const TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.w800)),
                        Text('@${p['username']} • ${p['rank']}', style: const TextStyle(color: Colors.white70, fontSize: 12)),
                        const SizedBox(height: 6),
                        Text(
                          '${p['xp']} XP • ${p['completedCount']}/${p['totalConcepts']} Ders',
                          style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 13),
                        ),
                      ],
                    ),
                  ),
                  if (!isGuest)
                    IconButton(
                      tooltip: 'Çıkış Yap',
                      icon: const Icon(Icons.logout, color: Colors.white),
                      onPressed: widget.onLogout,
                    ),
                ],
              ),
            ),
          const SizedBox(height: 16),
          // Login / Register Card
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        _isRegister ? 'Yeni Hesap Oluştur' : 'Kullanıcı Girişi',
                        style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800),
                      ),
                      TextButton(
                        onPressed: () => setState(() {
                          _isRegister = !_isRegister;
                          _error = null;
                        }),
                        child: Text(_isRegister ? 'Giriş Yap' : 'Kayıt Ol'),
                      ),
                    ],
                  ),
                  if (_error != null) ...[
                    Text(_error!, style: const TextStyle(color: Colors.red, fontSize: 12)),
                    const SizedBox(height: 8),
                  ],
                  if (_isRegister) ...[
                    TextField(
                      controller: _nameCtrl,
                      decoration: const InputDecoration(labelText: 'Ad Soyad', border: OutlineInputBorder(), isDense: true),
                    ),
                    const SizedBox(height: 10),
                  ],
                  TextField(
                    controller: _userCtrl,
                    decoration: const InputDecoration(labelText: 'Kullanıcı Adı (demo: ogrenci)', border: OutlineInputBorder(), isDense: true),
                  ),
                  const SizedBox(height: 10),
                  TextField(
                    controller: _passCtrl,
                    obscureText: true,
                    decoration: const InputDecoration(labelText: 'Şifre (demo: 123456)', border: OutlineInputBorder(), isDense: true),
                  ),
                  const SizedBox(height: 12),
                  SizedBox(
                    width: double.infinity,
                    child: FilledButton.icon(
                      onPressed: _busy ? null : _submitAuth,
                      icon: Icon(_isRegister ? Icons.person_add : Icons.login),
                      label: Text(_isRegister ? 'Kayıt Ol' : 'Giriş Yap'),
                    ),
                  ),
                ],
              ),
            ),
          ),
          if (badges.isNotEmpty) ...[
            const SizedBox(height: 16),
            const Text('Kazanılan Rozetler', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w800)),
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: badges.map((b) => Chip(label: Text('${b['icon']} ${b['title']}'))).toList(),
            ),
          ],
          const SizedBox(height: 16),
          const Text('🏆 Liderlik Tablosu (SQLite)', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w800)),
          const SizedBox(height: 8),
          ...List.generate(_leaderboard.length, (i) {
            final u = _leaderboard[i];
            return Card(
              child: ListTile(
                leading: CircleAvatar(child: Text('#${i + 1}')),
                title: Text('${u['fullName']}', style: const TextStyle(fontWeight: FontWeight.bold)),
                subtitle: Text('@${u['username']} • ${u['completedCount']} ders'),
                trailing: Chip(label: Text('${u['xp']} XP', style: const TextStyle(fontWeight: FontWeight.bold))),
              ),
            );
          }),
        ],
      ),
    );
  }
}
