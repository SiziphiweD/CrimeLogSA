import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../models/models.dart';

class BottomNavBar extends StatelessWidget {
  final ScreenType currentScreen;
  final Function(ScreenType) onNavigate;
  final int activeCasesCount;

  const BottomNavBar({
    super.key,
    required this.currentScreen,
    required this.onNavigate,
    this.activeCasesCount = 0,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFFF8F9FF),
        border: Border(top: BorderSide(color: const Color(0xFFC4C6CF).withOpacity(0.3))),
        boxShadow: [
          BoxShadow(
            color: const Color(0xFF002045).withOpacity(0.06),
            blurRadius: 12,
            offset: const Offset(0, -4),
          ),
        ],
      ),
      child: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: [
              _buildNavItem(
                icon: Icons.home_rounded,
                activeIcon: Icons.home,
                label: 'Home',
                screen: ScreenType.home,
              ),
              _buildNavItem(
                icon: Icons.folder_open_rounded,
                activeIcon: Icons.folder_open,
                label: 'Cases',
                screen: ScreenType.cases,
                showBadge: activeCasesCount > 0 && currentScreen != ScreenType.cases,
              ),
              _buildNavItem(
                icon: Icons.verified_user_rounded,
                activeIcon: Icons.verified_user,
                label: 'Scam Check',
                screen: ScreenType.scamCheck,
              ),
              _buildNavItem(
                icon: Icons.person_outline_rounded,
                activeIcon: Icons.person,
                label: 'Profile',
                screen: ScreenType.profile,
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildNavItem({
    required IconData icon,
    required IconData activeIcon,
    required String label,
    required ScreenType screen,
    bool showBadge = false,
  }) {
    final isActive = currentScreen == screen;
    return GestureDetector(
      onTap: () => onNavigate(screen),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        decoration: BoxDecoration(
          color: isActive ? const Color(0xFF1A365D) : Colors.transparent,
          borderRadius: BorderRadius.circular(16),
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Stack(
              clipBehavior: Clip.none,
              children: [
                Icon(
                  isActive ? activeIcon : icon,
                  size: 24,
                  color: isActive ? Colors.white : const Color(0xFF43474E),
                ),
                if (showBadge)
                  Positioned(
                    right: -4,
                    top: -4,
                    child: Container(
                      width: 8,
                      height: 8,
                      decoration: const BoxDecoration(
                        color: Color(0xFF006B5F),
                        shape: BoxShape.circle,
                      ),
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 4),
            Text(
              label,
              style: GoogleFonts.inter(
                fontSize: 11,
                fontWeight: isActive ? FontWeight.w700 : FontWeight.w500,
                color: isActive ? Colors.white : const Color(0xFF43474E),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
