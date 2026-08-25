import React, { useState } from 'react';
import { X, Copy, Check, Terminal, FileCode, Layers, PlayCircle, Smartphone } from 'lucide-react';

interface FlutterExportModalProps {
  onClose: () => void;
}

export const FlutterExportModal: React.FC<FlutterExportModalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'main' | 'theme' | 'screens' | 'pubspec' | 'instructions'>('main');
  const [copied, setCopied] = useState(false);

  const pubspecCode = `name: crimelog_sa
description: "CrimeLog SA - Incident Reporting, Evidence Vault & Scam Verification in South Africa."
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  google_fonts: ^6.1.0
  intl: ^0.19.0
  file_picker: ^8.0.0
  url_launcher: ^6.2.5
  provider: ^6.1.2
  cupertino_icons: ^1.0.6

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true
  assets:
    - assets/
`;

  const themeCode = `import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AppTheme {
  static const Color primary = Color(0xFF002045);
  static const Color primaryContainer = Color(0xFF1A365D);
  static const Color secondary = Color(0xFF006B5F);
  static const Color secondaryContainer = Color(0xFF62FAE3);
  static const Color onSecondaryContainer = Color(0xFF007165);
  static const Color background = Color(0xFFF8F9FF);
  static const Color surface = Color(0xFFFFFFFF);
  static const Color surfaceContainerLow = Color(0xFFEFF4FF);
  static const Color surfaceContainer = Color(0xFFE5EEFF);
  static const Color onSurface = Color(0xFF0B1C30);
  static const Color onSurfaceVariant = Color(0xFF43474E);
  static const Color outline = Color(0xFF74777F);
  static const Color outlineVariant = Color(0xFFC4C6CF);
  static const Color error = Color(0xFFBA1A1A);
  static const Color errorContainer = Color(0xFFFFDAD6);
  static const Color tertiaryAccent = Color(0xFFFFB95F);

  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.light,
      primaryColor: primary,
      scaffoldBackgroundColor: background,
      textTheme: GoogleFonts.interTextTheme(),
      colorScheme: ColorScheme.fromSeed(
        seedColor: primary,
        primary: primary,
        secondary: secondary,
        surface: surface,
        error: error,
      ),
      appBarTheme: const AppBarTheme(
        backgroundColor: background,
        elevation: 0,
        centerTitle: true,
        foregroundColor: primary,
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: primary,
          foregroundColor: Colors.white,
          elevation: 2,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(100),
          ),
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
        ),
      ),
    );
  }
}
`;

  const mainCode = `import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

void main() {
  runApp(const CrimeLogSAApp());
}

class CrimeLogSAApp extends StatelessWidget {
  const CrimeLogSAApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'CrimeLog SA',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        primaryColor: const Color(0xFF002045),
        scaffoldBackgroundColor: const Color(0xFFF8F9FF),
        textTheme: GoogleFonts.interTextTheme(),
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF002045),
          primary: const Color(0xFF002045),
          secondary: const Color(0xFF006B5F),
          surface: Colors.white,
        ),
      ),
      home: const MainNavigationScreen(),
    );
  }
}

class MainNavigationScreen extends StatefulWidget {
  const MainNavigationScreen({super.key});

  @override
  State<MainNavigationScreen> createState() => _MainNavigationScreenState();
}

class _MainNavigationScreenState extends State<MainNavigationScreen> {
  int _currentIndex = 0;

  final List<Widget> _screens = [
    const HomeScreen(),
    const CasesScreen(),
    const ScamCheckScreen(),
    const ProfileScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: _screens[_currentIndex],
      bottomNavigationBar: NavigationBar(
        selectedIndex: _currentIndex,
        onDestinationSelected: (index) => setState(() => _currentIndex = index),
        backgroundColor: const Color(0xFFF8F9FF),
        elevation: 4,
        destinations: const [
          NavigationDestination(icon: Icon(Icons.home_outlined), selectedIcon: Icon(Icons.home), label: 'Home'),
          NavigationDestination(icon: Icon(Icons.folder_open_outlined), selectedIcon: Icon(Icons.folder_open), label: 'Cases'),
          NavigationDestination(icon: Icon(Icons.shield_outlined), selectedIcon: Icon(Icons.shield), label: 'Scam Check'),
          NavigationDestination(icon: Icon(Icons.person_outline), selectedIcon: Icon(Icons.person), label: 'Profile'),
        ],
      ),
    );
  }
}

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Hello, Alex', style: TextStyle(fontWeight: FontWeight.bold, color: Color(0xFF002045))),
        actions: [
          IconButton(
            icon: const Icon(Icons.notifications_outlined, color: Color(0xFF002045)),
            onPressed: () {},
          )
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            // Report Incident Action Card
            InkWell(
              onTap: () {
                Navigator.push(context, MaterialPageRoute(builder: (_) => const ReportCategoryScreen()));
              },
              child: Container(
                width: double.infinity,
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: const Color(0xFF002045),
                  borderRadius: BorderRadius.circular(20),
                  boxShadow: [
                    BoxShadow(color: const Color(0xFF002045).withOpacity(0.2), blurRadius: 16, offset: const Offset(0, 6))
                  ],
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(color: Colors.white.withOpacity(0.15), shape: BoxShape.circle),
                      child: const Icon(Icons.warning_amber_rounded, color: Colors.white, size: 28),
                    ),
                    const SizedBox(height: 16),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: const [
                        Text('Report an Incident', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold, color: Colors.white)),
                        Icon(Icons.chevron_right, color: Color(0xFFADC7F7)),
                      ],
                    ),
                    const SizedBox(height: 4),
                    const Text('Log a crime or suspicious activity securely.', style: TextStyle(color: Color(0xFFADC7F7), fontSize: 14)),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 16),
            // Bento Grid Row
            Row(
              children: [
                Expanded(
                  child: Container(
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: const Color(0xFFC4C6CF).withOpacity(0.4)),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: const [
                        Icon(Icons.folder_open, color: Color(0xFF002045)),
                        SizedBox(height: 12),
                        Text('My Cases', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                        Text('2 Active cases', style: TextStyle(color: Color(0xFF74777F), fontSize: 12)),
                      ],
                    ),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Container(
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: const Color(0xFFC4C6CF).withOpacity(0.4)),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: const [
                        Icon(Icons.verified_user_outlined, color: Color(0xFF006B5F)),
                        SizedBox(height: 12),
                        Text('Scam Check', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                        Text('Verify before paying', style: TextStyle(color: Color(0xFF74777F), fontSize: 12)),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class CasesScreen extends StatelessWidget {
  const CasesScreen({super.key});
  @override
  Widget build(BuildContext context) => const Scaffold(body: Center(child: Text('My Cases Screen')));
}

class ScamCheckScreen extends StatelessWidget {
  const ScamCheckScreen({super.key});
  @override
  Widget build(BuildContext context) => const Scaffold(body: Center(child: Text('Scam Check Screen')));
}

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});
  @override
  Widget build(BuildContext context) => const Scaffold(body: Center(child: Text('Profile Screen')));
}

class ReportCategoryScreen extends StatelessWidget {
  const ReportCategoryScreen({super.key});
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('What would you like to report?')),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          _categoryTile(context, 'Fraud', Icons.warning_amber),
          _categoryTile(context, 'Online Scam', Icons.laptop_mac),
          _categoryTile(context, 'Banking Fraud', Icons.account_balance),
          _categoryTile(context, 'Cybercrime', Icons.security),
          _categoryTile(context, 'Identity Theft', Icons.credit_card),
          _categoryTile(context, 'Theft', Icons.shopping_bag_outlined),
        ],
      ),
    );
  }

  Widget _categoryTile(BuildContext context, String title, IconData icon) {
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      child: ListTile(
        leading: Icon(icon, color: const Color(0xFF002045)),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
        trailing: const Icon(Icons.chevron_right),
        onTap: () {},
      ),
    );
  }
}
`;

  const instructionsText = `### How to Run in VS Code & Android Studio Emulator:

1. **Open VS Code** and ensure Flutter & Dart extensions are installed.
2. Create a new Flutter project or open your workspace:
   \`\`\`bash
   flutter create crimelog_sa
   cd crimelog_sa
   \`\`\`
3. Replace \`pubspec.yaml\` with the provided configuration and run:
   \`\`\`bash
   flutter pub get
   \`\`\`
4. Replace \`lib/main.dart\` with the full Dart code.
5. **Start Android Studio Emulator**:
   - Open Android Studio -> **Device Manager** -> Start any Pixel emulator (e.g. Pixel 7 / Android 14).
   - In VS Code, press \`F5\` or click **Run > Start Debugging**.
   - Select your running Android emulator from the device picker.
6. The app will launch immediately with full hot-reload support!`;

  const currentCode =
    activeTab === 'main'
      ? mainCode
      : activeTab === 'theme'
      ? themeCode
      : activeTab === 'pubspec'
      ? pubspecCode
      : activeTab === 'instructions'
      ? instructionsText
      : mainCode;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-5">
      <div className="bg-[#0b1c30] text-white rounded-2xl w-full max-w-3xl shadow-2xl border border-[#1a365d] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#1a365d] flex items-center justify-between bg-[#002045]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#62fae3] text-[#002045] flex items-center justify-center font-bold">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">
                Flutter & Android Studio Code Package
              </h3>
              <p className="text-xs text-[#adc7f7]">
                Ready for VS Code development & Android Emulator execution
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close code modal"
            className="p-1.5 rounded-full text-[#adc7f7] hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#001733] px-4 pt-3 flex gap-2 overflow-x-auto border-b border-[#1a365d] hide-scrollbar">
          {[
            { id: 'main', label: 'lib/main.dart', icon: <FileCode className="w-3.5 h-3.5" /> },
            { id: 'theme', label: 'lib/theme.dart', icon: <Layers className="w-3.5 h-3.5" /> },
            { id: 'pubspec', label: 'pubspec.yaml', icon: <Terminal className="w-3.5 h-3.5" /> },
            { id: 'instructions', label: 'VS Code & Emulator Guide', icon: <PlayCircle className="w-3.5 h-3.5 text-[#62fae3]" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-t-lg text-xs font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#0b1c30] text-[#62fae3] border-t-2 border-[#62fae3]'
                  : 'text-[#adc7f7] hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Code Content */}
        <div className="flex-1 overflow-y-auto p-4 font-mono text-xs bg-[#0b1c30] leading-relaxed select-text text-gray-200">
          <pre className="whitespace-pre-wrap">{currentCode}</pre>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#1a365d] bg-[#001733] flex justify-between items-center">
          <span className="text-xs text-[#adc7f7]">
            Clean null-safe Dart 3.x with Material 3 & Google Fonts Inter
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="bg-[#006b5f] hover:bg-[#007165] text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#62fae3]" />
                  <span>Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
