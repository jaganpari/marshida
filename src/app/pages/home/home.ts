
import { Component } from '@angular/core';

import { Hero } from '../../components/hero/hero';
import { About } from '../../components/about/about';
import { Services } from '../../components/services/services';
import { Portfolio } from '../../components/portfolio/portfolio';
import { Cta } from '../../components/cta/cta';
import { ContactSection } from '../../components/contact-section/contact-section';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Hero,
    About,
    Services,
    Portfolio,
    Cta,
    ContactSection
  ],
  templateUrl: './home.html'
})
export class Home { }
