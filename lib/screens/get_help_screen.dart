import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:google_fonts/google_fonts.dart';
import '../models/models.dart';
import '../data/mock_data.dart';

class GetHelpScreen extends StatelessWidget {
  const GetHelpScreen({super.key});

  Future<void> _makeCall(String phoneNumber) async {
    final uri = Uri(scheme: 'tel', path: phoneNumber);
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri);
    }
  }

  Future<void> _openWebsite(String url) async {
    final uri = Uri.parse(url);
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri, mode: LaunchMode.externalApplication);
    }
  }

  IconData _getIcon(String iconName) {
    switch (iconName) {
      case 'local_police':
        return Icons.shield_rounded;
      case 'security':
        return Icons.radio_rounded;
      case 'account_balance':
        return Icons.account_balance_rounded;
      case 'gavel':
        return Icons.gavel_rounded;
      default:
        return Icons.shield_rounded;
    }
  }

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
              Text(
                'Get Help',
                style: GoogleFonts.inter(
                  fontSize: 28,
                  fontWeight: FontWeight.w800,
                  color: const Color(0xFF002045),
                ),
              ),
              const SizedBox(height: 8),
              Text(
                'Find the right authority to contact for your incident.',
                style: GoogleFonts.inter(
                  fontSize: 14,
                  color: const Color(0xFF43474E),
                  height: 1.4,
                ),
              ),
              const SizedBox(height: 24),
              GridView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: 2,
                  childAspectRatio: 0.85,
                  crossAxisSpacing: 16,
                  mainAxisSpacing: 16,
                ),
                itemCount: helpAuthorities.length,
                itemBuilder: (context, index) {
                  final auth = helpAuthorities[index];
                  return Container(
                    padding: const EdgeInsets.all(20),
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: const Color(0xFFC4C6CF).withOpacity(0.3)),
                      boxShadow: [
                        BoxShadow(
                          color: const Color(0xFF002045).withOpacity(0.04),
                          blurRadius: 16,
                          offset: const Offset(0, 4),
                        ),
                      ],
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Container(
                          width: 48,
                          height: 48,
                          decoration: BoxDecoration(
                            color: _parseColor(auth.badgeBg),
                            borderRadius: BorderRadius.circular(24),
                          ),
                          child: Icon(_getIcon(auth.icon), size: 28, color: _parseColor(auth.badgeText)),
                        ),
                        const SizedBox(height: 16),
                        Text(
                          auth.name,
                          style: GoogleFonts.inter(
                            fontSize: 16,
                            fontWeight: FontWeight.w700,
                            color: const Color(0xFF002045),
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          auth.fullName,
                          style: GoogleFonts.inter(
                            fontSize: 12,
                            color: const Color(0xFF43474E),
                          ),
                        ),
                        const SizedBox(height: 12),
                        Expanded(
                          child: Text(
                            auth.description,
                            style: GoogleFonts.inter(
                              fontSize: 12,
                              color: const Color(0xFF43474E),
                              height: 1.4,
                            ),
                          ),
                        ),
                        const SizedBox(height: 12),
                        Row(
                          children: [
                            Expanded(
                              child: ElevatedButton.icon(
                                onPressed: () => _makeCall(auth.phone),
                                icon: Icon(Icons.phone_rounded, size: 16),
                                label: Text(
                                  'Call ${auth.phone}',
                                  style: GoogleFonts.inter(fontSize: 12),
                                ),
                                style: ElevatedButton.styleFrom(
                                  backgroundColor: _parseColor(auth.buttonColor.split(' ')[0].replaceFirst('bg-', '#').replaceFirst('hover:', '')),
                                  foregroundColor: Colors.white,
                                  padding: const EdgeInsets.symmetric(vertical: 10),
                                  shape: RoundedRectangleBorder(
                                    borderRadius: BorderRadius.circular(12),
                                  ),
                                  elevation: 0,
                                ),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 8),
                        OutlinedButton.icon(
                          onPressed: () => _openWebsite(auth.website),
                          icon: Icon(Icons.open_in_new_rounded, size: 16, color: const Color(0xFF74777F)),
                          label: Text(
                            'Visit Website',
                            style: GoogleFonts.inter(fontSize: 12),
                          ),
                          style: OutlinedButton.styleFrom(
                            foregroundColor: const Color(0xFF002045),
                            side: const BorderSide(color: Color(0xFFC4C6CF)),
                            padding: const EdgeInsets.symmetric(vertical: 10),
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(12),
                            ),
                          ),
                        ),
                      ],
                    ),
                  );
                },
              ),
            ],
          ),
        ),
      ),
    );
  }

  Color _parseColor(String hex) {
    hex = hex.replaceFirst('#', '');
    if (hex.length == 6) {
      return Color(int.parse('FF$hex', radix: 16));
    }
    return const Color(0xFF002045);
  }
}
