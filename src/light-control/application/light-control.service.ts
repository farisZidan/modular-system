import { Injectable } from '@nestjs/common';
import { LightStatus } from '../domain/light-control.entity';

@Injectable()
export class LightControlService {
  private readonly lightStatus = new LightStatus(true, 75);

  getMobileStatus() {
    return { status: this.lightStatus.isOn ? 'ON' : 'OFF' };
  }

  getWebStatus() {
    return {
      status: this.lightStatus.isOn ? 'ON' : 'OFF',
      brightness: this.lightStatus.brightness,
    };
  }

  toggleLight() {
    this.lightStatus.toggle();
    return this.getMobileStatus();
  }
}
