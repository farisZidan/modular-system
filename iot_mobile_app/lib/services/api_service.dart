import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;

import 'auth_service.dart';

class ApiService {
  final AuthService _authService = AuthService();
  // Aturan Jembatan Jaringan: 10.0.2.2 untuk Android Emulator, localhost untuk Flutter Web
  String get baseUrl {
    if (kIsWeb) {
      return 'http://localhost:3000';
    } else {
      return 'http://10.0.2.2:3000';
    }
  }

  Future<Map<String, String>> _authHeaders() async {
    final token = await _authService.getToken();
    return {
      'Content-Type': 'application/json',
      if (token != null) 'Authorization': 'Bearer $token',
    };
  }

  // Modul 7: Login menggunakan parameter dinamis (tidak di-hardcode)
  Future<void> login(String username, String password) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/login'),
      headers: {'Content-Type': 'application/json'},
      body: json.encode({'username': username, 'password': password}),
    );
    if (response.statusCode == 201 || response.statusCode == 200) {
      final decoded = json.decode(response.body) as Map<String, dynamic>;
      final token = decoded['access_token'] as String;
      await _authService.saveToken(token);
    } else {
      throw Exception(
        'Login gagal (${response.statusCode}): kredensial tidak valid',
      );
    }
  }

  // Modul 6 & 7: Tarik data BFF Sensor Mobile (perhatikan prefix /sensor)
  Future<List<Map<String, dynamic>>> fetchMobileDashboard() async {
    final response = await http.get(
      Uri.parse('$baseUrl/sensor/mobile/dashboard'),
      headers: await _authHeaders(),
    );
    if (response.statusCode == 200) {
      final decoded = json.decode(response.body);
      if (decoded is List) return decoded.cast<Map<String, dynamic>>();
      if (decoded is Map<String, dynamic>) return [decoded];
      throw Exception('Format JSON BFF sensor tidak sesuai');
    } else if (response.statusCode == 401) {
      await _authService.logout();
      throw Exception('401 Unauthorized: sesi berakhir, silakan login ulang.');
    } else {
      throw Exception('Gagal memuat data sensor: HTTP ${response.statusCode}');
    }
  }

  // Modul 6 & 7: Tarik status lampu BFF Mobile
  Future<bool> fetchLightStatus() async {
    final response = await http.get(
      Uri.parse('$baseUrl/light-control/mobile'),
      headers: await _authHeaders(),
    );
    if (response.statusCode == 200) {
      final decoded = json.decode(response.body) as Map<String, dynamic>;
      return decoded['status'] == 'ON';
    } else if (response.statusCode == 401) {
      await _authService.logout();
      throw Exception('401 Unauthorized saat membaca status lampu.');
    } else {
      throw Exception('Gagal memuat status lampu: HTTP ${response.statusCode}');
    }
  }

  // Modul 6 & 7: Ubah status lampu di server secara sinkron
  Future<Map<String, dynamic>> toggleLight() async {
    final response = await http.post(
      Uri.parse('$baseUrl/light-control/toggle'),
      headers: await _authHeaders(),
    );
    if (response.statusCode == 200 || response.statusCode == 201) {
      return json.decode(response.body) as Map<String, dynamic>;
    } else if (response.statusCode == 401) {
      await _authService.logout();
      throw Exception('401 Unauthorized saat mengubah saklar lampu.');
    } else {
      throw Exception('Gagal toggle lampu: HTTP ${response.statusCode}');
    }
  }
}
