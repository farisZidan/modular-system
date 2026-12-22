// src/light-control/domain/light-control.entity.ts

export class LightStatus {
    constructor(
        public isOn: boolean, 
        public brightness: number) {
    }

    toggle(): void {
        this.isOn = !this.isOn;
    }
}