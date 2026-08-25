import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class PartialUserProfile {
  final String name;
  final String email;
  final String phone;
  final String idNumber;

  const PartialUserProfile({
    required this.name,
    required this.email,
    required this.phone,
    required this.idNumber,
  });
}
