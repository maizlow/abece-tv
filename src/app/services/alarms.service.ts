import { Injectable } from '@angular/core';
import { isDevMode } from '@angular/core';
import { AlarmsBrowse } from '@siemens/simatic-s7-webserver-api';
import { AuthService } from './auth.service';
import { RequestConfigService } from './request-config.service';

@Injectable({ providedIn: 'root' })
export class AlarmsService {

    private readonly requestTimeoutMs = 10000;
    private readonly useFakeAlarms = true;

    constructor(
        private auth: AuthService,
        private reqConfig: RequestConfigService
    ) {}

    private async ensureAuth() {
        if (!this.auth.getToken()) {
            await this.auth.login();
        }
    }

    private withTimeout<T>(promise: Promise<T>, timeoutMs: number, message: string): Promise<T> {
        return Promise.race([
            promise,
            new Promise<T>((_, reject) => setTimeout(() => reject(new Error(message)), timeoutMs))
        ]);
    }

    async getAlarms(fallback: boolean = false) {
        if (fallback && isDevMode() || this.useFakeAlarms) {
            return this.getFakeAlarms();
        }

        try {
            await this.withTimeout(this.ensureAuth(), this.requestTimeoutMs, 'PLC auth timed out');
            const config = this.reqConfig.getConfig();
            const browse = new AlarmsBrowse(config, this.auth.getToken(), 'en');
            const result = await this.withTimeout(browse.execute(), this.requestTimeoutMs, 'PLC browse timed out');
            const alarms = result?.result?.entries;

            if (!Array.isArray(alarms)) {
                throw new Error('PLC connection failed: invalid alarms response');
            }

            return alarms;
        } catch (err) {
            if (isDevMode()) {
                console.warn('PLC connection failed in dev mode' + (err instanceof Error ? `: ${err.message}` : ''));
                throw err;
            } else {
                throw new Error('PLC connection failed: ' + (err instanceof Error ? err.message : 'Unknown error'));
            }
        }
    }

    private getFakeAlarms() {
        return [
            { id: 1001, timestamp: '2026-05-06 14:20', text: 'Motor 1 Overload', state: 'Active' },
            { id: 1002, timestamp: '2026-05-06 14:15', text: 'Temperature High Temperature High Temperature High', state: 'Acknowledged' },
            { id: 1003, timestamp: '2026-05-06 13:55', text: 'Emergency Stop', state: 'Active' }
        ];
    }
}