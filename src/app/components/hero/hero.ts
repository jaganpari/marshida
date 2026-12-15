import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html'
})
export class Hero {
  installPromptAvailable = false;
  private deferredPrompt: any;

  constructor() {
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

  async installApp(): Promise<void> {
    if (!this.deferredPrompt) return;
    this.deferredPrompt.prompt();
    await this.deferredPrompt.userChoice;
    this.deferredPrompt = null;
    this.installPromptAvailable = false;
  }
}
