import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { RouterOutlet, provideRouter } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
class App {}

bootstrapApplication(App, {
  providers: [provideRouter([
    {
      path: '',
      pathMatch: 'full',
      loadComponent: () => import('./app/free/free.component').then(({ FreeComponent }) => FreeComponent),
    },
  ])],
}).catch(console.error);
