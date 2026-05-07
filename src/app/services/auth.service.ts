import { Injectable } from '@angular/core';
import { RequestConfig, ApiLogin } from '@siemens/simatic-s7-webserver-api';
import { ConfigService } from './config.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private token = '';
    private adress = '';
    private username = '';
    private password = '';
    private maxRetries = 3;
    private retryDelay = 2000;

    constructor(private configService: ConfigService) {
        this.token = localStorage.getItem('plc_token') || '';
        this.adress = this.configService.get('plcIp') || '';
        this.username = this.configService.get('username') || '';
        this.password = this.configService.get('password') || '';
        this.maxRetries = this.configService.get('max_auth_retries') || 3;
        this.retryDelay = this.configService.get('auth_retry_delay') || 2000;
    }


    async login(): Promise<string> {
      
      if (this.adress === '' || this.username === '' || this.password === '') {
        throw new Error('Missing PLC connection details in config.json');
      }

      for (let i = 1; i <= this.maxRetries; i++) {
        try {
          const config = new RequestConfig();
          config.address = this.adress;
          config.protocol = 'https';
          config.verifyTls = false;

          const login = await new ApiLogin(config, this.username, this.password, false).execute();
          this.token = login?.result || '';

          if (this.token) {
            localStorage.setItem('plc_token', this.token);
            return this.token;
          }
        } catch (err) {
          if (i === this.maxRetries) throw new Error(`Login failed after ${this.maxRetries} attempts`);
          await new Promise(r => setTimeout(r, this.retryDelay));
        }
      }
      throw new Error('Login failed');
    }

  getToken(): string {
    return this.token;
  }
}