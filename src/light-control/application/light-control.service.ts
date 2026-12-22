import { Injectable } from '@nestjs/common';
import { LightStatus } from '../domain/light-status.entity';

@Injectable()
export class LightControlService {
  // State lampu in-memory (disinkronkan antar klien Web & Mobile)
  private lightState = new LightStatus(false, 80);
  // BFF Mobile: payload minimal untuk efisiensi bandwidth
  getMobileStatus() {
    return {
      status: this.lightState.getStatusLabel(),
    };
  }
  // BFF Web: detail lengkap termasuk intensitas cahaya
  getWebStatus() {
    return {
      isOn: this.lightState.isOn,
      brightness: this.lightState.brightness,
      status: this.lightState.getStatusLabel(),
    };
  }
  // Mutasi state saklar lampu (dipanggil oleh Web & Mobile pada Modul 6-7)
  toggleLight() {
    this.lightState.toggle();
    return this.getWebStatus();
  }
}
