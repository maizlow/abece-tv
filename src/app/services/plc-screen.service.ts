import { Injectable, isDevMode } from '@angular/core';
import { PlcProgramRead, PlcProgramWrite } from '@siemens/simatic-s7-webserver-api';
import { AuthService } from './auth.service';
import { RequestConfigService } from './request-config.service';
import { ScreenNr } from '../models/screens';

@Injectable({ providedIn: 'root' })
export class PlcScreenService {
    private updateIntervalMs = 800;

  constructor(
    private auth: AuthService,
    private reqConfig: RequestConfigService
  ) {}

  ngOnInit() {
    if (isDevMode()) {
      this.updateIntervalMs = 5000; // slower updates in dev mode for easier debugging
    }else {
      this.updateIntervalMs = 800; // faster updates in production for better responsiveness
    }
  }

  private async ensureAuth() {
    if (!this.auth.getToken()) await this.auth.login();
  }

  async readRequestScreenNr(): Promise<ScreenNr> {
    await this.ensureAuth();
    const config = this.reqConfig.getConfig();

    const read = new PlcProgramRead(config, this.auth.getToken(), 'RequestScreenNr');
    const result = await read.execute();
    return result?.result?.value ?? ScreenNr.Alarms;
  }

  async writeCurrentScreenNr(screen: ScreenNr) {
    await this.ensureAuth();
    const config = this.reqConfig.getConfig();

    const write = new PlcProgramWrite(config, this.auth.getToken(), 'CurrentScreenNr', screen);
    await write.execute();
  }
}