import { LightControlService } from './light-control.service';

describe('LightControlService', () => {
  let service: LightControlService;

  beforeEach(() => {
    service = new LightControlService();
  });

  it('returns the current light state in mobile and web views', () => {
    expect(service.getMobileStatus()).toEqual({ status: 'ON' });
    expect(service.getWebStatus()).toEqual({ status: 'ON', brightness: 75 });
  });

  it('toggles the light and keeps both views in sync', () => {
    expect(service.toggleLight()).toEqual({ status: 'OFF' });
    expect(service.getMobileStatus()).toEqual({ status: 'OFF' });
    expect(service.getWebStatus()).toEqual({ status: 'OFF', brightness: 75 });

    expect(service.toggleLight()).toEqual({ status: 'ON' });
  });
});
