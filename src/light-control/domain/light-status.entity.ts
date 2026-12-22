// src/light-control/domain/light-control.entity.ts

export class LightStatus {
  constructor(
    public isOn: boolean = false,
    public brightness: number = 80,
  ) {}
  toggle(): void {
    this.isOn = !this.isOn;
  }
  setBrightness(level: number): void {
    if (level < 0) {
      this.brightness = 0;
    } else if (level > 100) {
      this.brightness = 100;
    } else {
      this.brightness = level;
    }
  }
  getStatusLabel(): 'ON' | 'OFF' {
    return this.isOn ? 'ON' : 'OFF';
  }
}