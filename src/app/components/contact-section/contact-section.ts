import { Component } from '@angular/core';
import { Contact } from '../../contact/contact';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [Contact],
  templateUrl: './contact-section.html'
})
export class ContactSection {}
