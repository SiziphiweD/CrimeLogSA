import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../models/models.dart';
import '../data/mock_data.dart';

class ScamCheckerScreen extends StatefulWidget {
  const ScamCheckerScreen({super.key});

  @override
  State<ScamCheckerScreen> createState() => _ScamCheckerScreenState();
}

class _ScamCheckerScreenState extends State<ScamCheckerScreen> {
  final TextEditingController _queryController = TextEditingController();
  QueryType _activeType = QueryType.phone;
  ScamCheckItem? _searchResult;
  bool _hasSearched = false;

  void _handleSearch() {
    if (_queryController.text.trim().isEmpty) return;
    setState(() {
      _hasSearched = true;
      final cleanQuery = _queryController.text.trim().toLowerCase();
      final matched = mockScamDatabase.firstWhere(
        (item) =>
            item.identifier.toLowerCase().contains(cleanQuery) ||
            cleanQuery.contains(item.identifier.toLowerCase()),
        orElse: () => mockScamDatabase.first,
      );

      if (matched != null) {
        _searchResult = matched;
      } else if (cleanQuery.contains('scam') || cleanQuery.contains('fake') || cleanQuery.contains('071') || cleanQuery.contains('claim')) {
        _searchResult = ScamCheckItem(
          id: 'scam-dyn-${DateTime.now().millisecondsSinceEpoch}',
          queryType: _activeType,
          identifier: _queryController.text.trim(),
          riskLevel: RiskLevel.caution,
          reportCount: 3,
          title: 'Caution - Flagged Suspicious',
          description: '3 community reports registered in the past 14 days.',
          lastReported: 'Yesterday',
          category: 'Suspicious Activity',
        );
      } else {
        _searchResult = ScamCheckItem(
          id: 'scam-safe-${DateTime.now().millisecondsSinceEpoch}',
          queryType: _activeType,
          identifier: _queryController.text.trim(),
          riskLevel: RiskLevel.low,
          reportCount: 0,
          title: 'Low Risk',
          description: 'No community reports found in the CrimeLog SA database.',
          category: 'Clear Record',
        );
      }
    });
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
                'Scam Checker',
                style: GoogleFonts.inter(
                  fontSize: 28,
                  fontWeight: FontWeight.w800,
                  color: const Color(0xFF002045),
                ),
              ),
              const SizedBox(height: 8),
              Text(
                'Check a phone number, email, bank account, or website against community reports.',
                style: GoogleFonts.inter(
                  fontSize: 14,
                  color: const Color(0xFF43474E),
                  height: 1.4,
                ),
              ),
              const SizedBox(height: 24),
              Container(
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(20),
                  boxShadow: [
                    BoxShadow(
                      color: const Color(0xFF002045).withOpacity(0.06),
                      blurRadius: 16,
                      offset: const Offset(0, 4),
                    ),
                  ],
                ),
                child: Column(
                  children: [
                    Row(
                      children: [
                        Expanded(
                          child: TextField(
                            controller: _queryController,
                            decoration: InputDecoration(
                              hintText: 'Enter number, email, URL, account...',
                              hintStyle: GoogleFonts.inter(
                                fontSize: 14,
                                color: const Color(0xFF74777F),
                              ),
                              filled: true,
                              fillColor: const Color(0xFFF8F9FF),
                              border: OutlineInputBorder(
                                borderRadius: BorderRadius.circular(16),
                                borderSide: BorderSide.none,
                              ),
                              enabledBorder: OutlineInputBorder(
                                borderRadius: BorderRadius.circular(16),
                                borderSide: BorderSide.none,
                              ),
                              focusedBorder: OutlineInputBorder(
                                borderRadius: BorderRadius.circular(16),
                                borderSide: const BorderSide(color: Color(0xFF002045)),
                              ),
                              contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                            ),
                            style: GoogleFonts.inter(fontSize: 14),
                            onSubmitted: (_) => _handleSearch(),
                          ),
                        ),
                        const SizedBox(width: 12),
                        ElevatedButton(
                          onPressed: _handleSearch,
                          style: ElevatedButton.styleFrom(
                            backgroundColor: const Color(0xFF002045),
                            foregroundColor: Colors.white,
                            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(12),
                            ),
                            elevation: 0,
                          ),
                          child: Text(
                            'Check',
                            style: GoogleFonts.inter(
                              fontSize: 14,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 16),
                    Row(
                      children: QueryType.values.map((type) {
                        IconData icon;
                        String label;
                        switch (type) {
                          case QueryType.phone:
                            icon = Icons.phone_rounded;
                            label = 'Phone';
                            break;
                          case QueryType.email:
                            icon = Icons.email_rounded;
                            label = 'Email';
                            break;
                          case QueryType.bank:
                            icon = Icons.account_balance_rounded;
                            label = 'Bank';
                            break;
                          case QueryType.website:
                            icon = Icons.language_rounded;
                            label = 'Website';
                            break;
                        }
                        return Padding(
                          padding: const EdgeInsets.only(right: 8),
                          child: FilterChip(
                            label: Row(
                              children: [
                                Icon(icon, size: 16),
                                const SizedBox(width: 4),
                                Text(label),
                              ],
                            ),
                            selected: _activeType == type,
                            onSelected: (selected) {
                              setState(() => _activeType = type);
                            },
                            selectedColor: const Color(0xFFEFF4FF),
                            checkmarkColor: const Color(0xFF002045),
                            side: BorderSide(
                              color: _activeType == type
                                  ? const Color(0xFF002045)
                                  : const Color(0xFFC4C6CF),
                            ),
                            labelStyle: GoogleFonts.inter(
                              fontSize: 13,
                              fontWeight: FontWeight.w600,
                              color: _activeType == type
                                  ? const Color(0xFF002045)
                                  : const Color(0xFF43474E),
                            ),
                          ),
                        );
                      }).toList(),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),
              Text(
                'Try Sample Checks:',
                style: GoogleFonts.inter(
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                  color: const Color(0xFF74777F),
                  letterSpacing: 0.5,
                ),
              ),
              const SizedBox(height: 8),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  _buildSampleChip('071 902 4431', QueryType.phone),
                  _buildSampleChip('security-alert@apex-fintech-service.co.za', QueryType.email),
                  _buildSampleChip('082 555 0100', QueryType.phone),
                ],
              ),
              const SizedBox(height: 24),
              if (_hasSearched && _searchResult != null) ...[
                Text(
                  'Verification Result',
                  style: GoogleFonts.inter(
                    fontSize: 14,
                    fontWeight: FontWeight.w700,
                    color: const Color(0xFF002045),
                    letterSpacing: 0.5,
                  ),
                ),
                const SizedBox(height: 12),
                _buildResultCard(_searchResult!),
                const SizedBox(height: 24),
              ],
              Text(
                'Example Results',
                style: GoogleFonts.inter(
                  fontSize: 18,
                  fontWeight: FontWeight.w700,
                  color: const Color(0xFF002045),
                ),
              ),
              const SizedBox(height: 12),
              _buildExampleCard(
                icon: Icons.check_circle_rounded,
                title: 'Low Risk',
                subtitle: 'No community reports found.',
                color: const Color(0xFF006B5F),
                bgColor: const Color(0xFFEFF4FF),
              ),
              const SizedBox(height: 12),
              _buildExampleCard(
                icon: Icons.warning_amber_rounded,
                title: 'Caution',
                subtitle: '2 reports found in the last 30 days.',
                color: const Color(0xFFDD8D00),
                bgColor: const Color(0xFFFFF7ED),
              ),
              const SizedBox(height: 12),
              _buildExampleCard(
                icon: Icons.report_rounded,
                title: 'High Community Reports',
                subtitle: '50+ users reported this as suspicious.',
                color: const Color(0xFFBA1A1A),
                bgColor: const Color(0xFFFEF2F2),
              ),
              const SizedBox(height: 24),
              Center(
                child: Text(
                  'Results are based on encrypted user reports and SABRIC intelligence. Always exercise caution.',
                  textAlign: TextAlign.center,
                  style: GoogleFonts.inter(
                    fontSize: 11,
                    color: const Color(0xFF74777F),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildSampleChip(String text, QueryType type) {
    return ActionChip(
      onPressed: () {
        _queryController.text = text;
        setState(() => _activeType = type);
        _handleSearch();
      },
      label: Text(
        text,
        style: GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w500),
      ),
      backgroundColor: Colors.white,
      side: const BorderSide(color: Color(0xFFC4C6CF)),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
    );
  }

  Widget _buildResultCard(ScamCheckItem item) {
    Color bgColor;
    Color borderColor;
    Color accentColor;
    Color textColor;
    IconData icon;

    switch (item.riskLevel) {
      case RiskLevel.high:
        bgColor = const Color(0xFFFEF2F2);
        borderColor = const Color(0xFFFECACA);
        accentColor = const Color(0xFFBA1A1A);
        textColor = const Color(0xFF7F1D1D);
        icon = Icons.report_rounded;
        break;
      case RiskLevel.caution:
        bgColor = const Color(0xFFFFF7ED);
        borderColor = const Color(0xFFFED7AA);
        accentColor = const Color(0xFFDD8D00);
        textColor = const Color(0xFF7C2D12);
        icon = Icons.warning_amber_rounded;
        break;
      case RiskLevel.low:
        bgColor = const Color(0xFFEFF4FF);
        borderColor = const Color(0xFFD3E4FE);
        accentColor = const Color(0xFF006B5F);
        textColor = const Color(0xFF002045);
        icon = Icons.check_circle_rounded;
        break;
    }

    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: borderColor, width: 2),
      ),
      child: Row(
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              color: accentColor.withOpacity(0.1),
              shape: BoxShape.circle,
            ),
            child: Icon(icon, color: accentColor, size: 28),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      item.title,
                      style: GoogleFonts.inter(
                        fontSize: 16,
                        fontWeight: FontWeight.w700,
                        color: textColor,
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                      decoration: BoxDecoration(
                        color: accentColor,
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Text(
                        '${item.reportCount}+ Reports',
                        style: GoogleFonts.inter(
                          fontSize: 12,
                          fontWeight: FontWeight.w700,
                          color: Colors.white,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                Text(
                  item.description,
                  style: GoogleFonts.inter(
                    fontSize: 14,
                    color: textColor.withOpacity(0.8),
                    height: 1.4,
                  ),
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Text(
                      'Category: ',
                      style: GoogleFonts.inter(
                        fontSize: 12,
                        fontWeight: FontWeight.w600,
                        color: textColor,
                      ),
                    ),
                    Text(
                      item.category ?? 'Unknown',
                      style: GoogleFonts.inter(
                        fontSize: 12,
                        fontWeight: FontWeight.w600,
                        color: textColor,
                      ),
                    ),
                    const SizedBox(width: 16),
                    Text(
                      'Last reported: ${item.lastReported ?? 'Recently'}',
                      style: GoogleFonts.inter(
                        fontSize: 12,
                        color: textColor.withOpacity(0.7),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildExampleCard({
    required IconData icon,
    required String title,
    required String subtitle,
    required Color color,
    required Color bgColor,
  }) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: color.withOpacity(0.2)),
      ),
      child: Row(
        children: [
          Container(
            width: 40,
            height: 40,
            decoration: BoxDecoration(
              color: color.withOpacity(0.1),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(icon, color: color, size: 24),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: GoogleFonts.inter(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                    color: color,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  subtitle,
                  style: GoogleFonts.inter(
                    fontSize: 13,
                    color: color.withOpacity(0.8),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
