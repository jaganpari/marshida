
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html'
})
export class Hero {
  installPromptAvailable = false;
  private deferredPrompt: any;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    // Register PWA events only in the browser
    if (isPlatformBrowser(this.platformId)) {
      window.addEventListener('beforeinstallprompt', (event: Event) => {
        event.preventDefault();
        this.deferredPrompt = event as any;
        this.installPromptAvailable = true;
      });

      window.addEventListener('appinstalled', () => {
        this.installPromptAvailable = false;
        this.deferredPrompt = null;
      });
    }
  }

  async installApp(): Promise<void> {
    // Prevent browser-specific operations during SSR
    if (!isPlatformBrowser(this.platformId)) return;

    if (!this.deferredPrompt) return;

    this.deferredPrompt.prompt();

    await this.deferredPrompt.userChoice;

    this.deferredPrompt = null;
    this.installPromptAvailable = false;
  }
}
