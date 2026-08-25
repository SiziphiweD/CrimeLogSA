enum ScreenType {
  splash,
  onboarding,
  auth,
  home,
  reportCategory,
  reportDetails,
  reportEvidence,
  caseSummary,
  cases,
  scamCheck,
  getHelp,
  profile,
}

enum IncidentCategory {
  fraud,
  onlineScam,
  bankingFraud,
  cybercrime,
  identityTheft,
  theft,
  other,
}

enum EvidenceType {
  image,
  pdf,
  document,
  receipt,
}

enum EvidenceStatus {
  complete,
  uploading,
  error,
}

enum TimelineStatus {
  completed,
  current,
  pending,
}

enum RiskLevel {
  low,
  caution,
  high,
}

enum NotificationType {
  alert,
  update,
  security,
}

class SuspectInfo {
  final String? phone;
  final String? email;
  final String? bankAccount;
  final String? websiteUrl;
  final String? additionalDetails;

  const SuspectInfo({
    this.phone,
    this.email,
    this.bankAccount,
    this.websiteUrl,
    this.additionalDetails,
  });

  SuspectInfo copyWith({
    String? phone,
    String? email,
    String? bankAccount,
    String? websiteUrl,
    String? additionalDetails,
  }) {
    return SuspectInfo(
      phone: phone ?? this.phone,
      email: email ?? this.email,
      bankAccount: bankAccount ?? this.bankAccount,
      websiteUrl: websiteUrl ?? this.websiteUrl,
      additionalDetails: additionalDetails ?? this.additionalDetails,
    );
  }
}

class EvidenceItem {
  final String id;
  final String name;
  final String size;
  final EvidenceType type;
  final int progress;
  final String? url;
  final EvidenceStatus status;

  const EvidenceItem({
    required this.id,
    required this.name,
    required this.size,
    required this.type,
    required this.progress,
    this.url,
    required this.status,
  });

  EvidenceItem copyWith({
    String? id,
    String? name,
    String? size,
    EvidenceType? type,
    int? progress,
    String? url,
    EvidenceStatus? status,
  }) {
    return EvidenceItem(
      id: id ?? this.id,
      name: name ?? this.name,
      size: size ?? this.size,
      type: type ?? this.type,
      progress: progress ?? this.progress,
      url: url ?? this.url,
      status: status ?? this.status,
    );
  }
}

class TimelineEvent {
  final String title;
  final String time;
  final TimelineStatus status;
  final String? description;

  const TimelineEvent({
    required this.title,
    required this.time,
    required this.status,
    this.description,
  });
}

class IncidentCase {
  final String id;
  final String caseNumber;
  final String title;
  final IncidentCategory category;
  final String description;
  final String date;
  final String location;
  final double? amountLost;
  final SuspectInfo? suspectInfo;
  final List<EvidenceItem> evidence;
  final CaseStatus status;
  final List<TimelineEvent> timeline;
  final String reportedAt;

  const IncidentCase({
    required this.id,
    required this.caseNumber,
    required this.title,
    required this.category,
    required this.description,
    required this.date,
    required this.location,
    this.amountLost,
    this.suspectInfo,
    required this.evidence,
    required this.status,
    required this.timeline,
    required this.reportedAt,
  });
}

enum CaseStatus {
  active,
  pending,
  closed,
  underReview,
}

class ScamCheckItem {
  final String id;
  final QueryType queryType;
  final String identifier;
  final RiskLevel riskLevel;
  final int reportCount;
  final String title;
  final String description;
  final String? lastReported;
  final String? category;

  const ScamCheckItem({
    required this.id,
    required this.queryType,
    required this.identifier,
    required this.riskLevel,
    required this.reportCount,
    required this.title,
    required this.description,
    this.lastReported,
    this.category,
  });
}

enum QueryType {
  phone,
  email,
  bank,
  website,
}

class UserProfile {
  final String name;
  final String email;
  final String phone;
  final String idNumber;
  final bool isVerified;
  final String avatarUrl;
  final bool notificationsEnabled;
  final bool biometricsEnabled;

  const UserProfile({
    required this.name,
    required this.email,
    required this.phone,
    required this.idNumber,
    required this.isVerified,
    required this.avatarUrl,
    required this.notificationsEnabled,
    required this.biometricsEnabled,
  });

  UserProfile copyWith({
    String? name,
    String? email,
    String? phone,
    String? idNumber,
    bool? isVerified,
    String? avatarUrl,
    bool? notificationsEnabled,
    bool? biometricsEnabled,
  }) {
    return UserProfile(
      name: name ?? this.name,
      email: email ?? this.email,
      phone: phone ?? this.phone,
      idNumber: idNumber ?? this.idNumber,
      isVerified: isVerified ?? this.isVerified,
      avatarUrl: avatarUrl ?? this.avatarUrl,
      notificationsEnabled: notificationsEnabled ?? this.notificationsEnabled,
      biometricsEnabled: biometricsEnabled ?? this.biometricsEnabled,
    );
  }
}

class AppNotification {
  final String id;
  final String title;
  final String message;
  final String time;
  final bool read;
  final NotificationType type;

  const AppNotification({
    required this.id,
    required this.title,
    required this.message,
    required this.time,
    required this.read,
    required this.type,
  });

  AppNotification copyWith({
    String? id,
    String? title,
    String? message,
    String? time,
    bool? read,
    NotificationType? type,
  }) {
    return AppNotification(
      id: id ?? this.id,
      title: title ?? this.title,
      message: message ?? this.message,
      time: time ?? this.time,
      read: read ?? this.read,
      type: type ?? this.type,
    );
  }
}

class HelpAuthority {
  final String id;
  final String name;
  final String fullName;
  final String description;
  final String phone;
  final String emergencyPhone;
  final String website;
  final String badgeBg;
  final String badgeText;
  final String icon;
  final String buttonColor;

  const HelpAuthority({
    required this.id,
    required this.name,
    required this.fullName,
    required this.description,
    required this.phone,
    required this.emergencyPhone,
    required this.website,
    required this.badgeBg,
    required this.badgeText,
    required this.icon,
    required this.buttonColor,
  });
}
