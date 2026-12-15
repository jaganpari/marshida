import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Services } from './components/services/services';
import { Portfolio } from './components/portfolio/portfolio';
import { Cta } from './components/cta/cta';
import { ContactSection } from './components/contact-section/contact-section';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Header,
    Hero,
    About,
    Services,
    Portfolio,
    Cta,
    ContactSection,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App { }
