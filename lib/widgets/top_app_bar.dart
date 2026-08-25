import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../models/models.dart';

class TopAppBar extends StatelessWidget implements PreferredSizeWidget {
  final String? title;
  final bool showBack;
  final VoidCallback? onBack;
  final bool showClose;
  final VoidCallback? onClose;
  final Widget? rightAction;
  final int unreadCount;
  final VoidCallback? onNotificationClick;

  const TopAppBar({
    super.key,
    this.title,
    this.showBack = false,
    this.onBack,
    this.showClose = false,
    this.onClose,
    this.rightAction,
    this.unreadCount = 0,
    this.onNotificationClick,
  });

  @override
  Size get preferredSize => const Size.fromHeight(56);

  @override
  Widget build(BuildContext context) {
    return AppBar(
      backgroundColor: const Color(0xFFF8F9FF),
      elevation: 0,
      leading: showBack && onBack != null
          ? IconButton(
              onPressed: onBack,
              icon: const Icon(Icons.arrow_back_rounded, color: Color(0xFF002045)),
            )
          : showClose && onClose != null
              ? IconButton(
                  onPressed: onClose,
                  icon: const Icon(Icons.close_rounded, color: Color(0xFF002045)),
                )
              : null,
      title: (showBack || showClose) && title != null
          ? Text(
              title!,
              style: GoogleFonts.inter(
                fontSize: 18,
                fontWeight: FontWeight.w700,
                color: const Color(0xFF002045),
              ),
            )
          : null,
      centerTitle: true,
      actions: [
        if (rightAction != null)
          rightAction!
        else if (onNotificationClick != null)
          IconButton(
            onPressed: onNotificationClick,
            icon: Stack(
              children: [
                const Icon(Icons.notifications_outlined, color: Color(0xFF002045)),
                if (unreadCount > 0)
                  Positioned(
                    right: 0,
                    top: 0,
                    child: Container(
                      width: 10,
                      height: 10,
                      decoration: const BoxDecoration(
                        color: Color(0xFFBA1A1A),
                        shape: BoxShape.circle,
                      ),
                    ),
                  ),
              ],
            ),
          ),
      ],
    );
  }
}
