
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class Services {

  services = [
    {
      icon: '🧾',
      title: 'VAT Registration',
      slug: 'vat-registration',
      description: 'Professional VAT registration assistance in Dubai, helping businesses prepare applications, organize required documents and complete registration procedures with the UAE Federal Tax Authority (FTA) in accordance with applicable VAT regulations.'
    },
    {
      icon: '🏛️',
      title: 'Corporate Tax Registration',
      slug: 'corporate-tax-registration',
      description: 'Assistance with UAE Corporate Tax registration through the Federal Tax Authority (FTA), helping businesses understand registration requirements, prepare documents and complete the necessary procedures in accordance with applicable tax regulations.'
    },
    {
      icon: '📂',
      title: 'Invoice Preparation & Filing',
      slug: 'invoice-preparation-filing',
      description: 'Professional invoice preparation, filing and document organization services to help businesses maintain accurate financial records, organize sales and purchase invoices and support their VAT documentation requirements.'
    },
    {
      icon: '📄',
      title: 'Letterhead Designing & Printing',
      slug: 'letterhead-designing-printing',
      description: 'Professional letterhead design and printing services in Dubai, featuring customized company logos, business details and corporate branding to create a consistent and professional business identity.'
    },
    {
      icon: '💼',
      title: 'Visiting Card Designing & Printing',
      slug: 'visiting-card-designing-printing',
      description: 'Creative visiting card design and printing services with customized layouts, company logos and contact information to help businesses and professionals make a lasting impression.'
    },
    {
      icon: '📄',
      title: 'Professional CV Making',
      slug: 'professional-cv-making',
      description: 'Professional CV writing, design and formatting services to help job seekers create attractive and well-structured resumes highlighting their skills, qualifications, achievements and work experience.'
    },
    {
      icon: '🔖',
      title: 'Company Stamp Making',
      slug: 'company-stamp-making',
      description: 'Customized company stamp design and making services in Dubai, including business stamps, official stamps and personalized stamps with professional designs and quality finishing.'
    },
    {
      icon: '💻',
      title: 'Website Design & Development',
      slug: 'website-design-development',
      description: 'Professional website design and web development services in Dubai to help businesses establish a strong online presence. We create modern, responsive, mobile-friendly and user-friendly websites tailored to your business requirements.'
    },
    {
      icon: '⚙️',
      title: 'Custom Software Development',
      slug: 'custom-software-development',
      description: 'Custom software development solutions to help businesses streamline operations, automate daily tasks and improve productivity through reliable, scalable and user-friendly applications tailored to their business requirements.'
    },
    {
      icon: '🔍',
      title: 'SEO Services in Dubai',
      slug: 'seo-services-dubai',
      description: 'Professional Search Engine Optimization (SEO) services to improve website visibility on Google and other search engines. Our SEO solutions focus on relevant keywords, website optimization, organic traffic and helping businesses reach their target audience.'
    },
    {
      icon: '📱',
      title: 'Mobile App Development',
      slug: 'mobile-app-development',
      description: 'Professional mobile application development services for businesses looking to build user-friendly Android and iOS applications. We focus on functional, responsive and reliable mobile solutions tailored to business needs and customer experiences.'
    },
    {
      icon: '📢',
      title: 'Digital Marketing Services',
      slug: 'digital-marketing-services',
      description: 'Digital marketing services to help businesses increase brand awareness, reach potential customers and generate enquiries through online advertising, content marketing, search engine optimization and effective digital campaigns.'
    },
    {
      icon: '📱',
      title: 'Social Media Marketing',
      slug: 'social-media-marketing',
      description: 'Social media marketing services to help businesses build brand awareness, connect with customers and improve online visibility through creative content, social media management and targeted marketing campaigns.'
    },
    {
      icon: '🎯',
      title: 'Google Ads Management',
      slug: 'google-ads-management',
      description: 'Professional Google Ads campaign management to help businesses reach potential customers, generate relevant leads and increase website traffic through targeted search advertising and campaign optimization.'
    },
    {
      icon: '💼',
      title: 'Business Setup Services in Dubai',
      slug: 'business-setup-services-dubai',
      description: 'Business setup assistance in Dubai and the UAE, including guidance with company formation documentation, application preparation, trade licence procedures and related administrative requirements for new and existing businesses.'
    },
    {
      icon: '🤝',
      title: 'Local Sponsorship Services',
      slug: 'local-sponsorship-services',
      description: 'Assistance with local sponsorship arrangements and related business documentation, helping companies and individuals understand applicable sponsorship requirements and complete the necessary administrative procedures in the UAE.'
    },
    {
      icon: '📜',
      title: 'Trade Licence New & Renewal',
      slug: 'trade-licence-new-renewal',
      description: 'Assistance with new UAE trade licence applications and trade licence renewal procedures, including document preparation and application support to help businesses maintain their licensing requirements.'
    },
    {
      icon: '🏢',
      title: 'Tasheel Services',
      slug: 'tasheel-services',
      description: 'Assistance with Tasheel services in the UAE, including labour-related transactions, work permit applications, employment contract processing and other available Ministry of Human Resources and Emiratisation (MOHRE) procedures.'
    },
    {
      icon: '🛂',
      title: 'Amer Services',
      slug: 'amer-services',
      description: 'Assistance with Amer immigration and residency transactions in Dubai, including visa applications, visa renewals, entry permits, family visa procedures and related General Directorate of Residency and Foreigners Affairs (GDRFA) documentation.'
    },
    {
      icon: '🏥',
      title: 'Medical Typing Services',
      slug: 'medical-typing-services',
      description: 'Medical typing and documentation assistance in Dubai, including medical fitness applications, health insurance documentation, appointment forms and other healthcare-related paperwork.'
    },
    {
      icon: '🆔',
      title: 'Emirates ID Typing Services',
      slug: 'emirates-id-typing-services',
      description: 'Emirates ID typing and application assistance in the UAE, including new applications, renewals, replacement requests and document preparation for related identity card procedures.'
    },
    {
      icon: '🏥',
      title: 'Health Insurance Services',
      slug: 'health-insurance-services',
      description: 'Assistance with health insurance applications, policy renewals and related documentation to help individuals and businesses understand available medical insurance options and applicable UAE insurance requirements.'
    },
    {
      icon: '🏙️',
      title: 'Dubai Municipality Services',
      slug: 'dubai-municipality-services',
      description: 'Assistance with Dubai Municipality applications, permits, approvals, document preparation and related municipal transactions for individuals and businesses in Dubai.'
    },
    {
      icon: '🚗',
      title: 'RTA Services in Dubai',
      slug: 'rta-services-dubai',
      description: 'Assistance with Roads and Transport Authority (RTA) services in Dubai, including vehicle registration and renewal, driving licence procedures, traffic fine enquiries and other available RTA transactions.'
    },
    {
      icon: '👮',
      title: 'Dubai Police E-Services',
      slug: 'dubai-police-e-services',
      description: 'Assistance with Dubai Police online services, including police clearance certificate applications, traffic fine enquiries, accident report requests and other available digital police transactions.'
    },
    {
      icon: '📜',
      title: 'Certificate Attestation Services',
      slug: 'certificate-attestation-services',
      description: 'Certificate attestation assistance in Dubai for educational, personal and commercial documents, helping individuals and businesses prepare paperwork and complete applicable verification and authentication procedures.'
    },
    {
      icon: '✍️',
      title: 'Arabic & English Letter Typing',
      slug: 'arabic-english-letter-typing',
      description: 'Professional Arabic and English typing services in Dubai, including business letters, official correspondence, application letters, request letters and general documentation with accurate formatting and professional presentation.'
    },
    {
      icon: '📑',
      title: 'Photocopy Services',
      slug: 'photocopy-services',
      description: 'Reliable photocopying services in Dubai for personal, business and official documents, including high-quality black-and-white and colour photocopying and convenient document duplication.'
    },
    {
      icon: '🗂️',
      title: 'Document Lamination Services',
      slug: 'document-lamination-services',
      description: 'Professional document lamination services to protect certificates, ID cards, photographs and important documents from dust, moisture and everyday damage with a clean and durable finish.'
    },
    {
      icon: '📚',
      title: 'Book Binding Services',
      slug: 'book-binding-services',
      description: 'Professional book binding services for reports, presentations, projects, manuals and important documents, providing neat and durable binding solutions for students, individuals and businesses.'
    }
  ];

  getWhatsAppLink(serviceName: string): string {

    const phoneNumber = '971509448655';

    const message =
      `Hello Marshida Internet Services,\n\n` +
      `I am interested in your ${serviceName} service.\n\n` +
      `Please share the details, requirements and charges.\n\n` +
      `Thank you.`;

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  }

}
