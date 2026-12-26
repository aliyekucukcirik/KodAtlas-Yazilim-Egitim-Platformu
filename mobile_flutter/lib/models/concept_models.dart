class CategoryModel {
  final String id;
  final String name;
  final String shortName;
  final String description;
  final String color;
  final int conceptCount;

  CategoryModel({
    required this.id,
    required this.name,
    required this.shortName,
    required this.description,
    required this.color,
    required this.conceptCount,
  });

  factory CategoryModel.fromJson(Map<String, dynamic> json) {
    return CategoryModel(
      id: json['id'] ?? '',
      name: json['name'] ?? '',
      shortName: json['shortName'] ?? '',
      description: json['description'] ?? '',
      color: json['color'] ?? '#6366f1',
      conceptCount: (json['conceptCount'] ?? 0) as int,
    );
  }
}

class ProcessStepModel {
  final String title;
  final String detail;

  ProcessStepModel({required this.title, required this.detail});

  factory ProcessStepModel.fromJson(Map<String, dynamic> json) {
    return ProcessStepModel(
      title: json['title'] ?? '',
      detail: json['detail'] ?? '',
    );
  }
}

class CodeExampleModel {
  final String title;
  final String language;
  final String code;
  final String explanation;

  CodeExampleModel({
    required this.title,
    required this.language,
    required this.code,
    required this.explanation,
  });

  factory CodeExampleModel.fromJson(Map<String, dynamic> json) {
    return CodeExampleModel(
      title: json['title'] ?? '',
      language: json['language'] ?? 'text',
      code: json['code'] ?? '',
      explanation: json['explanation'] ?? '',
    );
  }
}

class QuizQuestionModel {
  final String question;
  final List<String> options;
  final int correctIndex;
  final String explanation;

  QuizQuestionModel({
    required this.question,
    required this.options,
    required this.correctIndex,
    required this.explanation,
  });

  factory QuizQuestionModel.fromJson(Map<String, dynamic> json) {
    return QuizQuestionModel(
      question: json['question'] ?? '',
      options: List<String>.from(json['options'] ?? const []),
      correctIndex: (json['correctIndex'] ?? 0) as int,
      explanation: json['explanation'] ?? '',
    );
  }
}

class ConceptModel {
  final String id;
  final int order;
  final String title;
  final String shortTitle;
  final String? englishTerm;
  final String category;
  final String level;
  final int readTimeMinutes;
  final String summary;
  final String whatIsIt;
  final String whyUsed;
  final String howItWorks;
  final List<String> whereUsed;
  final String realLifeAnalogy;
  final String projectExample;
  final List<ProcessStepModel> processSteps;
  final List<String> keyTakeaways;
  final List<String> relatedIds;
  final CodeExampleModel? codeExample;
  final QuizQuestionModel quiz;

  ConceptModel({
    required this.id,
    required this.order,
    required this.title,
    required this.shortTitle,
    this.englishTerm,
    required this.category,
    required this.level,
    required this.readTimeMinutes,
    required this.summary,
    required this.whatIsIt,
    required this.whyUsed,
    required this.howItWorks,
    required this.whereUsed,
    required this.realLifeAnalogy,
    required this.projectExample,
    required this.processSteps,
    required this.keyTakeaways,
    required this.relatedIds,
    this.codeExample,
    required this.quiz,
  });

  factory ConceptModel.fromJson(Map<String, dynamic> json) {
    return ConceptModel(
      id: json['id'] ?? '',
      order: (json['order'] ?? 0) as int,
      title: json['title'] ?? '',
      shortTitle: json['shortTitle'] ?? '',
      englishTerm: json['englishTerm'],
      category: json['category'] ?? '',
      level: json['level'] ?? 'baslangic',
      readTimeMinutes: (json['readTimeMinutes'] ?? 5) as int,
      summary: json['summary'] ?? '',
      whatIsIt: json['whatIsIt'] ?? '',
      whyUsed: json['whyUsed'] ?? '',
      howItWorks: json['howItWorks'] ?? '',
      whereUsed: List<String>.from(json['whereUsed'] ?? const []),
      realLifeAnalogy: json['realLifeAnalogy'] ?? '',
      projectExample: json['projectExample'] ?? '',
      processSteps: (json['processSteps'] as List? ?? const [])
          .map((e) => ProcessStepModel.fromJson(Map<String, dynamic>.from(e)))
          .toList(),
      keyTakeaways: List<String>.from(json['keyTakeaways'] ?? const []),
      relatedIds: List<String>.from(json['relatedIds'] ?? const []),
      codeExample: json['codeExample'] != null
          ? CodeExampleModel.fromJson(Map<String, dynamic>.from(json['codeExample']))
          : null,
      quiz: QuizQuestionModel.fromJson(Map<String, dynamic>.from(json['quiz'] ?? const {})),
    );
  }
}

class ConceptDetailModel {
  final ConceptModel concept;
  final List<ConceptModel> relatedConcepts;

  ConceptDetailModel({
    required this.concept,
    required this.relatedConcepts,
  });

  factory ConceptDetailModel.fromJson(Map<String, dynamic> json) {
    return ConceptDetailModel(
      concept: ConceptModel.fromJson(Map<String, dynamic>.from(json['concept'])),
      relatedConcepts: (json['relatedConcepts'] as List? ?? const [])
          .map((e) => ConceptModel.fromJson(Map<String, dynamic>.from(e)))
          .toList(),
    );
  }
}

class LearningPathModel {
  final String id;
  final String title;
  final String subtitle;
  final String description;
  final String estimatedHours;
  final List<String> conceptIds;

  LearningPathModel({
    required this.id,
    required this.title,
    required this.subtitle,
    required this.description,
    required this.estimatedHours,
    required this.conceptIds,
  });

  factory LearningPathModel.fromJson(Map<String, dynamic> json) {
    return LearningPathModel(
      id: json['id'] ?? '',
      title: json['title'] ?? '',
      subtitle: json['subtitle'] ?? '',
      description: json['description'] ?? '',
      estimatedHours: json['estimatedHours'] ?? '',
      conceptIds: List<String>.from(json['conceptIds'] ?? const []),
    );
  }
}

class ArenaQuestionModel {
  final String conceptId;
  final String conceptTitle;
  final String question;
  final List<String> options;
  final int correctIndex;
  final String explanation;

  ArenaQuestionModel({
    required this.conceptId,
    required this.conceptTitle,
    required this.question,
    required this.options,
    required this.correctIndex,
    required this.explanation,
  });

  factory ArenaQuestionModel.fromJson(Map<String, dynamic> json) {
    return ArenaQuestionModel(
      conceptId: json['conceptId'] ?? '',
      conceptTitle: json['conceptTitle'] ?? '',
      question: json['question'] ?? '',
      options: List<String>.from(json['options'] ?? const []),
      correctIndex: (json['correctIndex'] ?? 0) as int,
      explanation: json['explanation'] ?? '',
    );
  }
}
