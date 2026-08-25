import 'package:flutter/material.dart';
import 'package:file_picker/file_picker.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../models/models.dart';

class EvidenceUploadScreen extends StatefulWidget {
  final List<EvidenceItem>? initialEvidence;
  final Function(List<EvidenceItem>) onSubmitReport;
  final VoidCallback? onSaveDraft;
  final VoidCallback onBack;

  const EvidenceUploadScreen({
    super.key,
    this.initialEvidence,
    required this.onSubmitReport,
    this.onSaveDraft,
    required this.onBack,
  });

  @override
  State<EvidenceUploadScreen> createState() => _EvidenceUploadScreenState();
}

class _EvidenceUploadScreenState extends State<EvidenceUploadScreen> {
  late List<EvidenceItem> _evidenceList;
  bool _isSubmitting = false;

  @override
  void initState() {
    super.initState();
    _evidenceList = widget.initialEvidence != null && widget.initialEvidence!.isNotEmpty
        ? List.from(widget.initialEvidence!)
        : [
            EvidenceItem(
              id: 'ev-1',
              name: 'IMG_9823.jpg',
              size: '2.4 MB',
              type: EvidenceType.image,
              progress: 100,
              url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUHUV8KLfw5RgSNrMLlcPtqXavos_wynKJjfW8CiLbmcvDexd7zokrdd_tmBN9vIn-WzA3Ob3sP2FA-vXHgnenqMPvIJVPacCnaD0V7bThrdrsGO2S91ybj4B5WHfo3iqVXQyHcpkqhoZ7ndCJWhS3TvEzr2GGbluMQVtDAhP8VII8pY7MX2KLHrcjjibJy5EnfuFyxRXuHFny_U8SN9GK1NOnW3DGK4zzRodP8KrD3ntYvvayYVfIxQ',
              status: EvidenceStatus.complete,
            ),
            EvidenceItem(
              id: 'ev-2',
              name: 'Bank_Statement.pdf',
              size: '1.1 MB',
              type: EvidenceType.pdf,
              progress: 65,
              status: EvidenceStatus.uploading,
            ),
            EvidenceItem(
              id: 'ev-3',
              name: 'Repair_Invoice.pdf',
              size: '0.5 MB',
              type: EvidenceType.receipt,
              progress: 20,
              status: EvidenceStatus.uploading,
            ),
          ];
  }

  Future<void> _handleFileUpload() async {
    final result = await FilePicker.pickFiles(
      allowMultiple: true,
      type: FileType.any,
    );
    if (result == null) return;

    final newItems = <EvidenceItem>[];
    for (var i = 0; i < result.length; i++) {
      final file = result[i];
      final ext = file.name.split('.').last.toLowerCase();
      final isImg = ['jpg', 'jpeg', 'png'].contains(ext);
      final isReceipt = file.name.toLowerCase().contains('invoice') ||
          file.name.toLowerCase().contains('receipt');
      final sizeInBytes = await file.length();
      final sizeInMB = (sizeInBytes / (1024 * 1024)).toStringAsFixed(1);

      newItems.add(EvidenceItem(
        id: 'ev-new-${DateTime.now().millisecondsSinceEpoch}-$i',
        name: file.name,
        size: '$sizeInMB MB',
        type: isImg
            ? EvidenceType.image
            : isReceipt
                ? EvidenceType.receipt
                : EvidenceType.pdf,
        progress: 100,
        url: file.path,
        status: EvidenceStatus.complete,
      ));
    }

    setState(() => _evidenceList.addAll(newItems));
  }

  void _handleSubmit() {
    setState(() => _isSubmitting = true);
    final completeList = _evidenceList.map((item) {
      return item.copyWith(progress: 100, status: EvidenceStatus.complete);
    }).toList();

    Future.delayed(const Duration(milliseconds: 800), () {
      setState(() => _isSubmitting = false);
      widget.onSubmitReport(completeList);
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF8F9FF),
      appBar: AppBar(
        backgroundColor: const Color(0xFFF8F9FF),
        elevation: 0,
        leading: IconButton(
          onPressed: widget.onBack,
          icon: const Icon(Icons.arrow_back_rounded, color: Color(0xFF002045)),
        ),
        title: Text(
          'Upload Evidence',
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
                    'Step 3 of 3',
                    style: GoogleFonts.inter(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                      color: const Color(0xFF43474E),
                    ),
                  ),
                  Text(
                    'Evidence Vault',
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
                value: 1.0,
                backgroundColor: const Color(0xFFD3E4FE),
                valueColor: const AlwaysStoppedAnimation(Color(0xFF002045)),
                borderRadius: BorderRadius.circular(8),
                minHeight: 6,
              ),
              const SizedBox(height: 24),
              Text(
                'Upload clear photos, documents, or screenshots related to the incident. Maximum file size is 10MB per item.',
                style: GoogleFonts.inter(
                  fontSize: 14,
                  color: const Color(0xFF43474E),
                  height: 1.4,
                ),
              ),
              const SizedBox(height: 20),
              GestureDetector(
                onTap: _handleFileUpload,
                child: Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(32),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(color: const Color(0xFFC4C6CF).withOpacity(0.5), style: BorderStyle.solid),
                  ),
                  child: Column(
                    children: [
                      Container(
                        width: 56,
                        height: 56,
                        decoration: BoxDecoration(
                          color: const Color(0xFFEFF4FF),
                          borderRadius: BorderRadius.circular(28),
                        ),
                        child: Icon(Icons.cloud_upload_rounded, size: 32, color: const Color(0xFF002045)),
                      ),
                      const SizedBox(height: 16),
                      Text(
                        'Tap to Add Files',
                        style: GoogleFonts.inter(
                          fontSize: 16,
                          fontWeight: FontWeight.w700,
                          color: const Color(0xFF002045),
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        'or drag and drop here',
                        style: GoogleFonts.inter(
                          fontSize: 13,
                          color: const Color(0xFF43474E),
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        'Photos, Documents, Receipts',
                        style: GoogleFonts.inter(
                          fontSize: 11,
                          fontWeight: FontWeight.w600,
                          color: const Color(0xFF74777F),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 24),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    'Uploaded Items (${_evidenceList.length})',
                    style: GoogleFonts.inter(
                      fontSize: 16,
                      fontWeight: FontWeight.w700,
                      color: const Color(0xFF002045),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              ..._evidenceList.map((item) => _buildEvidenceTile(item)),
            ],
          ),
        ),
      ),
      bottomNavigationBar: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          border: Border(top: BorderSide(color: const Color(0xFFE5EEFF))),
          boxShadow: [
            BoxShadow(
              color: const Color(0xFF002045).withOpacity(0.04),
              blurRadius: 16,
              offset: const Offset(0, -4),
            ),
          ],
        ),
        child: Row(
          children: [
            if (widget.onSaveDraft != null)
              Expanded(
              child: OutlinedButton(
                onPressed: widget.onSaveDraft,
                style: OutlinedButton.styleFrom(
                  side: const BorderSide(color: Color(0xFF006B5F)),
                  foregroundColor: const Color(0xFF006B5F),
                  padding: const EdgeInsets.symmetric(vertical: 12),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(28),
                  ),
                ),
                child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Icon(Icons.save_rounded, size: 18),
                      const SizedBox(width: 8),
                      Text(
                        'Save Draft',
                        style: GoogleFonts.inter(
                          fontSize: 13,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            if (widget.onSaveDraft != null) const SizedBox(width: 12),
            Expanded(
              flex: 2,
              child: ElevatedButton(
                onPressed: _isSubmitting ? null : _handleSubmit,
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF002045),
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 14),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(28),
                  ),
                ),
                child: _isSubmitting
                    ? Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          SizedBox(
                            width: 20,
                            height: 20,
                            child: CircularProgressIndicator(
                              strokeWidth: 2,
                              valueColor: AlwaysStoppedAnimation(Colors.white),
                            ),
                          ),
                          const SizedBox(width: 12),
                          Text(
                            'Encrypting & Submitting...',
                            style: GoogleFonts.inter(
                              fontSize: 14,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ],
                      )
                    : Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Text(
                            'Submit Report',
                            style: GoogleFonts.inter(
                              fontSize: 14,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                          const SizedBox(width: 8),
                          Icon(Icons.send_rounded, size: 20),
                        ],
                      ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildEvidenceTile(EvidenceItem item) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: const Color(0xFFE5EEFF)),
      ),
      child: Row(
        children: [
          Container(
            width: 56,
            height: 56,
            decoration: BoxDecoration(
              color: const Color(0xFFEFF4FF),
              borderRadius: BorderRadius.circular(12),
            ),
            child: item.url != null
                ? ClipRRect(
                    borderRadius: BorderRadius.circular(12),
                    child: Image.network(
                      item.url!,
                      fit: BoxFit.cover,
                      width: 56,
                      height: 56,
                      errorBuilder: (context, error, stackTrace) {
                        return Icon(Icons.insert_drive_file_rounded, color: const Color(0xFF002045), size: 28);
                      },
                    ),
                  )
                : Icon(
                    item.type == EvidenceType.receipt
                        ? Icons.receipt_rounded
                        : Icons.insert_drive_file_rounded,
                    color: const Color(0xFF002045),
                    size: 28,
                  ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Expanded(
                      child: Text(
                        item.name,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: GoogleFonts.inter(
                          fontSize: 13,
                          fontWeight: FontWeight.w600,
                          color: const Color(0xFF0B1C30),
                        ),
                      ),
                    ),
                    IconButton(
                      onPressed: () {
                        setState(() => _evidenceList.removeWhere((i) => i.id == item.id));
                      },
                      icon: Icon(Icons.close_rounded, size: 18, color: const Color(0xFF74777F)),
                      padding: EdgeInsets.zero,
                      constraints: const BoxConstraints(),
                    ),
                  ],
                ),
                const SizedBox(height: 4),
                Text(
                  '${item.size} \u2022 ${item.progress == 100 ? 'Complete' : '${item.progress}% Uploading'}',
                  style: GoogleFonts.inter(
                    fontSize: 11,
                    color: const Color(0xFF43474E),
                  ),
                ),
                const SizedBox(height: 8),
                LinearProgressIndicator(
                  value: item.progress / 100,
                  backgroundColor: const Color(0xFFD3E4FE),
                  valueColor: AlwaysStoppedAnimation(
                    item.progress == 100 ? const Color(0xFF006B5F) : const Color(0xFF002045),
                  ),
                  borderRadius: BorderRadius.circular(4),
                  minHeight: 4,
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
