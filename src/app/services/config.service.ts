import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ConfigService {
  private config: any;

  constructor(private http: HttpClient) {}

  async load() {
    this.config = await firstValueFrom(this.http.get('./assets/config.json'));
    console.log('Config loaded:', this.config);
  }

  get(key: string) { 
    return this.config?.[key]; 
  }
}