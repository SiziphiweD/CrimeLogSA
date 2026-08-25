import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../models/models.dart';

class CaseSummaryView extends StatefulWidget {
  final IncidentCase incidentCase;
  final VoidCallback onDone;
  final VoidCallback onClose;
  final VoidCallback? onAddEvidence;

  const CaseSummaryView({
    super.key,
    required this.incidentCase,
    required this.onDone,
    required this.onClose,
    this.onAddEvidence,
  });

  @override
  State<CaseSummaryView> createState() => _CaseSummaryViewState();
}

class _CaseSummaryViewState extends State<CaseSummaryView> {
  String? _selectedPreviewImg;
  bool _downloadSuccess = false;

  @override
  Widget build(BuildContext context) {
    final caseItem = widget.incidentCase;
    return Scaffold(
      backgroundColor: const Color(0xFFF8F9FF),
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 1,
        leading: IconButton(
          onPressed: widget.onClose,
          icon: const Icon(Icons.close_rounded, color: Color(0xFF74777F)),
        ),
        title: Text(
          'Case Summary',
          style: GoogleFonts.inter(
            fontSize: 17,
            fontWeight: FontWeight.w700,
            color: const Color(0xFF002045),
          ),
        ),
        centerTitle: true,
        actions: [
          TextButton(
            onPressed: widget.onDone,
            child: Text(
              'Done',
              style: GoogleFonts.inter(
                fontSize: 13,
                fontWeight: FontWeight.w700,
                color: const Color(0xFF1A365D),
              ),
            ),
          ),
        ],
      ),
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
                          'Case ID: #${caseItem.caseNumber}',
                          style: GoogleFonts.inter(
                            fontSize: 24,
                            fontWeight: FontWeight.w800,
                            color: const Color(0xFF002045),
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          'Reported on ${caseItem.reportedAt}',
                          style: GoogleFonts.inter(
                            fontSize: 13,
                            color: const Color(0xFF43474E),
                          ),
                        ),
                      ],
                    ),
                  ),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                    decoration: BoxDecoration(
                      color: const Color(0xFFEFF4FF),
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: const Color(0xFFD3E4FE)),
                    ),
                    child: Row(
                      children: [
                        Container(
                          width: 8,
                          height: 8,
                          decoration: const BoxDecoration(
                            color: Color(0xFFFFB95F),
                            shape: BoxShape.circle,
                          ),
                        ),
                        const SizedBox(width: 8),
                        Text(
                          caseItem.status.name,
                          style: GoogleFonts.inter(
                            fontSize: 13,
                            fontWeight: FontWeight.w700,
                            color: const Color(0xFF002045),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),
              Container(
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
                  children: [
                    _buildSectionHeader(Icons.info_outline_rounded, 'Incident Details'),
                    Padding(
                      padding: const EdgeInsets.all(20),
                      child: Column(
                        children: [
                          Row(
                            children: [
                              Expanded(
                                child: _buildDetailItem(
                                  label: 'Incident Type',
                                  value: '${caseItem.title} (${caseItem.category.name})',
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 16),
                          Row(
                            children: [
                              Expanded(
                                child: _buildDetailItem(
                                  label: 'Date & Time of Occurrence',
                                  value: caseItem.date,
                                ),
                              ),
                            ],
                          ),
                          if (caseItem.amountLost != null && caseItem.amountLost! > 0) ...[
                            const SizedBox(height: 16),
                            _buildDetailItem(
                              label: 'Financial Loss',
                              value: 'R ${caseItem.amountLost!.toStringAsFixed(2)}',
                              valueColor: const Color(0xFFBA1A1A),
                            ),
                          ],
                          const SizedBox(height: 16),
                          _buildDetailItem(
                            label: 'Location',
                            value: caseItem.location,
                          ),
                          const SizedBox(height: 16),
                          _buildDetailItem(
                            label: 'Description Provided',
                            value: caseItem.description,
                            isDescription: true,
                          ),
                          if (caseItem.suspectInfo != null) ...[
                            const SizedBox(height: 16),
                            _buildSuspectInfo(caseItem.suspectInfo!),
                          ],
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 20),
              Container(
                decoration: BoxDecoration(
                  color: const Color(0xFFF8F9FF).withOpacity(0.7),
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(color: const Color(0xFFE5EEFF)),
                ),
                child: Column(
                  children: [
                    _buildSectionHeader(Icons.attach_file_rounded, 'Attached Evidence'),
                    Padding(
                      padding: const EdgeInsets.all(20),
                      child: Column(
                        children: [
                          SingleChildScrollView(
                            scrollDirection: Axis.horizontal,
                            child: Row(
                              children: [
                                ...caseItem.evidence.map((ev) => _buildEvidenceThumbnail(ev)),
                                if (widget.onAddEvidence != null)
                                  _buildAddEvidenceButton(),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 20),
              Container(
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(color: const Color(0xFFE5EEFF)),
                ),
                child: Column(
                  children: [
                    _buildSectionHeader(Icons.history_rounded, 'Case Timeline'),
                    Padding(
                      padding: const EdgeInsets.all(20),
                      child: Column(
                        children: [
                          ...caseItem.timeline.map((event) => _buildTimelineItem(event)),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton.icon(
                  onPressed: () {
                    setState(() => _downloadSuccess = true);
                    Future.delayed(const Duration(seconds: 3), () {
                      if (mounted) setState(() => _downloadSuccess = false);
                    });
                  },
                  icon: Icon(
                    _downloadSuccess ? Icons.verified_rounded : Icons.download_rounded,
                    size: 20,
                  ),
                  label: Text(
                    _downloadSuccess ? 'Official PDF Generated!' : 'Download PDF Summary',
                    style: GoogleFonts.inter(
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: _downloadSuccess ? const Color(0xFFEFF4FF) : const Color(0xFFEFF4FF),
                    foregroundColor: _downloadSuccess ? const Color(0xFF006B5F) : const Color(0xFF002045),
                    padding: const EdgeInsets.symmetric(vertical: 14),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(28),
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
      bottomNavigationBar: _selectedPreviewImg != null
          ? GestureDetector(
              onTap: () => setState(() => _selectedPreviewImg = null),
              child: Container(
                color: Colors.black.withOpacity(0.8),
                padding: const EdgeInsets.all(16),
                child: Center(
                  child: ConstrainedBox(
                    constraints: BoxConstraints(
                      maxHeight: MediaQuery.of(context).size.height * 0.7,
                      maxWidth: MediaQuery.of(context).size.width * 0.9,
                    ),
                    child: ClipRRect(
                      borderRadius: BorderRadius.circular(16),
                      child: Image.network(
                        _selectedPreviewImg!,
                        fit: BoxFit.contain,
                        errorBuilder: (context, error, stackTrace) {
                          return Container(
                            padding: const EdgeInsets.all(32),
                            decoration: BoxDecoration(
                              color: Colors.white,
                              borderRadius: BorderRadius.circular(16),
                            ),
                            child: const Icon(Icons.broken_image_rounded, size: 48, color: Colors.white),
                          );
                        },
                      ),
                    ),
                  ),
                ),
              ),
            )
          : null,
    );
  }

  Widget _buildSectionHeader(IconData icon, String title) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
      decoration: BoxDecoration(
        border: Border(bottom: BorderSide(color: const Color(0xFFE5EEFF))),
      ),
      child: Row(
        children: [
          Icon(icon, size: 22, color: const Color(0xFF1A365D)),
          const SizedBox(width: 12),
          Text(
            title,
            style: GoogleFonts.inter(
              fontSize: 16,
              fontWeight: FontWeight.w700,
              color: const Color(0xFF002045),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildDetailItem({
    required String label,
    required String value,
    Color? valueColor,
    bool isDescription = false,
  }) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          label,
          style: GoogleFonts.inter(
            fontSize: 11,
            fontWeight: FontWeight.w700,
            color: const Color(0xFF74777F),
            letterSpacing: 0.5,
          ),
        ),
        const SizedBox(height: 6),
        isDescription
            ? Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: const Color(0xFFF8F9FF),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: const Color(0xFFD3E4FE).withOpacity(0.6)),
                ),
                child: Text(
                  value,
                  style: GoogleFonts.inter(
                    fontSize: 14,
                    color: const Color(0xFF0B1C30),
                    height: 1.5,
                  ),
                ),
              )
            : Text(
                value,
                style: GoogleFonts.inter(
                  fontSize: 14,
                  fontWeight: isDescription ? FontWeight.w400 : FontWeight.w600,
                  color: valueColor ?? const Color(0xFF0B1C30),
                ),
              ),
      ],
    );
  }

  Widget _buildSuspectInfo(SuspectInfo info) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Flagged Suspect Metadata',
          style: GoogleFonts.inter(
            fontSize: 11,
            fontWeight: FontWeight.w700,
            color: const Color(0xFF74777F),
            letterSpacing: 0.5,
          ),
        ),
        const SizedBox(height: 8),
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: const Color(0xFFEFF4FF),
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: const Color(0xFFD3E4FE)),
          ),
          child: Column(
            children: [
              if (info.phone != null && info.phone!.isNotEmpty)
                _suspectRow('Phone', info.phone!),
              if (info.email != null && info.email!.isNotEmpty)
                _suspectRow('Email', info.email!),
              if (info.bankAccount != null && info.bankAccount!.isNotEmpty)
                _suspectRow('Account', info.bankAccount!),
              if (info.websiteUrl != null && info.websiteUrl!.isNotEmpty)
                _suspectRow('URL', info.websiteUrl!, isUrl: true),
            ],
          ),
        ),
      ],
    );
  }

  Widget _suspectRow(String label, String value, {bool isUrl = false}) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            '$label: ',
            style: GoogleFonts.inter(
              fontSize: 13,
              fontWeight: FontWeight.w700,
              color: const Color(0xFF002045),
            ),
          ),
          Expanded(
            child: Text(
              value,
              style: GoogleFonts.inter(
                fontSize: 13,
                color: const Color(0xFF43474E),
              ),
              maxLines: isUrl ? 1 : null,
              overflow: isUrl ? TextOverflow.ellipsis : null,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildEvidenceThumbnail(EvidenceItem ev) {
    return GestureDetector(
      onTap: () {
        if (ev.url != null) {
          setState(() => _selectedPreviewImg = ev.url);
        }
      },
      child: Container(
        width: 128,
        height: 128,
        margin: const EdgeInsets.only(right: 12),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: const Color(0xFFC4C6CF).withOpacity(0.4)),
        ),
        child: ev.url != null
            ? ClipRRect(
                borderRadius: BorderRadius.circular(12),
                child: Image.network(
                  ev.url!,
                  fit: BoxFit.cover,
                  width: 128,
                  height: 128,
                  errorBuilder: (context, error, stackTrace) {
                    return _buildEvidencePlaceholder(ev);
                  },
                ),
              )
            : _buildEvidencePlaceholder(ev),
      ),
    );
  }

  Widget _buildEvidencePlaceholder(EvidenceItem ev) {
    return Column(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        Icon(Icons.insert_drive_file_rounded, size: 32, color: const Color(0xFF002045)),
        const SizedBox(height: 8),
        Text(
          ev.name,
          textAlign: TextAlign.center,
          maxLines: 2,
          overflow: TextOverflow.ellipsis,
          style: GoogleFonts.inter(
            fontSize: 11,
            fontWeight: FontWeight.w600,
            color: const Color(0xFF002045),
          ),
        ),
        const SizedBox(height: 4),
        Text(
          ev.size,
          style: GoogleFonts.inter(
            fontSize: 10,
            color: const Color(0xFF74777F),
          ),
        ),
      ],
    );
  }

  Widget _buildAddEvidenceButton() {
    return GestureDetector(
      onTap: widget.onAddEvidence,
      child: Container(
        width: 128,
        height: 128,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: const Color(0xFFC4C6CF), style: BorderStyle.solid),
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(Icons.add_circle_outline_rounded, size: 32, color: const Color(0xFF002045)),
            const SizedBox(height: 8),
            Text(
              'Add More',
              style: GoogleFonts.inter(
                fontSize: 13,
                fontWeight: FontWeight.w600,
                color: const Color(0xFF43474E),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildTimelineItem(TimelineEvent event) {
    final isComplete = event.status == TimelineStatus.completed;
    final isCurrent = event.status == TimelineStatus.current;

    return Padding(
      padding: const EdgeInsets.only(left: 8, bottom: 20),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 24,
            height: 24,
            decoration: BoxDecoration(
              color: isComplete
                  ? const Color(0xFF002045)
                  : isCurrent
                      ? const Color(0xFFEFF4FF)
                      : const Color(0xFFEFF4FF),
              shape: BoxShape.circle,
              border: isCurrent
                  ? Border.all(color: const Color(0xFFFFB95F), width: 2)
                  : Border.all(color: const Color(0xFFC4C6CF)),
            ),
            child: Center(
              child: isComplete
                  ? Icon(Icons.check_rounded, size: 14, color: Colors.white)
                  : isCurrent
                      ? Container(
                          width: 8,
                          height: 8,
                           decoration: const BoxDecoration(
                             color: Color(0xFFFFB95F),
                             shape: BoxShape.circle,
                           ),
                        )
                      : Icon(Icons.schedule_rounded, size: 12, color: const Color(0xFF74777F)),
            ),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  event.title,
                  style: GoogleFonts.inter(
                    fontSize: 14,
                    fontWeight: FontWeight.w700,
                    color: const Color(0xFF0B1C30),
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  event.time,
                  style: GoogleFonts.inter(
                    fontSize: 12,
                    fontWeight: isCurrent ? FontWeight.w700 : FontWeight.w500,
                    color: isCurrent ? const Color(0xFFFFB95F) : const Color(0xFF43474E),
                  ),
                ),
                if (event.description != null && event.description!.isNotEmpty) ...[
                  const SizedBox(height: 4),
                  Text(
                    event.description!,
                    style: GoogleFonts.inter(
                      fontSize: 12,
                      color: const Color(0xFF74777F),
                    ),
                  ),
                ],
              ],
            ),
          ),
        ],
      ),
    );
  }
}
