import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../models/models.dart';

class IncidentDetailsScreen extends StatefulWidget {
  final IncidentCategory category;
  final Function(IncidentDetailsData) onContinue;
  final VoidCallback? onSaveDraft;
  final IncidentDetailsData? initialData;

  const IncidentDetailsScreen({
    super.key,
    required this.category,
    required this.onContinue,
    this.onSaveDraft,
    this.initialData,
  });

  @override
  State<IncidentDetailsScreen> createState() => _IncidentDetailsScreenState();
}

class _IncidentDetailsScreenState extends State<IncidentDetailsScreen> {
  late TextEditingController _titleController;
  late TextEditingController _descriptionController;
  late TextEditingController _dateController;
  late TextEditingController _locationController;
  late TextEditingController _amountController;
  late TextEditingController _suspectPhoneController;
  late TextEditingController _suspectEmailController;
  late TextEditingController _suspectBankController;
  late TextEditingController _suspectUrlController;

  @override
  void initState() {
    super.initState();
    final initial = widget.initialData;
    _titleController = TextEditingController(
      text: initial?.title ?? (widget.category == IncidentCategory.fraud
          ? 'Suspicious Bank Call & Unauthorized Debit'
          : '${widget.category.name} Incident'),
    );
    _descriptionController = TextEditingController(
      text: initial?.description ??
          'Received a suspicious communication demanding verification and credentials. Shortly after, unauthorized transactions were observed.',
    );
    _dateController = TextEditingController(text: initial?.date ?? '');
    _locationController = TextEditingController(text: initial?.location ?? 'Rosebank, Johannesburg, GP');
    _amountController = TextEditingController(text: initial?.amountLost?.toString() ?? '5000');
    _suspectPhoneController = TextEditingController(text: initial?.suspectInfo?.phone ?? '');
    _suspectEmailController = TextEditingController(text: initial?.suspectInfo?.email ?? '');
    _suspectBankController = TextEditingController(text: initial?.suspectInfo?.bankAccount ?? '');
    _suspectUrlController = TextEditingController(text: initial?.suspectInfo?.websiteUrl ?? '');
  }

  @override
  void dispose() {
    _titleController.dispose();
    _descriptionController.dispose();
    _dateController.dispose();
    _locationController.dispose();
    _amountController.dispose();
    _suspectPhoneController.dispose();
    _suspectEmailController.dispose();
    _suspectBankController.dispose();
    _suspectUrlController.dispose();
    super.dispose();
  }

  Future<void> _autoDetectLocation() async {
    setState(() {
      _locationController.text = 'Sandton, Johannesburg (auto-detected)';
    });
  }

  void _handleSubmit() {
    final data = IncidentDetailsData(
      title: _titleController.text,
      description: _descriptionController.text,
      date: _dateController.text,
      location: _locationController.text,
      amountLost: double.tryParse(_amountController.text),
      suspectInfo: SuspectInfo(
        phone: _suspectPhoneController.text.isNotEmpty ? _suspectPhoneController.text : null,
        email: _suspectEmailController.text.isNotEmpty ? _suspectEmailController.text : null,
        bankAccount: _suspectBankController.text.isNotEmpty ? _suspectBankController.text : null,
        websiteUrl: _suspectUrlController.text.isNotEmpty ? _suspectUrlController.text : null,
      ),
    );
    widget.onContinue(data);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF8F9FF),
      appBar: AppBar(
        backgroundColor: const Color(0xFFF8F9FF),
        elevation: 0,
        leading: IconButton(
          onPressed: () => Navigator.pop(context),
          icon: const Icon(Icons.arrow_back_rounded, color: Color(0xFF002045)),
        ),
        title: Text(
          'Incident Details',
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
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    'Step 2 of 3',
                    style: GoogleFonts.inter(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: const Color(0xFF43474E),
                    ),
                  ),
                  Text(
                    'Details (${widget.category.name})',
                    style: GoogleFonts.inter(
                      fontSize: 13,
                      fontWeight: FontWeight.w700,
                      color: const Color(0xFF002045),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              LinearProgressIndicator(
                value: 0.66,
                backgroundColor: const Color(0xFFD3E4FE),
                valueColor: const AlwaysStoppedAnimation(Color(0xFF002045)),
                borderRadius: BorderRadius.circular(8),
                minHeight: 6,
              ),
              const SizedBox(height: 24),
              Container(
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(color: const Color(0xFFE5EEFF)),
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
                    Text(
                      'Primary Details',
                      style: GoogleFonts.inter(
                        fontSize: 18,
                        fontWeight: FontWeight.w700,
                        color: const Color(0xFF002045),
                      ),
                    ),
                    const SizedBox(height: 16),
                    _buildTextField(
                      controller: _titleController,
                      label: 'Incident Title',
                      hint: 'e.g., Suspicious Bank Call',
                    ),
                    const SizedBox(height: 16),
                    _buildTextField(
                      controller: _descriptionController,
                      label: 'Description',
                      hint: 'Provide as much detail as possible...',
                      maxLines: 4,
                    ),
                    const SizedBox(height: 24),
                    Text(
                      'Time & Location',
                      style: GoogleFonts.inter(
                        fontSize: 18,
                        fontWeight: FontWeight.w700,
                        color: const Color(0xFF002045),
                      ),
                    ),
                    const SizedBox(height: 16),
                    Row(
                      children: [
                        Expanded(
                          child: _buildTextField(
                            controller: _dateController,
                            label: 'Date & Time',
                            hint: 'YYYY-MM-DD',
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: _buildTextField(
                            controller: _locationController,
                            label: 'Location',
                            hint: 'Search or auto-detect',
                            suffixIcon: IconButton(
                              onPressed: _autoDetectLocation,
                              icon: const Icon(Icons.my_location_rounded, size: 18, color: Color(0xFF002045)),
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 24),
                    Text(
                      'Financial Impact',
                      style: GoogleFonts.inter(
                        fontSize: 18,
                        fontWeight: FontWeight.w700,
                        color: const Color(0xFF002045),
                      ),
                    ),
                    const SizedBox(height: 16),
                    _buildTextField(
                      controller: _amountController,
                      label: 'Amount Lost in ZAR (Optional)',
                      hint: '0.00',
                      prefixText: 'R ',
                      keyboardType: TextInputType.number,
                    ),
                    const SizedBox(height: 24),
                    Row(
                      children: [
                        Text(
                          'Suspect Information',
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
                            color: const Color(0xFFEFF4FF),
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: Text(
                            'Optional',
                            style: GoogleFonts.inter(
                              fontSize: 11,
                              fontWeight: FontWeight.w600,
                              color: const Color(0xFF43474E),
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 8),
                    Text(
                      'Provide any details you have regarding phone, bank account, email, or URL.',
                      style: GoogleFonts.inter(
                        fontSize: 12,
                        color: const Color(0xFF43474E),
                      ),
                    ),
                    const SizedBox(height: 16),
                    Row(
                      children: [
                        Expanded(
                          child: _buildTextField(
                            controller: _suspectPhoneController,
                            label: 'Phone Number',
                            hint: 'e.g. 082 123 4567',
                            keyboardType: TextInputType.phone,
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: _buildTextField(
                            controller: _suspectEmailController,
                            label: 'Email Address',
                            hint: 'e.g. scammer@example.co.za',
                            keyboardType: TextInputType.emailAddress,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Row(
                      children: [
                        Expanded(
                          child: _buildTextField(
                            controller: _suspectBankController,
                            label: 'Bank Account / Branch',
                            hint: 'Account Number',
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: _buildTextField(
                            controller: _suspectUrlController,
                            label: 'Website URL',
                            hint: 'https://',
                            keyboardType: TextInputType.url,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 24),
                    Row(
                      children: [
                        if (widget.onSaveDraft != null)
                          Expanded(
                            child: OutlinedButton(
                              onPressed: widget.onSaveDraft,
                              style: OutlinedButton.styleFrom(
                                side: const BorderSide(color: Color(0xFF006B5F)),
                                foregroundColor: const Color(0xFF006B5F),
                                padding: const EdgeInsets.symmetric(vertical: 14),
                                shape: RoundedRectangleBorder(
                                  borderRadius: BorderRadius.circular(28),
                                ),
                              ),
                              child: Text(
                                'Save Draft',
                                style: GoogleFonts.inter(
                                  fontSize: 14,
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                            ),
                          ),
                        const SizedBox(width: 12),
                        Expanded(
                          flex: 2,
                          child: ElevatedButton(
                            onPressed: _handleSubmit,
                            style: ElevatedButton.styleFrom(
                              backgroundColor: const Color(0xFF002045),
                              foregroundColor: Colors.white,
                              padding: const EdgeInsets.symmetric(vertical: 14),
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(28),
                              ),
                            ),
                            child: Row(
                              mainAxisAlignment: MainAxisAlignment.center,
                              children: [
                                Text(
                                  'Continue to Evidence',
                                  style: GoogleFonts.inter(
                                    fontSize: 14,
                                    fontWeight: FontWeight.w600,
                                  ),
                                ),
                                const SizedBox(width: 8),
                                const Icon(Icons.arrow_forward_rounded, size: 20),
                              ],
                            ),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildTextField({
    required TextEditingController controller,
    required String label,
    required String hint,
    String? prefixText,
    int maxLines = 1,
    TextInputType? keyboardType,
    Widget? suffixIcon,
  }) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          label,
          style: GoogleFonts.inter(
            fontSize: 13,
            fontWeight: FontWeight.w600,
            color: const Color(0xFF0B1C30),
          ),
        ),
        const SizedBox(height: 8),
        TextField(
          controller: controller,
          maxLines: maxLines,
          keyboardType: keyboardType,
          decoration: InputDecoration(
            hintText: hint,
            hintStyle: GoogleFonts.inter(
              fontSize: 14,
              color: const Color(0xFFC4C6CF),
            ),
            prefixText: prefixText,
            prefixStyle: GoogleFonts.inter(
              fontSize: 14,
              fontWeight: FontWeight.w700,
              color: const Color(0xFF0B1C30),
            ),
            suffixIcon: suffixIcon,
            filled: true,
            fillColor: Colors.white,
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: const BorderSide(color: Color(0xFFC4C6CF)),
            ),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: const BorderSide(color: Color(0xFFC4C6CF)),
            ),
            focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: const BorderSide(color: Color(0xFF002045)),
            ),
            contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
          ),
          style: GoogleFonts.inter(fontSize: 14),
        ),
      ],
    );
  }
}

class IncidentDetailsData {
  final String title;
  final String description;
  final String date;
  final String location;
  final double? amountLost;
  final SuspectInfo suspectInfo;

  const IncidentDetailsData({
    required this.title,
    required this.description,
    required this.date,
    required this.location,
    this.amountLost,
    required this.suspectInfo,
  });
}
