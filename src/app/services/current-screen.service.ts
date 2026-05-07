import { Injectable } from '@angular/core';
import { ScreenNr } from '../models/screens';

@Injectable({ providedIn: 'root' })
export class CurrentScreenService {
  private current = ScreenNr.Alarms;

  setScreen(screen: ScreenNr) {
    this.current = screen;
  }

  getScreen(): ScreenNr {
    return this.current;
  }
}