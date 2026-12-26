import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import '../models/concept_models.dart';

class KodAtlasApiService {
  static String get defaultBaseUrl {
    if (kIsWeb) return 'http://localhost:3001/api';
    if (defaultTargetPlatform == TargetPlatform.android) {
      // Android Emulator host loopback
      return 'http://10.0.2.2:3001/api';
    }
    return 'http://localhost:3001/api';
  }

  String baseUrl;

  KodAtlasApiService({String? baseUrl}) : baseUrl = baseUrl ?? defaultBaseUrl;

  Future<Map<String, dynamic>> _get(String path) async {
    final uri = Uri.parse('$baseUrl$path');
    final res = await http.get(uri).timeout(const Duration(seconds: 8));
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw Exception('API Hatası (HTTP ${res.statusCode})');
    }
    return Map<String, dynamic>.from(jsonDecode(utf8.decode(res.bodyBytes)));
  }

  Future<Map<String, dynamic>> _send(
    String method,
    String path,
    Map<String, dynamic> body,
  ) async {
    final uri = Uri.parse('$baseUrl$path');
    final headers = {'Content-Type': 'application/json'};
    final encoded = jsonEncode(body);
    final res = method == 'PUT'
        ? await http.put(uri, headers: headers, body: encoded).timeout(const Duration(seconds: 8))
        : await http.post(uri, headers: headers, body: encoded).timeout(const Duration(seconds: 8));
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw Exception('API Hatası (HTTP ${res.statusCode})');
    }
    return Map<String, dynamic>.from(jsonDecode(utf8.decode(res.bodyBytes)));
  }

  Future<List<CategoryModel>> getCategories() async {
    final res = await _get('/categories');
    return (res['data'] as List)
        .map((e) => CategoryModel.fromJson(Map<String, dynamic>.from(e)))
        .toList();
  }

  Future<List<ConceptModel>> getConcepts({
    String q = '',
    String category = 'all',
    String level = 'all',
    String sort = 'order',
  }) async {
    final params = <String, String>{'sort': sort};
    if (q.isNotEmpty) params['q'] = q;
    if (category != 'all') params['category'] = category;
    if (level != 'all') params['level'] = level;
    final query = Uri(queryParameters: params).query;
    final res = await _get('/concepts?$query');
    return (res['data'] as List)
        .map((e) => ConceptModel.fromJson(Map<String, dynamic>.from(e)))
        .toList();
  }

  Future<ConceptDetailModel> getConceptDetail(String id) async {
    final res = await _get('/concepts/$id');
    return ConceptDetailModel.fromJson(res);
  }

  Future<List<LearningPathModel>> getLearningPaths() async {
    final res = await _get('/paths');
    return (res['data'] as List)
        .map((e) => LearningPathModel.fromJson(Map<String, dynamic>.from(e)))
        .toList();
  }

  Future<List<String>> getProgress([String userId = 'default']) async {
    final res = await _get('/progress/$userId');
    return List<String>.from(res['completedIds'] ?? const []);
  }

  Future<List<String>> toggleProgress(String conceptId, [String userId = 'default']) async {
    final res = await _send('POST', '/progress/$userId/toggle', {'conceptId': conceptId});
    return List<String>.from(res['completedIds'] ?? const []);
  }

  Future<List<String>> getBookmarks([String userId = 'default']) async {
    final res = await _get('/bookmarks/$userId');
    return List<String>.from(res['bookmarkedIds'] ?? const []);
  }

  Future<List<String>> toggleBookmark(String conceptId, [String userId = 'default']) async {
    final res = await _send('POST', '/bookmarks/$userId/toggle', {'conceptId': conceptId});
    return List<String>.from(res['bookmarkedIds'] ?? const []);
  }

  Future<String> getNote(String conceptId, [String userId = 'default']) async {
    final res = await _get('/notes/$userId/$conceptId');
    return (res['content'] ?? '') as String;
  }

  Future<void> saveNote(String conceptId, String content, [String userId = 'default']) async {
    await _send('PUT', '/notes/$userId/$conceptId', {'content': content});
  }

  Future<List<ArenaQuestionModel>> getRandomQuiz({int count = 10, String category = 'all'}) async {
    final res = await _get('/quiz/random?count=$count&category=$category');
    return (res['data'] as List)
        .map((e) => ArenaQuestionModel.fromJson(Map<String, dynamic>.from(e)))
        .toList();
  }

  Future<Map<String, dynamic>> checkQuiz(String conceptId, int selectedIndex, [String userId = 'default']) async {
    return _send('POST', '/quiz/check', {
      'conceptId': conceptId,
      'selectedIndex': selectedIndex,
      'userId': userId,
    });
  }

  Future<Map<String, dynamic>> register({
    required String username,
    required String fullName,
    required String password,
    String avatarColor = '#4f46e5',
  }) async {
    final res = await _send('POST', '/auth/register', {
      'username': username,
      'fullName': fullName,
      'password': password,
      'avatarColor': avatarColor,
    });
    return Map<String, dynamic>.from(res['user']);
  }

  Future<Map<String, dynamic>> login({
    required String username,
    required String password,
  }) async {
    final res = await _send('POST', '/auth/login', {
      'username': username,
      'password': password,
    });
    return Map<String, dynamic>.from(res['user']);
  }

  Future<Map<String, dynamic>> getProfile([String userId = 'default']) async {
    return _get('/profile/$userId');
  }

  Future<Map<String, dynamic>> updateProfile(
    String userId, {
    String? fullName,
    String? bio,
    String? avatarColor,
  }) async {
    return _send('PUT', '/profile/$userId', {
      if (fullName != null) 'fullName': fullName,
      if (bio != null) 'bio': bio,
      if (avatarColor != null) 'avatarColor': avatarColor,
    });
  }

  Future<List<Map<String, dynamic>>> getLeaderboard() async {
    final res = await _get('/leaderboard');
    return (res['data'] as List).map((e) => Map<String, dynamic>.from(e)).toList();
  }

  Future<List<Map<String, dynamic>>> getMatchPairs({int count = 6}) async {
    final res = await _get('/games/match?count=$count');
    return (res['data'] as List).map((e) => Map<String, dynamic>.from(e)).toList();
  }

  Future<List<Map<String, dynamic>>> getTrueFalseQuestions({int count = 12}) async {
    final res = await _get('/games/truefalse?count=$count');
    return (res['data'] as List).map((e) => Map<String, dynamic>.from(e)).toList();
  }

  Future<Map<String, dynamic>> recordGameScore({
    required String userId,
    required String gameType,
    required int score,
    required int xpEarned,
  }) async {
    final res = await _send('POST', '/games/score', {
      'userId': userId,
      'gameType': gameType,
      'score': score,
      'xpEarned': xpEarned,
    });
    return Map<String, dynamic>.from(res['user']);
  }
}
