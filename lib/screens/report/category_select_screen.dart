import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../models/models.dart';

class CategorySelectScreen extends StatelessWidget {
  final IncidentCategory? selectedCategory;
  final Function(IncidentCategory) onSelectCategory;
  final VoidCallback onBack;

  const CategorySelectScreen({
    super.key,
    this.selectedCategory,
    required this.onSelectCategory,
    required this.onBack,
  });

  static const List<_CategoryData> _categories = [
    _CategoryData(
      category: IncidentCategory.fraud,
      title: 'Fraud',
      description: 'General deceptive practices for financial or personal gain.',
      icon: Icons.warning_amber_rounded,
    ),
    _CategoryData(
      category: IncidentCategory.onlineScam,
      title: 'Online Scam',
      description: 'Phishing, romance scams, or fraudulent e-commerce activity.',
      icon: Icons.laptop_mac_rounded,
    ),
    _CategoryData(
      category: IncidentCategory.bankingFraud,
      title: 'Banking Fraud',
      description: 'Unauthorized transactions, ATM fraud, or compromised accounts.',
      icon: Icons.account_balance_rounded,
    ),
    _CategoryData(
      category: IncidentCategory.cybercrime,
      title: 'Cybercrime',
      description: 'Hacking, malware, ransomware, or network breaches.',
      icon: Icons.security_rounded,
    ),
    _CategoryData(
      category: IncidentCategory.identityTheft,
      title: 'Identity Theft',
      description: 'Stolen personal information used for fraudulent purposes.',
      icon: Icons.credit_card_rounded,
    ),
    _CategoryData(
      category: IncidentCategory.theft,
      title: 'Theft',
      description: 'Physical stealing of property, vehicles, or personal items.',
      icon: Icons.shopping_bag_outlined,
    ),
    _CategoryData(
      category: IncidentCategory.other,
      title: 'Other',
      description: 'Any incident that does not fit into the categories above.',
      icon: Icons.more_horiz_rounded,
      isFullWidth: true,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF8F9FF),
      appBar: AppBar(
        backgroundColor: const Color(0xFFF8F9FF),
        elevation: 0,
        leading: IconButton(
          onPressed: onBack,
          icon: const Icon(Icons.arrow_back_rounded, color: Color(0xFF002045)),
        ),
        title: Text(
          'Report Incident',
          style: GoogleFonts.inter(
            fontSize: 18,
            fontWeight: FontWeight.w700,
            color: const Color(0xFF002045),
          ),
        ),
        centerTitle: true,
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'What would you like to report?',
                style: GoogleFonts.inter(
                  fontSize: 24,
                  fontWeight: FontWeight.w800,
                  color: const Color(0xFF002045),
                ),
              ),
              const SizedBox(height: 8),
              Text(
                'Select the category that best describes the incident to ensure it is routed correctly.',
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
                  childAspectRatio: 1.1,
                  crossAxisSpacing: 12,
                  mainAxisSpacing: 12,
                ),
                itemCount: _categories.length,
                itemBuilder: (context, index) {
                  final cat = _categories[index];
                  final isSelected = selectedCategory == cat.category;
                  return GestureDetector(
                    onTap: () => onSelectCategory(cat.category),
                    child: AnimatedContainer(
                      duration: const Duration(milliseconds: 200),
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(20),
                        border: Border.all(
                          color: isSelected ? const Color(0xFF002045) : const Color(0xFFC4C6CF).withOpacity(0.3),
                        ),
                        boxShadow: isSelected
                            ? [
                                BoxShadow(
                                  color: const Color(0xFF002045).withOpacity(0.1),
                                  blurRadius: 12,
                                  offset: const Offset(0, 4),
                                ),
                              ]
                            : null,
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
                            child: Icon(cat.icon, color: const Color(0xFF002045), size: 24),
                          ),
                          const SizedBox(height: 12),
                          Text(
                            cat.title,
                            style: GoogleFonts.inter(
                              fontSize: 15,
                              fontWeight: FontWeight.w700,
                              color: const Color(0xFF002045),
                            ),
                          ),
                          const SizedBox(height: 4),
                          Expanded(
                            child: Text(
                              cat.description,
                              maxLines: 3,
                              overflow: TextOverflow.ellipsis,
                              style: GoogleFonts.inter(
                                fontSize: 12,
                                color: const Color(0xFF43474E),
                                height: 1.4,
                              ),
                            ),
                          ),
                        ],
                      ),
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
}

class _CategoryData {
  final IncidentCategory category;
  final String title;
  final String description;
  final IconData icon;
  final bool isFullWidth;

  const _CategoryData({
    required this.category,
    required this.title,
    required this.description,
    required this.icon,
    this.isFullWidth = false,
  });
}
