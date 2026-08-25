import React, { useState } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingCarousel } from './components/OnboardingCarousel';
import { AuthScreen } from './components/AuthScreen';
import { HomeScreen } from './components/HomeScreen';
import { CategorySelect } from './components/ReportFlow/CategorySelect';
import { IncidentDetails } from './components/ReportFlow/IncidentDetails';
import { EvidenceUpload } from './components/ReportFlow/EvidenceUpload';
import { CaseSummaryView } from './components/ReportFlow/CaseSummaryView';
import { CasesScreen } from './components/CasesScreen';
import { ScamCheckerScreen } from './components/ScamCheckerScreen';
import { GetHelpScreen } from './components/GetHelpScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { TopAppBar } from './components/TopAppBar';
import { BottomNavBar } from './components/BottomNavBar';
import { NotificationsModal } from './components/NotificationsModal';
import { FlutterExportModal } from './components/FlutterExportModal';
import {
  ScreenType,
  IncidentCategory,
  IncidentCase,
  EvidenceItem,
  SuspectInfo,
  UserProfile,
  AppNotification,
} from './types';
import {
  INITIAL_USER,
  INITIAL_CASES,
  INITIAL_NOTIFICATIONS,
} from './data/mockData';

export default function App() {
  // Navigation & User State
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('splash');
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [cases, setCases] = useState<IncidentCase[]>(INITIAL_CASES);
  const [notifications, setNotifications] =
    useState<AppNotification[]>(INITIAL_NOTIFICATIONS);

  // Modals & Active items
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isFlutterModalOpen, setIsFlutterModalOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState<IncidentCase | null>(
    INITIAL_CASES[0]
  );

  // Ongoing Report State
  const [reportCategory, setReportCategory] =
    useState<IncidentCategory>('Fraud');
  const [reportDetails, setReportDetails] = useState<{
    title: string;
    description: string;
    date: string;
    location: string;
    amountLost?: number;
    suspectInfo: SuspectInfo;
  }>({
    title: 'Suspicious Bank Call & Unauthorized Debit',
    description:
      'Received a suspicious phone call claiming to be fraud prevention from my bank. Clicked verification link and money was moved.',
    date: new Date().toISOString().slice(0, 16),
    location: 'Rosebank, Johannesburg, GP',
    amountLost: 5000,
    suspectInfo: {
      phone: '083 492 1109',
      email: 'security-alert@apex-fintech-service.co.za',
      bankAccount: 'Standard Bank Acc 1092837461',
    },
  });
  const [reportEvidence, setReportEvidence] = useState<EvidenceItem[]>([]);

  // Handlers
  const handleSplashDone = () => {
    setCurrentScreen('onboarding');
  };

  const handleOnboardingDone = () => {
    setCurrentScreen('auth');
  };

  const handleLoginSuccess = (updatedUser: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...updatedUser }));
    setCurrentScreen('home');
  };

  const handleStartReport = () => {
    setReportEvidence([]);
    setCurrentScreen('report_category');
  };

  const handleSelectCategory = (cat: IncidentCategory) => {
    setReportCategory(cat);
    setReportDetails((prev) => ({
      ...prev,
      title: `${cat} Incident`,
    }));
    setCurrentScreen('report_details');
  };

  const handleDetailsContinue = (data: {
    title: string;
    description: string;
    date: string;
    location: string;
    amountLost?: number;
    suspectInfo: SuspectInfo;
  }) => {
    setReportDetails(data);
    setCurrentScreen('report_evidence');
  };

  const handleSubmitReport = (evidence: EvidenceItem[]) => {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const newCaseNumber = `CR-${randomNum}`;

    const newCase: IncidentCase = {
      id: `case-cr-${randomNum}`,
      caseNumber: newCaseNumber,
      title: reportDetails.title,
      category: reportCategory,
      description: reportDetails.description,
      date: reportDetails.date,
      location: reportDetails.location,
      amountLost: reportDetails.amountLost,
      suspectInfo: reportDetails.suspectInfo,
      evidence: evidence,
      status: 'Under Review',
      reportedAt: 'Just now',
      timeline: [
        {
          title: 'Incident Logged',
          time: 'Just now',
          status: 'completed',
          description: 'Report filed with 256-bit encrypted timestamp.',
        },
        {
          title: 'System Verification',
          time: 'In Progress',
          status: 'current',
          description: 'Scanning evidence items & cross-referencing databases.',
        },
        {
          title: 'Investigator Assigned',
          time: 'Awaiting action',
          status: 'pending',
          description: 'Will be assigned to SAPS Commercial Crimes Unit.',
        },
      ],
    };

    // Add to cases & notifications
    setCases((prev) => [newCase, ...prev]);
    setSelectedCase(newCase);
    setNotifications((prev) => [
      {
        id: `notif-new-${Date.now()}`,
        title: `Case #${newCaseNumber} Created`,
        message: `Your report has been logged and assigned case #${newCaseNumber}.`,
        time: 'Just now',
        read: false,
        type: 'update',
      },
      ...prev,
    ]);

    setCurrentScreen('case_summary');
  };

  const handleMarkNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;
  const activeCasesCount = cases.filter((c) => c.status !== 'Closed').length;

  // Render Screens
  if (currentScreen === 'splash') {
    return <SplashScreen onComplete={handleSplashDone} />;
  }

  if (currentScreen === 'onboarding') {
    return <OnboardingCarousel onFinish={handleOnboardingDone} />;
  }

  if (currentScreen === 'auth') {
    return <AuthScreen onLoginSuccess={handleLoginSuccess} />;
  }

  const isMainTabScreen =
    currentScreen === 'home' ||
    currentScreen === 'cases' ||
    currentScreen === 'scam_check' ||
    currentScreen === 'profile';

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-['Inter',sans-serif] select-none antialiased">
      {/* Top App Bar for sub-screens */}
      {currentScreen === 'report_category' && (
        <TopAppBar
          title="Report Incident"
          showBack
          onBack={() => setCurrentScreen('home')}
          unreadCount={unreadCount}
          onNotificationClick={() => setIsNotificationsOpen(true)}
        />
      )}

      {currentScreen === 'report_details' && (
        <TopAppBar
          title="Incident Details"
          showBack
          onBack={() => setCurrentScreen('report_category')}
          unreadCount={unreadCount}
          onNotificationClick={() => setIsNotificationsOpen(true)}
        />
      )}

      {currentScreen === 'report_evidence' && (
        <TopAppBar
          title="Upload Evidence"
          showBack
          onBack={() => setCurrentScreen('report_details')}
          unreadCount={unreadCount}
          onNotificationClick={() => setIsNotificationsOpen(true)}
        />
      )}

      {currentScreen === 'get_help' && (
        <TopAppBar
          title="Get Help & Hotlines"
          showBack
          onBack={() => setCurrentScreen('home')}
          unreadCount={unreadCount}
          onNotificationClick={() => setIsNotificationsOpen(true)}
        />
      )}

      {/* Screen Router */}
      {currentScreen === 'home' && (
        <HomeScreen
          user={user}
          activeCasesCount={activeCasesCount}
          onNavigate={(screen) => setCurrentScreen(screen)}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          unreadNotificationsCount={unreadCount}
        />
      )}

      {currentScreen === 'report_category' && (
        <CategorySelect
          selectedCategory={reportCategory}
          onSelectCategory={handleSelectCategory}
          onBack={() => setCurrentScreen('home')}
        />
      )}

      {currentScreen === 'report_details' && (
        <IncidentDetails
          category={reportCategory}
          initialData={reportDetails}
          onContinue={handleDetailsContinue}
          onSaveDraft={() => {
            alert('Draft saved to your device!');
            setCurrentScreen('home');
          }}
        />
      )}

      {currentScreen === 'report_evidence' && (
        <EvidenceUpload
          initialEvidence={reportEvidence}
          onSubmitReport={handleSubmitReport}
          onSaveDraft={() => {
            alert('Draft saved to your device!');
            setCurrentScreen('home');
          }}
          onBack={() => setCurrentScreen('report_details')}
        />
      )}

      {currentScreen === 'case_summary' && selectedCase && (
        <CaseSummaryView
          incidentCase={selectedCase}
          onDone={() => setCurrentScreen('cases')}
          onClose={() => setCurrentScreen('cases')}
          onAddEvidence={() => setCurrentScreen('report_evidence')}
        />
      )}

      {currentScreen === 'cases' && (
        <CasesScreen
          cases={cases}
          onSelectCase={(c) => {
            setSelectedCase(c);
            setCurrentScreen('case_summary');
          }}
          onNewReport={handleStartReport}
        />
      )}

      {currentScreen === 'scam_check' && <ScamCheckerScreen />}

      {currentScreen === 'get_help' && <GetHelpScreen />}

      {currentScreen === 'profile' && (
        <ProfileScreen
          user={user}
          onUpdateUser={(updated) => setUser((prev) => ({ ...prev, ...updated }))}
          onLogout={() => setCurrentScreen('auth')}
          onOpenFlutterCode={() => setIsFlutterModalOpen(true)}
        />
      )}

      {/* Bottom Navigation Bar on tab views */}
      {isMainTabScreen && (
        <BottomNavBar
          currentScreen={currentScreen}
          onNavigate={(screen) => setCurrentScreen(screen)}
          activeCasesCount={activeCasesCount}
        />
      )}

      {/* Notifications Modal */}
      {isNotificationsOpen && (
        <NotificationsModal
          notifications={notifications}
          onClose={() => setIsNotificationsOpen(false)}
          onMarkAllAsRead={handleMarkNotificationsRead}
        />
      )}

      {/* Flutter / Android Studio / VS Code Exporter Modal */}
      {isFlutterModalOpen && (
        <FlutterExportModal onClose={() => setIsFlutterModalOpen(false)} />
      )}
    </div>
  );
}
