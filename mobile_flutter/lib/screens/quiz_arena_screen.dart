import 'dart:async';
import 'package:flutter/material.dart';
import '../models/concept_models.dart';
import '../services/api_service.dart';

class QuizArenaScreen extends StatefulWidget {
  final KodAtlasApiService api;
  final String userId;
  final void Function(List<String> ids) onSyncCompleted;
  final void Function(Map<String, dynamic> profile) onProfileUpdated;

  const QuizArenaScreen({
    super.key,
    required this.api,
    required this.userId,
    required this.onSyncCompleted,
    required this.onProfileUpdated,
  });

  @override
  State<QuizArenaScreen> createState() => _QuizArenaScreenState();
}

class _QuizArenaScreenState extends State<QuizArenaScreen> {
  static const int _questionSeconds = 20;

  List<ArenaQuestionModel> _questions = [];
  int _idx = 0;
  int? _picked;
  bool _timedOut = false;
  int _timeLeft = _questionSeconds;
  int _score = 0;
  int _xpEarned = 0;
  int _streak = 0;
  bool _loading = false;
  bool _finished = false;
  Timer? _timer;

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  void _startTimer() {
    _timer?.cancel();
    setState(() {
      _timeLeft = _questionSeconds;
      _timedOut = false;
    });
    _timer = Timer.periodic(const Duration(seconds: 1), (t) {
      if (!mounted) {
        t.cancel();
        return;
      }
      if (_picked != null || _finished) {
        t.cancel();
        return;
      }
      if (_timeLeft <= 1) {
        t.cancel();
        setState(() {
          _timeLeft = 0;
          _timedOut = true;
          _streak = 0;
        });
      } else {
        setState(() => _timeLeft--);
      }
    });
  }

  Future<void> _startQuiz() async {
    _timer?.cancel();
    setState(() {
      _loading = true;
      _finished = false;
      _idx = 0;
      _picked = null;
      _timedOut = false;
      _score = 0;
      _xpEarned = 0;
      _streak = 0;
    });
    try {
      final qs = await widget.api.getRandomQuiz(count: 10);
      if (!mounted) return;
      setState(() {
        _questions = qs;
        _loading = false;
      });
      _startTimer();
    } catch (e) {
      if (!mounted) return;
      setState(() => _loading = false);
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Quiz yüklenemedi: $e')));
    }
  }

  Future<void> _answer(int optIdx) async {
    if (_picked != null || _timedOut) return;
    _timer?.cancel();
    final q = _questions[_idx];
    final isCorrect = optIdx == q.correctIndex;
    setState(() {
      _picked = optIdx;
      if (isCorrect) {
        _score++;
        _streak++;
        _xpEarned += 80 + (_timeLeft * 5);
      } else {
        _streak = 0;
      }
    });
    try {
      final res = await widget.api.checkQuiz(q.conceptId, optIdx, widget.userId);
      if (res['completedIds'] is List) {
        widget.onSyncCompleted(List<String>.from(res['completedIds']));
      }
    } catch (_) {}
  }

  Future<void> _next() async {
    if (_idx + 1 >= _questions.length) {
      _timer?.cancel();
      setState(() => _finished = true);
      try {
        final updated = await widget.api.recordGameScore(
          userId: widget.userId,
          gameType: 'Mobil Süreli Quiz',
          score: _score,
          xpEarned: _xpEarned,
        );
        widget.onProfileUpdated(updated);
      } catch (_) {}
    } else {
      setState(() {
        _idx++;
        _picked = null;
      });
      _startTimer();
    }
  }

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;

    if (_loading) return const Center(child: CircularProgressIndicator());

    if (_questions.isEmpty) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Container(
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  gradient: const LinearGradient(colors: [Color(0xFFF59E0B), Color(0xFF4F46E5)]),
                  borderRadius: BorderRadius.circular(28),
                ),
                child: const Icon(Icons.timer, size: 56, color: Colors.white),
              ),
              const SizedBox(height: 18),
              const Text(
                'Süreli Quiz Arenası',
                style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800),
              ),
              const SizedBox(height: 8),
              const Text(
                'Her soru için 20 saniye süren var! Hızlı cevap ver, hız bonusu XP kazan ve Liderlik Tablosunda yüksel.',
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 22),
              FilledButton.icon(
                onPressed: _startQuiz,
                icon: const Icon(Icons.play_arrow),
                label: const Text('10 Soruluk Süreli Sınavı Başlat'),
              ),
            ],
          ),
        ),
      );
    }

    if (_finished) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Icon(Icons.emoji_events, size: 76, color: Colors.amber),
              const SizedBox(height: 12),
              Text(
                'Skorun: $_score / ${_questions.length}',
                style: const TextStyle(fontSize: 26, fontWeight: FontWeight.w800),
              ),
              const SizedBox(height: 6),
              Text(
                '+$_xpEarned XP SQLite profiline eklendi!',
                style: TextStyle(color: cs.primary, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 20),
              FilledButton.icon(
                onPressed: _startQuiz,
                icon: const Icon(Icons.refresh),
                label: const Text('Yeni Sınav Başlat'),
              ),
            ],
          ),
        ),
      );
    }

    final q = _questions[_idx];
    final answered = _picked != null || _timedOut;
    final timerColor = _timeLeft <= 5
        ? Colors.red
        : _timeLeft <= 10
            ? Colors.orange
            : Colors.green;

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Chip(label: Text('Soru ${_idx + 1}/${_questions.length}')),
            Chip(
              avatar: Icon(Icons.timer, size: 18, color: timerColor),
              label: Text(
                '$_timeLeft sn',
                style: TextStyle(fontWeight: FontWeight.w800, color: timerColor),
              ),
            ),
            Chip(label: Text('🔥 $_streak • $_xpEarned XP')),
          ],
        ),
        const SizedBox(height: 8),
        ClipRRect(
          borderRadius: BorderRadius.circular(99),
          child: LinearProgressIndicator(
            value: _timeLeft / _questionSeconds,
            minHeight: 8,
            color: timerColor,
            backgroundColor: cs.surfaceContainerHighest,
          ),
        ),
        const SizedBox(height: 16),
        Text(q.conceptTitle, style: TextStyle(color: cs.primary, fontWeight: FontWeight.bold)),
        const SizedBox(height: 6),
        Text(q.question, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800)),
        const SizedBox(height: 16),
        ...List.generate(q.options.length, (i) {
          final isCorrect = i == q.correctIndex;
          final isPicked = i == _picked;
          return Card(
            color: answered && isCorrect
                ? Colors.green.withValues(alpha: 0.18)
                : answered && isPicked
                    ? Colors.red.withValues(alpha: 0.18)
                    : null,
            child: ListTile(
              onTap: answered ? null : () => _answer(i),
              title: Text('${String.fromCharCode(65 + i)}) ${q.options[i]}'),
            ),
          );
        }),
        if (answered) ...[
          const SizedBox(height: 12),
          Card(
            color: _timedOut ? Colors.red.withValues(alpha: 0.12) : null,
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Text('${_timedOut ? "⏱️ Süre doldu! " : ""}${q.explanation}'),
            ),
          ),
          const SizedBox(height: 12),
          FilledButton(
            onPressed: _next,
            child: Text(_idx + 1 >= _questions.length ? 'Sonucu Gör' : 'Sonraki Soru →'),
          ),
        ],
      ],
    );
  }
}
