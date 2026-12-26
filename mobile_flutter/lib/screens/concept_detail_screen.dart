import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../models/concept_models.dart';
import '../services/api_service.dart';

class ConceptDetailScreen extends StatefulWidget {
  final String conceptId;
  final KodAtlasApiService api;
  final bool isCompleted;
  final bool isBookmarked;
  final Future<void> Function(String id) onToggleComplete;
  final Future<void> Function(String id) onToggleBookmark;
  final void Function(List<String> ids) onSyncCompleted;

  const ConceptDetailScreen({
    super.key,
    required this.conceptId,
    required this.api,
    required this.isCompleted,
    required this.isBookmarked,
    required this.onToggleComplete,
    required this.onToggleBookmark,
    required this.onSyncCompleted,
  });

  @override
  State<ConceptDetailScreen> createState() => _ConceptDetailScreenState();
}

class _ConceptDetailScreenState extends State<ConceptDetailScreen> {
  ConceptDetailModel? _detail;
  bool _loading = true;
  String? _error;
  late bool _completed;
  late bool _bookmarked;

  int? _selectedOption;
  bool? _quizCorrect;
  String? _quizExplanation;

  final TextEditingController _noteCtrl = TextEditingController();
  bool _savingNote = false;

  @override
  void initState() {
    super.initState();
    _completed = widget.isCompleted;
    _bookmarked = widget.isBookmarked;
    _load();
  }

  @override
  void dispose() {
    _noteCtrl.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      final detail = await widget.api.getConceptDetail(widget.conceptId);
      final note = await widget.api.getNote(widget.conceptId).catchError((_) => '');
      if (!mounted) return;
      setState(() {
        _detail = detail;
        _noteCtrl.text = note;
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

  Future<void> _answerQuiz(int idx) async {
    if (_selectedOption != null || _detail == null) return;
    setState(() => _selectedOption = idx);
    try {
      final res = await widget.api.checkQuiz(_detail!.concept.id, idx);
      if (!mounted) return;
      setState(() {
        _quizCorrect = res['isCorrect'] == true;
        _quizExplanation = res['explanation'] as String?;
        if (_quizCorrect == true) _completed = true;
      });
      if (res['completedIds'] is List) {
        widget.onSyncCompleted(List<String>.from(res['completedIds']));
      }
    } catch (_) {
      final c = _detail!.concept;
      setState(() {
        _quizCorrect = idx == c.quiz.correctIndex;
        _quizExplanation = c.quiz.explanation;
      });
    }
  }

  Future<void> _saveNote() async {
    setState(() => _savingNote = true);
    try {
      await widget.api.saveNote(widget.conceptId, _noteCtrl.text);
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Notun SQLite veritabanına kaydedildi!')),
      );
    } finally {
      if (mounted) setState(() => _savingNote = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;

    return Scaffold(
      appBar: AppBar(
        title: Text(_detail?.concept.shortTitle ?? 'Ders Detayı'),
        actions: [
          IconButton(
            tooltip: 'Favorilere Ekle',
            icon: Icon(
              _bookmarked ? Icons.bookmark : Icons.bookmark_border,
              color: _bookmarked ? Colors.amber : null,
            ),
            onPressed: () async {
              await widget.onToggleBookmark(widget.conceptId);
              if (mounted) setState(() => _bookmarked = !_bookmarked);
            },
          ),
          IconButton(
            tooltip: 'Öğrenildi İşaretle',
            icon: Icon(
              _completed ? Icons.check_circle : Icons.check_circle_outline,
              color: _completed ? Colors.green : null,
            ),
            onPressed: () async {
              await widget.onToggleComplete(widget.conceptId);
              if (mounted) setState(() => _completed = !_completed);
            },
          ),
        ],
      ),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : _error != null || _detail == null
              ? Center(child: Text(_error ?? 'Kavram yüklenemedi'))
              : _buildBody(cs),
    );
  }

  Widget _buildBody(ColorScheme cs) {
    final c = _detail!.concept;
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            Chip(label: Text('#${c.order}')),
            Chip(label: Text(c.level.toUpperCase())),
            Chip(label: Text('${c.readTimeMinutes} dk okuma')),
          ],
        ),
        const SizedBox(height: 12),
        Text(
          c.title,
          style: Theme.of(context).textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.w800),
        ),
        if (c.englishTerm != null) ...[
          const SizedBox(height: 4),
          Text(
            c.englishTerm!,
            style: TextStyle(color: cs.primary, fontWeight: FontWeight.w600, fontFamily: 'monospace'),
          ),
        ],
        const SizedBox(height: 10),
        Text(c.summary, style: Theme.of(context).textTheme.bodyLarge),
        const SizedBox(height: 20),
        _infoCard('Nedir?', c.whatIsIt, Icons.menu_book, cs.primary),
        _infoCard('Neden Kullanılır?', c.whyUsed, Icons.explore, Colors.teal),
        _infoCard('Nasıl Çalışır?', c.howItWorks, Icons.settings, Colors.deepPurple),
        _infoCard('Gerçek Hayat Analojisi', c.realLifeAnalogy, Icons.lightbulb, Colors.amber.shade800),
        _infoCard('Yazılım Projesi Örneği', c.projectExample, Icons.work, Colors.indigo),
        if (c.codeExample != null) ...[
          const SizedBox(height: 8),
          Card(
            color: const Color(0xFF0F172A),
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Text(
                          c.codeExample!.title,
                          style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 13),
                        ),
                      ),
                      IconButton(
                        icon: const Icon(Icons.copy, color: Colors.white70, size: 18),
                        onPressed: () {
                          Clipboard.setData(ClipboardData(text: c.codeExample!.code));
                          ScaffoldMessenger.of(context).showSnackBar(
                            const SnackBar(content: Text('Kod panoya kopyalandı')),
                          );
                        },
                      ),
                    ],
                  ),
                  const SizedBox(height: 6),
                  SingleChildScrollView(
                    scrollDirection: Axis.horizontal,
                    child: Text(
                      c.codeExample!.code,
                      style: const TextStyle(color: Color(0xFFA7F3D0), fontFamily: 'monospace', fontSize: 12),
                    ),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    c.codeExample!.explanation,
                    style: const TextStyle(color: Colors.white70, fontSize: 12),
                  ),
                ],
              ),
            ),
          ),
        ],
        const SizedBox(height: 12),
        // Quiz Card
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Icon(Icons.quiz, color: cs.primary, size: 20),
                    const SizedBox(width: 8),
                    const Text('Mini Bilgi Kontrolü', style: TextStyle(fontWeight: FontWeight.bold)),
                  ],
                ),
                const SizedBox(height: 10),
                Text(c.quiz.question, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 15)),
                const SizedBox(height: 10),
                ...List.generate(c.quiz.options.length, (i) {
                  final answered = _selectedOption != null;
                  final isCorrect = i == c.quiz.correctIndex;
                  final isPicked = i == _selectedOption;
                  Color? tileColor;
                  if (answered && isCorrect) tileColor = Colors.green.withValues(alpha: 0.16);
                  if (answered && isPicked && !isCorrect) tileColor = Colors.red.withValues(alpha: 0.16);

                  return Container(
                    margin: const EdgeInsets.only(bottom: 8),
                    decoration: BoxDecoration(
                      color: tileColor,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(
                        color: answered && isCorrect
                            ? Colors.green
                            : answered && isPicked
                                ? Colors.red
                                : cs.outlineVariant,
                      ),
                    ),
                    child: ListTile(
                      dense: true,
                      onTap: answered ? null : () => _answerQuiz(i),
                      title: Text('${String.fromCharCode(65 + i)}) ${c.quiz.options[i]}'),
                    ),
                  );
                }),
                if (_quizExplanation != null)
                  Container(
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: (_quizCorrect == true ? Colors.green : Colors.orange).withValues(alpha: 0.12),
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: Text(_quizExplanation!, style: const TextStyle(fontSize: 13)),
                  ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        // Study Notes Card
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Kişisel Ders Notlarım (SQLite)', style: TextStyle(fontWeight: FontWeight.bold)),
                const SizedBox(height: 8),
                TextField(
                  controller: _noteCtrl,
                  maxLines: 3,
                  decoration: const InputDecoration(
                    hintText: 'Bu kavramla ilgili notlarını buraya yaz...',
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 10),
                Align(
                  alignment: Alignment.centerRight,
                  child: FilledButton.icon(
                    onPressed: _savingNote ? null : _saveNote,
                    icon: const Icon(Icons.save, size: 18),
                    label: Text(_savingNote ? 'Kaydediliyor...' : 'Notu Kaydet'),
                  ),
                ),
              ],
            ),
          ),
        ),
        if (_detail!.relatedConcepts.isNotEmpty) ...[
          const SizedBox(height: 16),
          const Text('İlişkili Kavramlar', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 15)),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: _detail!.relatedConcepts.map((rel) {
              return ActionChip(
                avatar: const Icon(Icons.link, size: 16),
                label: Text(rel.shortTitle),
                onPressed: () {
                  Navigator.of(context).pushReplacement(
                    MaterialPageRoute(
                      builder: (_) => ConceptDetailScreen(
                        conceptId: rel.id,
                        api: widget.api,
                        isCompleted: false,
                        isBookmarked: false,
                        onToggleComplete: widget.onToggleComplete,
                        onToggleBookmark: widget.onToggleBookmark,
                        onSyncCompleted: widget.onSyncCompleted,
                      ),
                    ),
                  );
                },
              );
            }).toList(),
          ),
        ],
        const SizedBox(height: 32),
      ],
    );
  }

  Widget _infoCard(String title, String body, IconData icon, Color accent) {
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(icon, size: 18, color: accent),
                const SizedBox(width: 8),
                Text(title, style: TextStyle(fontWeight: FontWeight.bold, color: accent)),
              ],
            ),
            const SizedBox(height: 8),
            Text(body, style: const TextStyle(height: 1.5)),
          ],
        ),
      ),
    );
  }
}
