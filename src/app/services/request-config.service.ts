import { Injectable } from '@angular/core';
import { RequestConfig } from '@siemens/simatic-s7-webserver-api';
import { ConfigService } from './config.service';

@Injectable({ providedIn: 'root' })
export class RequestConfigService {

  private config = new RequestConfig();

  constructor(private appConfig: ConfigService) {
    this.initConfig();
  }

  private initConfig() {
    this.config.protocol = 'https';
    this.config.verifyTls = false;
  }

  getConfig(): RequestConfig {
    this.config.address = this.appConfig.get('plcIp') || '192.168.0.1';
    return this.config;
  }
}