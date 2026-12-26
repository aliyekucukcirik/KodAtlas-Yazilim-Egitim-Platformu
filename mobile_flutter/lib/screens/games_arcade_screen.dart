import 'dart:async';
import 'package:flutter/material.dart';
import '../models/concept_models.dart';
import '../services/api_service.dart';

class GamesArcadeScreen extends StatefulWidget {
  final KodAtlasApiService api;
  final String userId;
  final List<ConceptModel> concepts;
  final void Function(Map<String, dynamic> profile) onProfileUpdated;

  const GamesArcadeScreen({
    super.key,
    required this.api,
    required this.userId,
    required this.concepts,
    required this.onProfileUpdated,
  });

  @override
  State<GamesArcadeScreen> createState() => _GamesArcadeScreenState();
}

class _GamesArcadeScreenState extends State<GamesArcadeScreen> {
  int _selectedGame = 0; // 0: Match, 1: True/False, 2: Flashcards

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
          child: SegmentedButton<int>(
            segments: const [
              ButtonSegment(value: 0, label: Text('Eşleştir'), icon: Icon(Icons.shuffle)),
              ButtonSegment(value: 1, label: Text('D / Y Blitz'), icon: Icon(Icons.bolt)),
              ButtonSegment(value: 2, label: Text('Kartlar'), icon: Icon(Icons.style)),
            ],
            selected: {_selectedGame},
            onSelectionChanged: (s) => setState(() => _selectedGame = s.first),
          ),
        ),
        Expanded(
          child: IndexedStack(
            index: _selectedGame,
            children: [
              _MobileMatchGame(api: widget.api, userId: widget.userId, onProfileUpdated: widget.onProfileUpdated),
              _MobileTrueFalseGame(api: widget.api, userId: widget.userId, onProfileUpdated: widget.onProfileUpdated),
              _MobileFlashcardsGame(concepts: widget.concepts),
            ],
          ),
        ),
      ],
    );
  }
}

class _MobileMatchGame extends StatefulWidget {
  final KodAtlasApiService api;
  final String userId;
  final void Function(Map<String, dynamic> profile) onProfileUpdated;

  const _MobileMatchGame({
    required this.api,
    required this.userId,
    required this.onProfileUpdated,
  });

  @override
  State<_MobileMatchGame> createState() => _MobileMatchGameState();
}

class _MobileMatchGameState extends State<_MobileMatchGame> {
  List<Map<String, dynamic>> _pairs = [];
  List<Map<String, dynamic>> _defs = [];
  String? _selectedId;
  final Set<String> _matched = {};
  int _seconds = 0;
  Timer? _timer;
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  Future<void> _load() async {
    _timer?.cancel();
    setState(() {
      _loading = true;
      _matched.clear();
      _selectedId = null;
      _seconds = 0;
    });
    try {
      final data = await widget.api.getMatchPairs(count: 5);
      if (!mounted) return;
      final defs = List<Map<String, dynamic>>.from(data)..shuffle();
      setState(() {
        _pairs = data;
        _defs = defs;
        _loading = false;
      });
      _timer = Timer.periodic(const Duration(seconds: 1), (_) {
        if (mounted && _matched.length < _pairs.length) {
          setState(() => _seconds++);
        }
      });
    } catch (_) {
      if (mounted) setState(() => _loading = false);
    }
  }

  Future<void> _pickDef(String id) async {
    if (_selectedId == null || _matched.contains(id)) return;
    if (_selectedId == id) {
      setState(() {
        _matched.add(id);
        _selectedId = null;
      });
      if (_matched.length == _pairs.length) {
        _timer?.cancel();
        final xp = (200 - _seconds * 2).clamp(60, 200);
        try {
          final prof = await widget.api.recordGameScore(
            userId: widget.userId,
            gameType: 'Mobil Eşleştirme',
            score: _pairs.length,
            xpEarned: xp,
          );
          widget.onProfileUpdated(prof);
        } catch (_) {}
      }
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Eşleşmedi, tekrar dene!'), duration: Duration(milliseconds: 700)),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_loading) return const Center(child: CircularProgressIndicator());
    final done = _pairs.isNotEmpty && _matched.length == _pairs.length;
    if (done) {
      return Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text('🎉', style: TextStyle(fontSize: 54)),
            Text('$_seconds saniyede tamamladın!', style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800)),
            const SizedBox(height: 12),
            FilledButton.icon(onPressed: _load, icon: const Icon(Icons.refresh), label: const Text('Yeni Tur')),
          ],
        ),
      );
    }

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Chip(avatar: const Icon(Icons.timer, size: 16), label: Text('$_seconds sn')),
            Chip(label: Text('${_matched.length}/${_pairs.length} Eşleşti')),
            IconButton(onPressed: _load, icon: const Icon(Icons.refresh)),
          ],
        ),
        const SizedBox(height: 8),
        const Text('1. Bir Kavram Seç:', style: TextStyle(fontWeight: FontWeight.bold)),
        const SizedBox(height: 8),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: _pairs.map((p) {
            final id = p['id'] as String;
            final isMatched = _matched.contains(id);
            return ChoiceChip(
              label: Text(isMatched ? '✓ ${p['term']}' : '${p['term']}'),
              selected: _selectedId == id,
              onSelected: isMatched ? null : (_) => setState(() => _selectedId = id),
            );
          }).toList(),
        ),
        const SizedBox(height: 16),
        const Text('2. Doğru Tanıma Dokun:', style: TextStyle(fontWeight: FontWeight.bold)),
        const SizedBox(height: 8),
        ..._defs.map((d) {
          final id = d['id'] as String;
          final isMatched = _matched.contains(id);
          return Card(
            color: isMatched ? Colors.green.withValues(alpha: 0.14) : null,
            child: ListTile(
              enabled: !isMatched,
              onTap: () => _pickDef(id),
              title: Text('${d['definition']}', style: const TextStyle(fontSize: 13)),
            ),
          );
        }),
      ],
    );
  }
}

class _MobileTrueFalseGame extends StatefulWidget {
  final KodAtlasApiService api;
  final String userId;
  final void Function(Map<String, dynamic> profile) onProfileUpdated;

  const _MobileTrueFalseGame({
    required this.api,
    required this.userId,
    required this.onProfileUpdated,
  });

  @override
  State<_MobileTrueFalseGame> createState() => _MobileTrueFalseGameState();
}

class _MobileTrueFalseGameState extends State<_MobileTrueFalseGame> {
  List<Map<String, dynamic>> _qs = [];
  int _idx = 0;
  int _score = 0;
  int _timeLeft = 45;
  bool _running = false;
  bool _finished = false;
  Timer? _timer;

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  Future<void> _start() async {
    _timer?.cancel();
    final data = await widget.api.getTrueFalseQuestions(count: 15);
    if (!mounted) return;
    setState(() {
      _qs = data;
      _idx = 0;
      _score = 0;
      _timeLeft = 45;
      _running = true;
      _finished = false;
    });
    _timer = Timer.periodic(const Duration(seconds: 1), (t) {
      if (!mounted) {
        t.cancel();
        return;
      }
      if (_timeLeft <= 1) {
        t.cancel();
        _finish();
      } else {
        setState(() => _timeLeft--);
      }
    });
  }

  Future<void> _finish() async {
    _timer?.cancel();
    setState(() {
      _running = false;
      _finished = true;
    });
    try {
      final prof = await widget.api.recordGameScore(
        userId: widget.userId,
        gameType: 'Mobil D/Y Blitz',
        score: _score,
        xpEarned: _score * 25,
      );
      widget.onProfileUpdated(prof);
    } catch (_) {}
  }

  void _answer(bool choice) {
    if (!_running) return;
    final ok = choice == (_qs[_idx]['isTrue'] == true);
    if (ok) _score++;
    if (_idx + 1 >= _qs.length) {
      _finish();
    } else {
      setState(() => _idx++);
    }
  }

  @override
  Widget build(BuildContext context) {
    if (!_running && !_finished) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Icon(Icons.bolt, size: 64, color: Colors.amber),
              const SizedBox(height: 12),
              const Text('45 Saniye Doğru / Yanlış', style: TextStyle(fontSize: 21, fontWeight: FontWeight.w800)),
              const SizedBox(height: 8),
              const Text('Ekrana gelen kavram tanımı doğru mu yanlış mı hızla karar ver!', textAlign: TextAlign.center),
              const SizedBox(height: 18),
              FilledButton.icon(onPressed: _start, icon: const Icon(Icons.play_arrow), label: const Text('Başlat (45 sn)')),
            ],
          ),
        ),
      );
    }

    if (_finished) {
      return Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text('⚡', style: TextStyle(fontSize: 54)),
            Text('Skorun: $_score Doğru (+${_score * 25} XP)', style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800)),
            const SizedBox(height: 14),
            FilledButton.icon(onPressed: _start, icon: const Icon(Icons.refresh), label: const Text('Tekrar Oyna')),
          ],
        ),
      );
    }

    final q = _qs[_idx];
    return Padding(
      padding: const EdgeInsets.all(16),
      child: Column(
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Chip(avatar: const Icon(Icons.timer, size: 16), label: Text('$_timeLeft sn')),
              Chip(label: Text('Skor: $_score')),
            ],
          ),
          const Spacer(),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(22),
              child: Column(
                children: [
                  Chip(label: Text('${q['term']}', style: const TextStyle(fontWeight: FontWeight.w800))),
                  const SizedBox(height: 14),
                  Text('"${q['statement']}"', textAlign: TextAlign.center, style: const TextStyle(fontSize: 16, height: 1.5)),
                ],
              ),
            ),
          ),
          const Spacer(),
          Row(
            children: [
              Expanded(
                child: FilledButton.icon(
                  style: FilledButton.styleFrom(backgroundColor: Colors.green, padding: const EdgeInsets.symmetric(vertical: 16)),
                  onPressed: () => _answer(true),
                  icon: const Icon(Icons.check),
                  label: const Text('DOĞRU'),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: FilledButton.icon(
                  style: FilledButton.styleFrom(backgroundColor: Colors.redAccent, padding: const EdgeInsets.symmetric(vertical: 16)),
                  onPressed: () => _answer(false),
                  icon: const Icon(Icons.close),
                  label: const Text('YANLIŞ'),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
        ],
      ),
    );
  }
}

class _MobileFlashcardsGame extends StatefulWidget {
  final List<ConceptModel> concepts;
  const _MobileFlashcardsGame({required this.concepts});

  @override
  State<_MobileFlashcardsGame> createState() => _MobileFlashcardsGameState();
}

class _MobileFlashcardsGameState extends State<_MobileFlashcardsGame> {
  int _idx = 0;
  bool _flipped = false;

  @override
  Widget build(BuildContext context) {
    if (widget.concepts.isEmpty) return const Center(child: Text('Kart bulunamadı'));
    final c = widget.concepts[_idx % widget.concepts.length];

    return Padding(
      padding: const EdgeInsets.all(16),
      child: Column(
        children: [
          Text('Kart ${_idx + 1} / ${widget.concepts.length}'),
          const SizedBox(height: 12),
          Expanded(
            child: GestureDetector(
              onTap: () => setState(() => _flipped = !_flipped),
              child: Card(
                elevation: 3,
                child: Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(24),
                  alignment: Alignment.center,
                  child: !_flipped
                      ? Column(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            const Chip(label: Text('ÖN YÜZ — ÇEVİRMEK İÇİN DOKUN')),
                            const SizedBox(height: 16),
                            Text(c.title, textAlign: TextAlign.center, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800)),
                            if (c.englishTerm != null) ...[
                              const SizedBox(height: 8),
                              Text(c.englishTerm!, style: const TextStyle(fontFamily: 'monospace')),
                            ],
                          ],
                        )
                      : Column(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            const Chip(label: Text('ARKA YÜZ — ÖZET & ANALOJİ')),
                            const SizedBox(height: 14),
                            Text(c.summary, textAlign: TextAlign.center, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w600)),
                            const SizedBox(height: 14),
                            Text('💡 ${c.realLifeAnalogy}', textAlign: TextAlign.center, style: const TextStyle(fontSize: 13)),
                          ],
                        ),
                ),
              ),
            ),
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              Expanded(
                child: OutlinedButton(
                  onPressed: () => setState(() => _flipped = !_flipped),
                  child: const Text('Kartı Çevir'),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: FilledButton(
                  onPressed: () => setState(() {
                    _flipped = false;
                    _idx = (_idx + 1) % widget.concepts.length;
                  }),
                  child: const Text('Sonraki Kart →'),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
