import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import '../models/partial_user_profile.dart';
import '../theme.dart';
import '../models/models.dart';
import '../data/mock_data.dart';
import '../screens/splash_screen.dart';
import '../screens/onboarding_screen.dart';
import '../screens/auth_screen.dart';
import '../screens/home_screen.dart';
import '../screens/cases_screen.dart';
import '../screens/scam_checker_screen.dart';
import '../screens/get_help_screen.dart';
import '../screens/profile_screen.dart';
import '../screens/report/category_select_screen.dart';
import '../screens/report/incident_details_screen.dart';
import '../screens/report/evidence_upload_screen.dart';
import '../screens/report/case_summary_view.dart';
import '../widgets/top_app_bar.dart';
import '../widgets/bottom_nav_bar.dart';
import '../widgets/notifications_modal.dart';

class AppState extends ChangeNotifier {
  ScreenType currentScreen = ScreenType.splash;
  UserProfile user = initialUser;
  List<IncidentCase> cases = List.from(initialCases);
  List<AppNotification> notifications = List.from(initialNotifications);
  bool isNotificationsOpen = false;
  IncidentCase? selectedCase;
  IncidentCategory reportCategory = IncidentCategory.fraud;
  IncidentDetailsData? reportDetails;
  List<EvidenceItem> reportEvidence = [];

  void navigateTo(ScreenType screen) {
    currentScreen = screen;
    notifyListeners();
  }

  void loginSuccess(PartialUserProfile updatedUser) {
    user = user.copyWith(
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone,
      idNumber: updatedUser.idNumber,
    );
    currentScreen = ScreenType.home;
    notifyListeners();
  }

  void startReport() {
    reportEvidence = [];
    currentScreen = ScreenType.reportCategory;
    notifyListeners();
  }

  void selectCategory(IncidentCategory category) {
    reportCategory = category;
    currentScreen = ScreenType.reportDetails;
    notifyListeners();
  }

  void continueToEvidence(IncidentDetailsData data) {
    reportDetails = data;
    currentScreen = ScreenType.reportEvidence;
    notifyListeners();
  }

  void submitReport(List<EvidenceItem> evidence) {
    final randomNum = 10000 + (DateTime.now().millisecondsSinceEpoch % 90000);
    final newCaseNumber = 'CR-$randomNum';

    final newCase = IncidentCase(
      id: 'case-cr-$randomNum',
      caseNumber: newCaseNumber,
      title: reportDetails?.title ?? '$reportCategory Incident',
      category: reportCategory,
      description: reportDetails?.description ?? '',
      date: reportDetails?.date ?? '',
      location: reportDetails?.location ?? '',
      amountLost: reportDetails?.amountLost,
      suspectInfo: reportDetails?.suspectInfo,
      evidence: evidence,
      status: CaseStatus.underReview,
      reportedAt: 'Just now',
      timeline: [
        TimelineEvent(
          title: 'Incident Logged',
          time: 'Just now',
          status: TimelineStatus.completed,
          description: 'Report filed with 256-bit encrypted timestamp.',
        ),
        TimelineEvent(
          title: 'System Verification',
          time: 'In Progress',
          status: TimelineStatus.current,
          description: 'Scanning evidence items & cross-referencing databases.',
        ),
        TimelineEvent(
          title: 'Investigator Assigned',
          time: 'Awaiting action',
          status: TimelineStatus.pending,
          description: 'Will be assigned to SAPS Commercial Crimes Unit.',
        ),
      ],
    );

    cases.insert(0, newCase);
    selectedCase = newCase;
    notifications.insert(
      0,
      AppNotification(
        id: 'notif-new-${DateTime.now().millisecondsSinceEpoch}',
        title: 'Case #$newCaseNumber Created',
        message: 'Your report has been logged and assigned case #$newCaseNumber.',
        time: 'Just now',
        read: false,
        type: NotificationType.update,
      ),
    );

    currentScreen = ScreenType.caseSummary;
    notifyListeners();
  }

  void selectCase(IncidentCase caseItem) {
    selectedCase = caseItem;
    currentScreen = ScreenType.caseSummary;
    notifyListeners();
  }

  void markNotificationsAsRead() {
    notifications = notifications.map((n) => n.copyWith(read: true)).toList();
    notifyListeners();
  }

  void openNotifications() {
    isNotificationsOpen = true;
    notifyListeners();
  }

  void closeNotifications() {
    isNotificationsOpen = false;
    notifyListeners();
  }

  void updateUser(PartialUserProfile updated) {
    user = user.copyWith(
      name: updated.name,
      email: updated.email,
      phone: updated.phone,
      idNumber: updated.idNumber,
    );
    notifyListeners();
  }

  void logout() {
    currentScreen = ScreenType.auth;
    notifyListeners();
  }

  int get unreadNotificationsCount => notifications.where((n) => !n.read).length;
  int get activeCasesCount => cases.where((c) => c.status != CaseStatus.closed).length;
}

void main() {
  runApp(
    ChangeNotifierProvider(
      create: (_) => AppState(),
      child: const CrimeLogSAApp(),
    ),
  );
}

class CrimeLogSAApp extends StatelessWidget {
  const CrimeLogSAApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'CrimeLog SA',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      home: const AppNavigation(),
    );
  }
}

class AppNavigation extends StatelessWidget {
  const AppNavigation({super.key});

  @override
  Widget build(BuildContext context) {
    return Consumer<AppState>(
      builder: (context, appState, child) {
        final screen = appState.currentScreen;

        Widget body;
        bool showBottomNav = false;

        switch (screen) {
          case ScreenType.splash:
            body = SplashScreen(onComplete: () => appState.navigateTo(ScreenType.onboarding));
            break;
          case ScreenType.onboarding:
            body = OnboardingScreen(onFinish: () => appState.navigateTo(ScreenType.auth));
            break;
          case ScreenType.auth:
            body = AuthScreen(onLoginSuccess: appState.loginSuccess);
            break;
          case ScreenType.home:
            body = HomeScreen(
              user: appState.user,
              activeCasesCount: appState.activeCasesCount,
              onNavigate: appState.navigateTo,
              onOpenNotifications: appState.openNotifications,
              unreadNotificationsCount: appState.unreadNotificationsCount,
            );
            showBottomNav = true;
            break;
          case ScreenType.cases:
            body = CasesScreen(
              cases: appState.cases,
              onSelectCase: appState.selectCase,
              onNewReport: appState.startReport,
            );
            showBottomNav = true;
            break;
          case ScreenType.scamCheck:
            body = const ScamCheckerScreen();
            showBottomNav = true;
            break;
          case ScreenType.getHelp:
            body = const GetHelpScreen();
            showBottomNav = true;
            break;
          case ScreenType.profile:
            body = ProfileScreen(
              user: appState.user,
              onUpdateUser: appState.updateUser,
              onLogout: appState.logout,
              onOpenFlutterCode: () {},
            );
            showBottomNav = true;
            break;
          case ScreenType.reportCategory:
            body = CategorySelectScreen(
              selectedCategory: appState.reportCategory,
              onSelectCategory: appState.selectCategory,
              onBack: () => appState.navigateTo(ScreenType.home),
            );
            break;
          case ScreenType.reportDetails:
            body = IncidentDetailsScreen(
              category: appState.reportCategory,
              onContinue: appState.continueToEvidence,
              onSaveDraft: () {
                appState.navigateTo(ScreenType.home);
              },
            );
            break;
          case ScreenType.reportEvidence:
            body = EvidenceUploadScreen(
              initialEvidence: appState.reportEvidence,
              onSubmitReport: appState.submitReport,
              onSaveDraft: () {
                appState.navigateTo(ScreenType.home);
              },
              onBack: () => appState.navigateTo(ScreenType.reportDetails),
            );
            break;
          case ScreenType.caseSummary:
            if (appState.selectedCase != null) {
              body = CaseSummaryView(
                incidentCase: appState.selectedCase!,
                onDone: () => appState.navigateTo(ScreenType.cases),
                onClose: () => appState.navigateTo(ScreenType.cases),
                onAddEvidence: () => appState.navigateTo(ScreenType.reportEvidence),
              );
            } else {
              body = HomeScreen(
                user: appState.user,
                activeCasesCount: appState.activeCasesCount,
                onNavigate: appState.navigateTo,
                onOpenNotifications: appState.openNotifications,
                unreadNotificationsCount: appState.unreadNotificationsCount,
              );
              showBottomNav = true;
            }
            break;
        }

        return Scaffold(
          backgroundColor: AppTheme.background,
          body: body,
          bottomNavigationBar: showBottomNav
              ? BottomNavBar(
                  currentScreen: screen,
                  onNavigate: appState.navigateTo,
                  activeCasesCount: appState.activeCasesCount,
                )
              : null,
        );
      },
    );
  }
}
