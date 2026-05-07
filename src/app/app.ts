import { Component, OnInit, OnDestroy, isDevMode } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { PlcScreenService } from './services/plc-screen.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit, OnDestroy {

  private intervalId: any;

  constructor(
    private auth: AuthService,
    private screenService: PlcScreenService,
    private router: Router
  ) {}

  async ngOnInit() {
    console.log('devMode active?', isDevMode());
    this.startGlobalScreenSync();
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  private startGlobalScreenSync() {
    this.intervalId = setInterval(async () => {
      try {
        const requested = await this.screenService.readRequestScreenNr();

        // Auto navigation based on PLC request
        switch (requested) {
          case 1:
            this.router.navigate(['/alarms']);
            break;
          case 2:
            this.router.navigate(['/dashboard']);
            break;
          case 10:
            this.router.navigate(['/error']);
            break;
          default:
            this.router.navigate(['/error']);
        }

        // Write back current screen
        await this.screenService.writeCurrentScreenNr(requested);
      } catch (e) {
        // silent fail
      }
    }, 800);
  }
}