import 'package:flutter/material.dart';

import '../services/api_service.dart';

class Sensor {
  final String id;
  final String name;
  double value;
  final String unit;
  String state; // OK, WARNING, DANGER
  Sensor({
    required this.id,
    required this.name,
    required this.value,
    required this.unit,
    required this.state,
  });
  factory Sensor.fromJson(Map<String, dynamic> json) {
    final id = json['id']?.toString() ?? '-';
    final rawState = json['st']?.toString() ?? 'OK';
    return Sensor(
      id: id,
      name: json['name']?.toString() ?? 'Sensor $id',
      value: (json['v'] as num?)?.toDouble() ?? 0.0,
      unit: json['u']?.toString() ?? '°C',
      state: rawState == 'WARN' ? 'DANGER' : rawState,
    );
  }
}

class SensorProvider with ChangeNotifier {
  final ApiService _apiService = ApiService();
  List<Sensor> _sensors = [
    Sensor(
      id: 'S1',
      name: 'Ambient Temp',
      value: 24.5,
      unit: '°C',
      state: 'OK',
    ),
    Sensor(id: 'S2', name: 'Core Heat', value: 30.2, unit: '°C', state: 'OK'),
  ];
  bool _isLightOn = false;
  int _brightness = 80;
  bool _isLoading = false;
  String? _errorMessage;
  List<Sensor> get sensors => _sensors;
  bool get isLightOn => _isLightOn;
  int get brightness => _brightness;
  bool get isLoading => _isLoading;
  String? get errorMessage => _errorMessage;
  // --- Metode Lokal (Modul 5) ---
  void updateTemperature(String id, double newValue) {
    final idx = _sensors.indexWhere((s) => s.id == id);
    if (idx != -1) {
      _sensors[idx].value = newValue;
      if (newValue > 40 || newValue < 15) {
        _sensors[idx].state = 'DANGER';
      } else if (newValue > 35) {
        _sensors[idx].state = 'WARNING';
      } else {
        _sensors[idx].state = 'OK';
      }
      notifyListeners();
    }
  }

  void toggleLightLocal() {
    _isLightOn = !_isLightOn;
    notifyListeners();
  }

  // --- Metode Remote API & JWT (Modul 6 & 7) ---
  Future<void> login(String username, String password) async {
    await _apiService.login(username, password);
  }

  Future<void> fetchAndSyncData() async {
    _isLoading = true;
    _errorMessage = null;
    notifyListeners();
    try {
      final sensorData = await _apiService.fetchMobileDashboard();
      final lightOn = await _apiService.fetchLightStatus();
      _sensors = sensorData.map(Sensor.fromJson).toList();
      _isLightOn = lightOn;
    } catch (e) {
      _errorMessage = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> toggleLightRemote() async {
    try {
      final res = await _apiService.toggleLight();
      _isLightOn = res['isOn'] == true;
      _brightness = (res['brightness'] as num?)?.toInt() ?? _brightness;
      notifyListeners();
    } catch (e) {
      _errorMessage = e.toString();
      notifyListeners();
    }
  }
}
