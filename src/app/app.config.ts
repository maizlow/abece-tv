import { ApplicationConfig, provideBrowserGlobalErrorListeners, APP_INITIALIZER } from '@angular/core';
import { NavigationError, provideRouter, withHashLocation, withNavigationErrorHandler } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

import { AuthService } from './services/auth.service';
import { ConfigService } from './services/config.service';
import { RequestConfigService } from './services/request-config.service';
import { AlarmsService } from './services/alarms.service';
import { PlcProgramService } from './services/plc-program.service';
import { PlcScreenService } from './services/plc-screen.service';

// Config loader function for APP_INITIALIZER
function initializeApp(configService: ConfigService) {
  return () => configService.load();
}


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes,
      withHashLocation(),
      withNavigationErrorHandler((error: NavigationError) => {
        console.error('Navigation Error:', {
          url: error.url,
          error: error.error
        });
        return true;
      })
    ),
    provideHttpClient(),
    // Load config before app starts
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [ConfigService],
      multi: true
    },
    //Services
    AuthService,
    ConfigService,
    RequestConfigService,
    AlarmsService,
    PlcProgramService,
    PlcScreenService
  ]
};
