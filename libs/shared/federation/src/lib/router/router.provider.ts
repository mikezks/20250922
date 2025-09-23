import { LocationStrategy } from '@angular/common';
import { EnvironmentProviders, inject, makeEnvironmentProviders, provideEnvironmentInitializer } from '@angular/core';
import { Router } from '@angular/router';
import { NoopLocationStrategy } from './noop-location-strategy';


export function provideRouterDisconnect(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: LocationStrategy,
      useFactory: () => inject(NoopLocationStrategy)
    },
    provideEnvironmentInitializer(
      () => inject(Router).initialNavigation()
    )
  ]);
}


