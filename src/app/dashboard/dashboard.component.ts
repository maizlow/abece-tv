import { Component, OnInit, signal } from '@angular/core';
import { ScreenNr } from '../models/screens';
import { CurrentScreenService } from '../services/current-screen.service';

interface OEEMetric {
  label: string;
  value: number;
  color: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  oee = signal<OEEMetric>({ label: 'Overall OEE', value: 0, color: '' });
  availability = signal<OEEMetric>({ label: 'Availability', value: 0, color: '' });
  performance = signal<OEEMetric>({ label: 'Performance', value: 0, color: '' });
  quality = signal<OEEMetric>({ label: 'Quality', value: 0, color: '' });
  
  currentProduction = signal<number>(0);
  targetProduction = signal<number>(0);
  tpm = signal<number>(0);

  constructor(private currentScreenService: CurrentScreenService) {}

  async ngOnInit() {
    this.currentScreenService.setScreen(ScreenNr.Dashboard);
    this.generateFakeOEE();
  }

  private generateFakeOEE() {
    const availability = Math.floor(Math.random() * 15) + 85; // 85-100%
    const performance = Math.floor(Math.random() * 15) + 80; // 80-95%
    const quality = Math.floor(Math.random() * 10) + 90; // 90-100%
    const oee = Math.round((availability * performance * quality) / 10000);

    this.availability.set({ label: 'Availability', value: availability, color: this.getColor(availability) });
    this.performance.set({ label: 'Performance', value: performance, color: this.getColor(performance) });
    this.quality.set({ label: 'Quality', value: quality, color: this.getColor(quality) });
    this.oee.set({ label: 'Overall OEE', value: oee, color: this.getColor(oee) });
  }

  private getColor(value: number): string {
    if (value >= 85) return '#00ff88'; // green
    if (value >= 70) return '#00ddff'; // cyan
    if (value >= 50) return '#ffdd00'; // yellow
    return '#ff4444'; // red
  }
}