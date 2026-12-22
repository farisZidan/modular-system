// src/sensor/infrastructure/sensor.controller.ts
import { Controller, Get, UseGuards } from '@nestjs/common'; // Tambahkan
UseGuards;
import { AuthGuard } from '@nestjs/passport'; // Tambahkan AuthGuard
import { SensorService } from '../../application/sensor.service';


@Controller('sensor')
@UseGuards(AuthGuard('jwt')) // Menerapkan keamanan untuk seluruh endpoint di kelas ini
export class SensorController {
  constructor(private readonly sensorService: SensorService) {}
  // Endpoint khusus untuk Mobile (Kini Terproteksi)
  @Get('mobile/dashboard')
  getMobileView() {
    return this.sensorService.getSummaryForMobile();
  }
  // Endpoint khusus untuk Web (Kini Terproteksi)
  @Get('web/analytics')
  getWebView() {
    return this.sensorService.getFullDetailsForWeb();
  }
}
