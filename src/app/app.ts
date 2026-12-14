
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Contact } from './contact/contact';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faWhatsapp,
  faFacebook,
  faYoutube,
  faLinkedin
} from '@fortawesome/free-brands-svg-icons';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, Contact, FontAwesomeModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  menuOpen = false;

  installPromptAvailable = false;

  private deferredPrompt: any;

  faWhatsapp = faWhatsapp;
  faFacebook = faFacebook;
  faYoutube = faYoutube;
  faLinkedin = faLinkedin;

  constructor() {
    window.addEventListener('beforeinstallprompt', (event: Event) => {
      event.preventDefault();

      this.deferredPrompt = event;
      this.installPromptAvailable = true;
    });

    window.addEventListener('appinstalled', () => {
      this.installPromptAvailable = false;
      this.deferredPrompt = null;
    });
  }

  async installApp() {
    if (!this.deferredPrompt) {
      return;
    }

    this.deferredPrompt.prompt();

    await this.deferredPrompt.userChoice;

    this.deferredPrompt = null;
    this.installPromptAvailable = false;
  }

  services = [
    {
      icon: '🧾',
      title: 'VAT REGISTRATION',
      description: 'Registration for Value Added Tax (VAT) with the UAE Federal Tax Authority (FTA), helping businesses meet their tax registration requirements and comply with applicable VAT regulations.'
    },
    {
      icon: '🏛️',
      title: 'COOPERATIVE TAX REGISTRATION',
      description: 'Assistance with UAE Corporate Tax registration through the Federal Tax Authority (FTA), helping businesses complete registration requirements and meet applicable tax obligations.'
    },
    {
      icon: '📂',
      title: 'Filing Invoice',
      description: ' Professional invoice preparation, filing and record-keeping to help businesses maintain organized financial records and support VAT compliance.'
    },
    {
      icon: '📄',
      title: 'Letterhead Designing & Printing',
      description: 'Professional letterhead designing and printing with customized company logos, business details and corporate branding to create a professional business identity.'
    },
    {
      icon: '💼',
      title: 'Visiting Card Designing & Printing',
      description: 'Creative business card designing and printing with personalized layouts, company logos and contact information to help businesses build a professional identity.'
    },
    {
      icon: '📄',
      title: 'CV Making',
      description: 'Professional CV writing and formatting services to help job seekers create attractive, well-structured and professional resumes that highlight their skills, qualifications and work experience.'
    },
    {
      icon: '🔖',
      title: 'Stamp Making',
      description: 'Customized stamp designing and making services for businesses and individuals, including company stamps, official stamps and personalized stamps with professional finishing.'
    },
    {
      icon: '💻',
      title: 'Web Design & Development',
      description: 'Professional website design and development services to help businesses establish a strong online presence with modern, responsive, user-friendly and mobile-friendly websites tailored to their business needs.'
    },
    {
      icon: '⚙️',
      title: 'Software Development',
      description: 'Custom software development services to help businesses streamline operations, automate daily tasks and improve productivity through reliable, scalable and user-friendly software solutions tailored to their business requirements.'
    },
    {
      icon: '🔍',
      title: 'SEO Optimization',
      description: 'Professional SEO optimization services to improve website visibility, increase search engine rankings, attract organic traffic and help businesses reach their target audience through effective search engine optimization strategies.'
    },
    {
      icon: '📱',
      title: 'Mobile App Development',
      description: 'Professional mobile app development services to help businesses build innovative, user-friendly and high-performance Android and iOS applications tailored to their business needs, enhancing customer engagement and digital growth.'
    },
    {
      icon: '📢',
      title: 'Digital Marketing',
      description: 'Comprehensive digital marketing services to help businesses increase brand awareness, reach their target audience, generate quality leads and grow online through social media marketing, content marketing, email campaigns and online advertising.'
    },
    {
      icon: '📱',
      title: 'Social Media Marketing',
      description: 'Professional social media marketing services to help businesses build brand awareness, engage with customers, grow followers and increase online visibility through creative content, targeted campaigns and effective social media strategies.'
    },
    {
      icon: '🎯',
      title: 'Google Ads Management',
      description: 'Effective Google Ads management services to help businesses reach potential customers, generate quality leads, increase website traffic and maximize return on advertising investment through targeted search, display and online advertising campaigns.'
    },

    {
      icon: '💼',
      title: 'Business Setup',
      description: 'Everyday document and administrative support for businesses.'
    },
    {
      icon: '🤝',
      title: 'Local Sponsorship Services',
      description: 'Assistance with local sponsorship arrangements and related business documentation to help companies and individuals understand sponsorship requirements and complete the necessary procedures in accordance with applicable UAE regulations.'
    },
    {
      icon: '📜',
      title: 'Trade Licence New & Renewal',
      description: 'Professional assistance with new trade licence applications and licence renewal services, helping businesses prepare the required documents, complete application procedures and maintain valid business licences in accordance with applicable UAE regulations.'
    },
    {
      icon: '🏢',
      title: 'Tasheel Services',
      description: 'Comprehensive Tasheel services to assist individuals and businesses with labour-related transactions, work permit applications, employment contract processing, labour card services and other Ministry of Human Resources and Emiratisation (MOHRE) procedures in the UAE.'
    },
    {
      icon: '🛂',
      title: 'Amer Services',
      description: 'Professional assistance with UAE immigration and residency services, including visa applications, visa renewals, entry permits, Emirates ID-related procedures, family visa processing and other GDRFA transactions to help individuals and businesses complete their immigration requirements.'
    },
    {
      icon: '🏥',
      title: 'Medical Typing Services',
      description: 'Professional medical typing and documentation services to assist individuals with medical applications, health insurance documentation, medical fitness applications, appointment forms and other healthcare-related paperwork in the UAE.'
    },
    {
      icon: '🪪',
      title: 'Emirates ID Typing Services',
      description: 'Professional Emirates ID typing and application assistance, including new applications, renewals, replacement requests, document preparation and related identity card procedures in the UAE.'
    },
    {
      icon: '🏥',
      title: 'Health Insurance Services',
      description: 'Assistance with health insurance applications, policy renewals and documentation to help individuals and businesses find suitable medical insurance coverage and meet applicable UAE health insurance requirements.'
    },
    {
      icon: '🏙️',
      title: 'Dubai Municipality Services',
      description: 'Assistance with Dubai Municipality applications, permits, approvals, document submissions and related municipal transactions to help individuals and businesses complete their required procedures in accordance with applicable UAE regulations.'
    },
    {
      icon: '🚗',
      title: 'RTA Services',
      description: 'Assistance with Roads and Transport Authority (RTA) services, including vehicle registration and renewal, driving licence applications and renewals, traffic fine inquiries, vehicle-related transactions and other RTA services in Dubai.'
    },
    {
      icon: '👮',
      title: 'Dubai Police E-Services',
      description: 'Assistance with Dubai Police online services, including police clearance certificate applications, traffic fine inquiries, accident report requests, certificate services and other available digital police transactions in Dubai.'
    },
    {
      icon: '📜',
      title: 'Certificate Attestation Services',
      description: 'Professional assistance with certificate attestation services, including educational, personal and commercial document attestation, helping individuals and businesses complete the required verification and authentication procedures for use in the UAE and abroad.'
    },
    {
      icon: '✍️',
      title: 'Arabic & English Letter Typing',
      description: 'Professional Arabic and English letter typing services, including business letters, official correspondence, application letters, request letters and general documentation, with accurate formatting and professional presentation.'
    },
    {
      icon: '📑',
      title: 'Photocopy Services',
      description: 'Reliable photocopying services for personal, business and official documents, offering high-quality black-and-white and color copying, document duplication and convenient printing solutions with clear and professional results.'
    },
    {
      icon: '🗂️',
      title: 'Document Lamination Services',
      description: 'Professional document lamination services to protect certificates, ID cards, photographs, important documents and business materials from dust, moisture and everyday damage, ensuring a clean and durable finish.'
    },
    {
      icon: '📚',
      title: 'Book Binding Services',
      description: 'Professional book binding services for reports, presentations, projects, manuals and important documents, offering neat, durable and high-quality binding solutions for students, individuals and businesses.'
    }
  ];

  contact = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };

  submitForm() {
    const subject = encodeURIComponent(
      'Website enquiry from ' + this.contact.name
    );

    const body = encodeURIComponent(
      `Name: ${this.contact.name}\n` +
      `Email: ${this.contact.email}\n` +
      `Phone: ${this.contact.phone}\n` +
      `Message: ${this.contact.message}`
    );

    window.location.href =
      `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
  }

navigateTo(sectionId: string): void {
  this.menuOpen = false;

  setTimeout(() => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }, 50);
}

}
