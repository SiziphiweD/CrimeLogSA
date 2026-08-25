import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../models/models.dart';

class HomeScreen extends StatelessWidget {
  final UserProfile user;
  final int activeCasesCount;
  final Function(ScreenType) onNavigate;
  final VoidCallback onOpenNotifications;
  final int unreadNotificationsCount;

  const HomeScreen({
    super.key,
    required this.user,
    required this.activeCasesCount,
    required this.onNavigate,
    required this.onOpenNotifications,
    required this.unreadNotificationsCount,
  });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF8F9FF),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Hello, ${user.name.split(' ')[0]}',
                          style: GoogleFonts.inter(
                            fontSize: 24,
                            fontWeight: FontWeight.w800,
                            color: const Color(0xFF002045),
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          'Stay safe and informed.',
                          style: GoogleFonts.inter(
                            fontSize: 14,
                            color: const Color(0xFF43474E),
                          ),
                        ),
                      ],
                    ),
                  ),
                  Container(
                    width: 48,
                    height: 48,
                    decoration: BoxDecoration(
                      color: const Color(0xFFEFF4FF),
                      shape: BoxShape.circle,
                    ),
                    child: IconButton(
                      onPressed: onOpenNotifications,
                      icon: const Icon(Icons.notifications_outlined, color: Color(0xFF002045)),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),
              _buildReportCard(context),
              const SizedBox(height: 20),
              Row(
                children: [
                  Expanded(child: _buildBentoCard(
                    context,
                    icon: Icons.folder_open_rounded,
                    title: 'My Cases',
                    subtitle: '$activeCasesCount Active',
                    color: const Color(0xFF002045),
                    onTap: () => onNavigate(ScreenType.cases),
                  )),
                  const SizedBox(width: 12),
                  Expanded(child: _buildBentoCard(
                    context,
                    icon: Icons.verified_user_rounded,
                    title: 'Scam Check',
                    subtitle: 'Verify before paying',
                    color: const Color(0xFF006B5F),
                    onTap: () => onNavigate(ScreenType.scamCheck),
                  )),
                ],
              ),
              const SizedBox(height: 12),
              _buildHelpBanner(context),
              const SizedBox(height: 24),
              _buildSafetyTips(context),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildReportCard(BuildContext context) {
    return InkWell(
      onTap: () => onNavigate(ScreenType.reportCategory),
      child: Container(
        width: double.infinity,
        padding: const EdgeInsets.all(24),
        decoration: BoxDecoration(
          color: const Color(0xFF002045),
          borderRadius: BorderRadius.circular(24),
          boxShadow: [
            BoxShadow(
              color: const Color(0xFF002045).withOpacity(0.3),
              blurRadius: 24,
              offset: const Offset(0, 8),
            ),
          ],
        ),
        child: Row(
          children: [
            Container(
              width: 56,
              height: 56,
              decoration: BoxDecoration(
                color: Colors.white.withOpacity(0.15),
                shape: BoxShape.circle,
              ),
              child: const Icon(
                Icons.warning_amber_rounded,
                color: Colors.white,
                size: 32,
              ),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Report an Incident',
                    style: GoogleFonts.inter(
                      fontSize: 18,
                      fontWeight: FontWeight.w700,
                      color: Colors.white,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    'Log a crime or suspicious activity securely.',
                    style: GoogleFonts.inter(
                      fontSize: 13,
                      color: const Color(0xFFADC7F7),
                    ),
                  ),
                ],
              ),
            ),
            Icon(Icons.chevron_right_rounded, color: const Color(0xFFADC7F7)),
          ],
        ),
      ),
    );
  }

  Widget _buildBentoCard(BuildContext context, {
    required IconData icon,
    required String title,
    required String subtitle,
    required Color color,
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: const Color(0xFFC4C6CF).withOpacity(0.3)),
          boxShadow: [
            BoxShadow(
              color: const Color(0xFF002045).withOpacity(0.04),
              blurRadius: 12,
              offset: const Offset(0, 4),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: 40,
              height: 40,
              decoration: BoxDecoration(
                color: const Color(0xFFEFF4FF),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Icon(icon, color: color, size: 24),
            ),
            const SizedBox(height: 16),
            Text(
              title,
              style: GoogleFonts.inter(
                fontSize: 16,
                fontWeight: FontWeight.w700,
                color: const Color(0xFF002045),
              ),
            ),
            const SizedBox(height: 4),
            Text(
              subtitle,
              style: GoogleFonts.inter(
                fontSize: 12,
                color: const Color(0xFF74777F),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildHelpBanner(BuildContext context) {
    return InkWell(
      onTap: () => onNavigate(ScreenType.getHelp),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: const Color(0xFFEFF4FF),
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: const Color(0xFFD3E4FE)),
        ),
        child: Row(
          children: [
            Container(
              width: 44,
              height: 44,
              decoration: BoxDecoration(
                color: const Color(0xFF62FAE3),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Icon(Icons.headset_mic_rounded, color: const Color(0xFF007165), size: 24),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Get Help',
                    style: GoogleFonts.inter(
                      fontSize: 16,
                      fontWeight: FontWeight.w700,
                      color: const Color(0xFF002045),
                    ),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    'Contact support organizations & SAPS hotlines.',
                    style: GoogleFonts.inter(
                      fontSize: 13,
                      color: const Color(0xFF43474E),
                    ),
                  ),
                ],
              ),
            ),
            Icon(Icons.chevron_right_rounded, color: const Color(0xFF74777F)),
          ],
        ),
      ),
    );
  }

  Widget _buildSafetyTips(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Text(
              'Safety Tips & Alerts',
              style: GoogleFonts.inter(
                fontSize: 18,
                fontWeight: FontWeight.w700,
                color: const Color(0xFF002045),
              ),
            ),
            const SizedBox(width: 8),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
              decoration: BoxDecoration(
                color: const Color(0xFF62FAE3).withOpacity(0.2),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Row(
                children: [
                  Icon(Icons.shield_rounded, size: 14, color: const Color(0xFF006B5F)),
                  const SizedBox(width: 4),
                  Text(
                    'Live Advisory',
                    style: GoogleFonts.inter(
                      fontSize: 12,
                      fontWeight: FontWeight.w600,
                      color: const Color(0xFF006B5F),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
        const SizedBox(height: 12),
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: const Color(0xFFC4C6CF).withOpacity(0.3)),
            boxShadow: [
              BoxShadow(
                color: const Color(0xFF002045).withOpacity(0.04),
                blurRadius: 12,
                offset: const Offset(0, 4),
              ),
            ],
          ),
          child: Row(
            children: [
              Container(
                width: 44,
                height: 44,
                decoration: BoxDecoration(
                  color: const Color(0xFFFFDDBB),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Icon(Icons.lightbulb_rounded, color: const Color(0xFF4E2F00), size: 24),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'New Phishing Scam Alert',
                      style: GoogleFonts.inter(
                        fontSize: 14,
                        fontWeight: FontWeight.w700,
                        color: const Color(0xFF002045),
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      'Be aware of fake SMS messages claiming to be from local banks (FNB, Standard Bank, Capitec) requesting immediate OTPs to avoid account blockages.',
                      style: GoogleFonts.inter(
                        fontSize: 13,
                        color: const Color(0xFF43474E),
                        height: 1.4,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
