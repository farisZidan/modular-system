// lib/services/api_service.dart
import 'dart:convert';

import 'package:flutter/foundation.dart'; // Untuk kCheckGui
import 'package:http/http.dart' as http;

import 'auth_service.dart';

class ApiService {
  final AuthService _authService = AuthService();
  // Penentuan URL secara dinamis agar berjalan di Emulator maupun Web
  String get baseUrl {
    if (kIsWeb) {
      return "http://localhost:3000"; // Host untuk browser web
    } else {
      // 10.0.2.2 adalah jembatan emulator Android ke localhost PC host
      return "http://10.0.2.2:3000";
    }
  }

  // Fungsi Login dipindahkan ke AuthService atau tetap di sini sebagai aksi POST
  Future<void> login(String username, String password) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/login'),
      headers: {'Content-Type': 'application/json'},
      body: json.encode({'username': 'admin', 'password': 'password123'}),
    );
    if (response.statusCode == 201 || response.statusCode == 200) {
      final decoded = json.decode(response.body);
      String token = decoded['access_token'];
      // Simpan ke Secure Storage sesuai standar Modul 7
      await _authService.saveToken(token);
    } else {
      throw Exception('Username atau Password salah');
    }
  }

  // Perbaikan Fetch Data dengan Header Authorization
  Future<List<Map<String, dynamic>>> fetchMobileDashboard() async {
    // 1. Ambil token dari Secure Storage
    String? token = await _authService.getToken();
    // 2. Kirim request dengan Header Bearer Token
    final response = await http.get(
      Uri.parse('$baseUrl/sensor/mobile/dashboard'),
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $token',
      },
    );
    if (response.statusCode == 200) {
      final decoded = json.decode(response.body);
      if (decoded is List) {
        return decoded.cast<Map<String, dynamic>>();
      }
      if (decoded is Map<String, dynamic>) {
        return [decoded];
      }
      throw Exception('Format data BFF tidak sesuai');
    } else if (response.statusCode == 401) {
      // Jika 401 (Unauthorized), paksa logout dan hapus token
      await _authService.logout();
      throw Exception('Sesi berakhir. Silakan login kembali.');
    } else {
      throw Exception(
        'Gagal memuat data dari BFF NestJS: ${response.statusCode}',
      );
    }
  }
}
