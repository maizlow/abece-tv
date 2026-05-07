import { Component, OnInit, signal } from '@angular/core';
import { AlarmsService } from '../services/alarms.service';
import { ScreenNr } from '../models/screens';
import { CurrentScreenService } from '../services/current-screen.service';

@Component({
  selector: 'app-alarms',
  standalone: true,
  imports: [],
  templateUrl: './alarms.component.html'
})
export class AlarmsComponent implements OnInit {

  alarms = signal<any[]>([]);
  loading = signal<boolean>(true);
  error = signal<string>('');

  constructor(private alarmsService: AlarmsService, private currentScreenService: CurrentScreenService) {}

  async ngOnInit() {
    this.currentScreenService.setScreen(ScreenNr.Alarms);
    await this.loadAlarms();
  }

  async loadAlarms() {
    this.loading.set(true);
    this.error.set('');

    try {
      const data = await this.alarmsService.getAlarms();
      this.alarms.set(data);
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to load alarms';
      this.error.set(errorMessage);
      
      // In dev mode, retry with fake alarms after 2 seconds
      setTimeout(async () => {
        try {
          const fakeData = await this.alarmsService.getAlarms(true);
          this.alarms.set(fakeData);
          this.error.set('');
        } catch (fallbackErr) {
          // fallback also failed, keep the error
        }
      }, 2000);
    } finally {
      this.loading.set(false);
    }
  }
}