import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div style="text-align: center; padding-top: 50px;">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent { }
