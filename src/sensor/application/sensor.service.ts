// src/sensor/sensor.service.ts
import { Injectable } from '@nestjs/common';
import { SensorData } from '../domain/sensor.entity';

@Injectable()
export class SensorService {
  private mockData: SensorData[] = [
    new SensorData('S1', 24.5, '°C', 'Ambient Temp', 88, new Date()),
    new SensorData('S2', 31.2, '°C', 'Living Room Node', 76, new Date()),
    new SensorData('S3', 42.8, '°C', 'Core Heat', 18, new Date()),
  ];
  // BFF Mobile: Ringkas untuk hemat paket data
  getSummaryForMobile() {
    return this.mockData.map((sensor) => ({
      id: sensor.id,
      v: sensor.value,
      u: sensor.unit,
      st: sensor.isNormal() ? 'OK' : 'WARN',
      batt: sensor.isBatteryCritical() ? 'LOW' : 'GOOD',
    }));
  }
  // BFF Web: Analitik lengkap
  getFullDetailsForWeb() {
    return this.mockData.map((sensor) => ({
      id: sensor.id,
      deviceName: sensor.deviceName,
      reading: {
        current: sensor.value,
        unit: sensor.unit,
        isOptimal: sensor.isNormal(),
      },
      status: {
        battery: `${sensor.batteryLevel}%`,
        lastSeen: sensor.timestamp.toISOString(),
      },
    }));
  }
}
