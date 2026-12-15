
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html'
})
export class Header {
  menuOpen = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  navigateTo(sectionId: string): void {
    this.menuOpen = false;

    // Run scrolling only in the browser
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 50);
    }
  }
}
