
import { Component, OnInit, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

import { Services } from '../../components/services/services';

interface ServiceSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface ServiceFaq {
  question: string;
  answer: string;
}

interface ServicePageContent {
  metaDescription: string;
  introduction: string;
  sections: ServiceSection[];
  faqs: ServiceFaq[];
}

@Component({
  selector: 'app-service-detail',
  standalone: true,
  templateUrl: './service-detail.html',
  styleUrl: './service-detail.scss'
})
export class ServiceDetail implements OnInit {

  private route = inject(ActivatedRoute);
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private document = inject(DOCUMENT);

  private servicesData = new Services();

  service: any = null;
  pageContent: ServicePageContent | null = null;

  private readonly serviceContent: Record<string, ServicePageContent> = {

    'vat-registration': {
      metaDescription:
        'Get assistance with VAT registration in Dubai, UAE. Marshida supports businesses with registration information and documentation preparation.',

      introduction:
        'VAT registration is an important compliance step for businesses operating in the UAE. Marshida Internet Services LLC assists businesses in Dubai with understanding the registration process and preparing relevant information for their application.',

      sections: [
        {
          heading: 'Understanding VAT Registration in the UAE',
          paragraphs: [
            'Value Added Tax (VAT) is an indirect tax applied to eligible supplies of goods and services in the UAE. Businesses should assess their activities and taxable supplies to determine whether VAT registration is required or whether voluntary registration may be available.',
            'Registration requirements depend on the business circumstances and the applicable Federal Tax Authority (FTA) rules. Businesses should refer to the latest official guidance when assessing their obligations.'
          ]
        },
        {
          heading: 'Who May Need VAT Registration?',
          paragraphs: [
            'Businesses making taxable supplies in the UAE may need to assess whether they meet the applicable mandatory registration conditions. Some businesses may also qualify for voluntary registration.',
            'The correct position depends on factors such as taxable turnover, relevant expenses and the nature of business activities. If you are unsure about your position, seek clarification before submitting an application.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida provides administrative assistance to businesses in Dubai with their VAT registration requirements. We can help you understand the information involved and prepare relevant details for the registration process.'
          ],
          bullets: [
            'Discuss your business registration requirements.',
            'Help identify relevant business and contact information.',
            'Assist with organising supporting information and documents.',
            'Provide guidance on the application process and next steps.'
          ]
        },
        {
          heading: 'Information to Prepare',
          paragraphs: [
            'The information required can vary depending on your business structure and circumstances. Having relevant business records available can help make the preparation process more efficient.'
          ],
          bullets: [
            'Valid trade licence and business details.',
            'Business contact information.',
            'Details of business activities and taxable supplies.',
            'Relevant financial records and turnover information.',
            'Existing tax registration details, if applicable.'
          ]
        },
        {
          heading: 'Why Choose Marshida?',
          paragraphs: [
            'Marshida Internet Services LLC supports individuals and businesses in Dubai with practical business and administrative services. Our team aims to make the preparation process clearer and more convenient, while helping you understand the information needed for your requirements.'
          ]
        }
      ],

      faqs: [
        {
          question: 'What is VAT registration?',
          answer:
            'VAT registration is the process through which an eligible business registers with the UAE Federal Tax Authority for Value Added Tax purposes.'
        },
        {
          question: 'Is VAT registration required for every business in the UAE?',
          answer:
            'No. The requirement depends on the business activities and applicable taxable supply or expense thresholds. Businesses should check the latest FTA rules to determine their position.'
        },
        {
          question: 'Can Marshida help with VAT registration?',
          answer:
            'Marshida can assist with understanding the process and preparing relevant business information and documentation. Registration decisions and approvals are handled by the Federal Tax Authority.'
        },
        {
          question: 'What information should I prepare?',
          answer:
            'Business licence details, contact information, business activity details and relevant financial records may be useful. The exact information depends on your circumstances.'
        },
        {
          question: 'How can I enquire about VAT registration assistance?',
          answer:
            'You can contact Marshida through the enquiry section on this website to discuss your business requirements.'
        }
      ]
    },

    'corporate-tax-registration': {
      metaDescription:
        'Corporate Tax registration assistance in Dubai, UAE. Marshida helps businesses understand registration requirements and prepare relevant information for FTA applications.',

      introduction:
        'Corporate Tax registration is an important compliance requirement for many businesses operating in the UAE. Marshida Internet Services LLC assists businesses in Dubai with understanding the registration process and preparing relevant information for submission to the Federal Tax Authority (FTA).',

      sections: [
        {
          heading: 'Understanding UAE Corporate Tax',
          paragraphs: [
            'The UAE Corporate Tax system applies to the taxable income of businesses and other taxable persons in accordance with the applicable legislation.',
            'Businesses should understand their tax status, registration obligations and applicable deadlines. The requirements can differ depending on the legal structure and activities of the business.'
          ]
        },
        {
          heading: 'Who Should Consider Corporate Tax Registration?',
          paragraphs: [
            'Businesses and other persons falling within the scope of UAE Corporate Tax may be required to register with the Federal Tax Authority.',
            'Certain categories may be exempt or subject to specific rules. Registration obligations should be assessed according to the latest FTA guidance and the circumstances of the individual business.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida provides administrative assistance to businesses in Dubai with Corporate Tax registration preparation and related documentation.'
          ],
          bullets: [
            'Discuss your business registration requirements.',
            'Help organise relevant company information.',
            'Assist with preparing supporting documents.',
            'Provide guidance on the registration application process.',
            'Help you understand the next administrative steps.'
          ]
        },
        {
          heading: 'Information to Prepare',
          paragraphs: [
            'The information needed depends on your business structure and circumstances. You may find it useful to prepare the following information before starting the registration process.'
          ],
          bullets: [
            'Valid trade licence and company details.',
            'Business contact information.',
            'Details of owners or authorised representatives, where applicable.',
            'Relevant identification and supporting documents.',
            'Existing tax registration information, if applicable.'
          ]
        },
        {
          heading: 'Why Choose Marshida?',
          paragraphs: [
            'Marshida Internet Services LLC supports businesses in Dubai with practical administrative and business services. Our team helps organise information and understand the steps involved in Corporate Tax registration.'
          ]
        }
      ],

      faqs: [
        {
          question: 'What is UAE Corporate Tax?',
          answer:
            'UAE Corporate Tax is a direct tax imposed on the taxable income of businesses and other taxable persons under the UAE Corporate Tax legislation.'
        },
        {
          question: 'Does every business need to register for Corporate Tax?',
          answer:
            'Registration obligations depend on whether the person falls within the scope of the UAE Corporate Tax rules. Exempt persons and certain other categories may be subject to different requirements.'
        },
        {
          question: 'Where is Corporate Tax registration completed?',
          answer:
            'Corporate Tax registration is completed through the UAE Federal Tax Authority services, including its EmaraTax platform.'
        },
        {
          question: 'What documents may be needed?',
          answer:
            'Business licence details, company information, contact details and relevant identification or supporting documents may be required. The exact requirements depend on the business.'
        },
        {
          question: 'Can Marshida assist with Corporate Tax registration?',
          answer:
            'Marshida can assist with understanding the process and preparing relevant business information and documentation. Registration decisions and approvals remain with the Federal Tax Authority.'
        }
      ]
    },

    'invoice-preparation-filing': {
      metaDescription:
        'Invoice preparation and filing services in Dubai. Marshida helps businesses organise sales invoices, purchase invoices and financial documents.',

      introduction:
        'Accurate invoice preparation and organised financial records help businesses manage their daily transactions. Marshida Internet Services LLC provides invoice preparation, filing and document organisation assistance for businesses in Dubai.',

      sections: [
        {
          heading: 'Professional Invoice Preparation Services',
          paragraphs: [
            'Invoices are important business records that document the sale of goods or provision of services. Well-prepared invoices help businesses maintain clear transaction records and communicate payment details to their customers.',
            'Marshida assists businesses with preparing and organising invoice documents according to the information and requirements provided by the client.'
          ]
        },
        {
          heading: 'Sales and Purchase Invoice Organisation',
          paragraphs: [
            'Keeping sales and purchase invoices organised makes it easier for businesses to review transactions and maintain supporting financial records.'
          ],
          bullets: [
            'Organising sales invoices issued to customers.',
            'Sorting purchase invoices received from suppliers.',
            'Arranging invoices by date, supplier or customer.',
            'Maintaining organised digital or physical records.',
            'Helping businesses locate relevant invoice documents when needed.'
          ]
        },
        {
          heading: 'Invoice Filing and Record Management',
          paragraphs: [
            'A consistent filing system can make business administration more efficient. Properly arranged records can also help businesses retrieve supporting documents when reviewing transactions or preparing information for accounting and tax purposes.'
          ],
          bullets: [
            'Invoice classification and document sorting.',
            'Chronological invoice filing.',
            'Digital document organisation.',
            'Sales and purchase invoice record arrangement.',
            'Supporting document organisation.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida provides practical administrative assistance with invoice preparation and filing for businesses in Dubai. We work with the information supplied by clients to help organise their invoice documents and maintain a clearer record system.'
          ],
          bullets: [
            'Discuss your invoice preparation requirements.',
            'Help arrange invoice information in a clear format.',
            'Assist with sorting sales and purchase invoices.',
            'Organise documents for easier retrieval.',
            'Help maintain orderly invoice records.'
          ]
        },
        {
          heading: 'Why Are Organised Invoice Records Important?',
          paragraphs: [
            'Organised invoice records help businesses review transactions, track customer and supplier documentation and support their internal record-keeping processes. They can also make it easier to provide relevant supporting information to an accountant or tax professional.'
          ]
        }
      ],

      faqs: [
        {
          question: 'What is invoice preparation?',
          answer:
            'Invoice preparation involves arranging the relevant transaction details into an invoice document, such as business details, customer information, descriptions of goods or services, amounts and applicable tax details.'
        },
        {
          question: 'Can Marshida help organise sales and purchase invoices?',
          answer:
            'Yes. Marshida assists businesses with organising sales invoices, purchase invoices and related financial documents.'
        },
        {
          question: 'Can invoices be organised digitally?',
          answer:
            'Yes. Invoice records can be arranged in digital folders and organised using suitable categories such as dates, customers or suppliers.'
        },
        {
          question: 'Why should businesses keep invoice records?',
          answer:
            'Organised invoice records help businesses review transactions, retrieve supporting documents and maintain their financial records.'
        },
        {
          question: 'Does invoice filing replace accounting services?',
          answer:
            'No. Invoice preparation and filing are administrative support services. Accounting, bookkeeping, tax calculations and professional tax advice may require a qualified accounting or tax professional.'
        }
      ]
    },

    'letterhead-designing-printing': {
      metaDescription:
        'Professional company letterhead designing and printing in Dubai. Custom business letterheads with your company logo, branding and contact details.',

      introduction:
        'A professionally designed company letterhead gives your business correspondence a consistent and recognisable identity. Marshida Internet Services LLC offers customised letterhead designing and printing services in Dubai for businesses and professionals.',

      sections: [
        {
          heading: 'Professional Company Letterhead Design',
          paragraphs: [
            'A company letterhead is an important part of business communication. It is commonly used for quotations, business letters, official correspondence, proposals and other company documents.',
            'Our design approach focuses on clear layouts, professional presentation and consistent use of your company branding.'
          ]
        },
        {
          heading: 'Customised Letterhead Design',
          paragraphs: [
            'We create letterhead layouts based on your business identity and design preferences. The layout can incorporate your company logo, business name and contact information.'
          ],
          bullets: [
            'Company logo placement.',
            'Business name and contact details.',
            'Address, telephone number and email information.',
            'Website and other relevant business details.',
            'Professional header and footer layouts.',
            'Clean and readable document formatting.'
          ]
        },
        {
          heading: 'Business Branding and Presentation',
          paragraphs: [
            'Consistent branding across business documents helps create a professional appearance. Matching colours, typography and logo placement can help your letterhead align with your visiting cards and other corporate stationery.'
          ]
        },
        {
          heading: 'Letterhead Printing Services in Dubai',
          paragraphs: [
            'After the design is finalised, businesses can request printing according to their preferred specifications. Paper size, paper quality, quantity and finishing can be discussed before printing.'
          ],
          bullets: [
            'Standard business letterhead layouts.',
            'Customised design and printing.',
            'Colour and black-and-white printing options, where available.',
            'Printing quantities based on your requirements.',
            'Design revisions before final approval.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida Internet Services LLC helps businesses create professional letterheads that reflect their corporate identity. We discuss your design requirements, arrange the supplied business information and prepare a layout for your review.'
          ]
        }
      ],

      faqs: [
        {
          question: 'What is a company letterhead?',
          answer:
            'A company letterhead is a branded document layout that usually includes a company logo, business name and contact information. It is used for professional business correspondence.'
        },
        {
          question: 'What information is required for letterhead design?',
          answer:
            'You can provide your company logo, business name, address, telephone number, email address and website. Other relevant details can also be included based on your requirements.'
        },
        {
          question: 'Can you create a customised letterhead?',
          answer:
            'Yes. Letterhead layouts can be customised according to your company branding, preferred colours and design requirements.'
        },
        {
          question: 'Can I request letterhead printing after the design?',
          answer:
            'Yes. Printing requirements, including paper specifications and quantity, can be discussed after the design is finalised.'
        },
        {
          question: 'Can the letterhead match my visiting card design?',
          answer:
            'Yes. Matching your letterhead and visiting card design can help maintain consistent branding across your business stationery.'
        }
      ]
    },

    'visiting-card-designing-printing': {
      metaDescription:
        'Custom visiting card designing and printing in Dubai. Professional business cards featuring your company logo, contact details and brand identity.',

      introduction:
        'A well-designed visiting card makes it easier for customers, clients and business partners to remember and contact you. Marshida Internet Services LLC provides customised visiting card designing and printing services in Dubai.',

      sections: [
        {
          heading: 'Professional Visiting Card Design',
          paragraphs: [
            'Visiting cards remain a useful business networking tool for professionals, entrepreneurs and companies. A clear and attractive design helps communicate your business identity and essential contact information.',
            'We help create professional card layouts that reflect your brand and make your contact details easy to read.'
          ]
        },
        {
          heading: 'Customised Business Card Design',
          paragraphs: [
            'Your visiting card can be designed according to your business requirements, preferred colours and branding guidelines.'
          ],
          bullets: [
            'Company logo and business name.',
            'Personal name and job title.',
            'Telephone and mobile numbers.',
            'Email address and website.',
            'Business address and other relevant details.',
            'Customised colours, typography and layout.'
          ]
        },
        {
          heading: 'Business Card Printing Options',
          paragraphs: [
            'Once the design is approved, printing specifications can be selected according to your preferences and budget. Available options may vary depending on the selected printing material and finish.'
          ],
          bullets: [
            'Standard visiting card sizes.',
            'Colour printing.',
            'Different paper and card stock options.',
            'Single-sided or double-sided designs.',
            'Finishing options, where available.'
          ]
        },
        {
          heading: 'Visiting Cards for Businesses and Professionals',
          paragraphs: [
            'We assist companies, small businesses, entrepreneurs and individual professionals who need business cards for meetings, networking events and everyday business communication.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida Internet Services LLC helps organise your business information and prepare a customised visiting card design. You can review the design before proceeding with the agreed printing requirements.'
          ]
        }
      ],

      faqs: [
        {
          question: 'What information should a visiting card contain?',
          answer:
            'A visiting card commonly includes your name, designation, company name, logo, telephone number, email address and website.'
        },
        {
          question: 'Can I get a customised visiting card design?',
          answer:
            'Yes. Visiting cards can be customised with your preferred colours, logo, layout and business contact details.'
        },
        {
          question: 'Can visiting cards be printed on both sides?',
          answer:
            'Double-sided printing may be available depending on the selected printing specifications.'
        },
        {
          question: 'Can you design visiting cards for an entire company team?',
          answer:
            'Yes. We can discuss a consistent visiting card design for multiple employees, with individual names and contact details.'
        },
        {
          question: 'Can my visiting card match my company letterhead?',
          answer:
            'Yes. Coordinating the design of your visiting cards and company letterhead helps maintain a consistent corporate identity.'
        }
      ]
    },


    'professional-cv-making': {
      metaDescription:
        'Professional CV writing and design services in Dubai. Create a clear, well-structured CV highlighting your skills, qualifications and work experience.',

      introduction:
        'A well-prepared CV helps present your professional background, qualifications and skills to potential employers. Marshida Internet Services LLC provides professional CV preparation, formatting and design assistance in Dubai for job seekers and working professionals.',

      sections: [
        {
          heading: 'Professional CV Writing and Formatting',
          paragraphs: [
            'Your CV is an important document when applying for employment. It should present your experience, education, skills and achievements in a clear and organised format.',
            'We help arrange the information you provide into a professional document that is easy for recruiters and employers to review.'
          ]
        },
        {
          heading: 'What Can Be Included in Your CV?',
          paragraphs: [
            'A CV can be structured according to your career background, experience and the type of position you are applying for.'
          ],
          bullets: [
            'Professional summary or career objective.',
            'Employment history and work experience.',
            'Educational qualifications.',
            'Professional skills and areas of expertise.',
            'Training, certifications and achievements.',
            'Languages and other relevant information.'
          ]
        },
        {
          heading: 'CV Design and Presentation',
          paragraphs: [
            'A professional CV should have clear headings, readable typography and consistent formatting. We help organise the information into a suitable layout while keeping the document professional and easy to navigate.'
          ],
          bullets: [
            'Clean and professional layouts.',
            'Consistent fonts and formatting.',
            'Well-organised sections.',
            'Appropriate spacing and readability.',
            'Digital document preparation.'
          ]
        },
        {
          heading: 'CV Assistance for Different Career Levels',
          paragraphs: [
            'We assist fresh graduates, experienced professionals, job seekers and individuals looking to update their existing CVs. The content and layout can be arranged according to the information and career goals you provide.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida Internet Services LLC helps you prepare and format your CV using your supplied personal, educational and professional information. You can review the document and request corrections to ensure the details are accurate before finalisation.'
          ]
        }
      ],

      faqs: [
        {
          question: 'What information is required to prepare a CV?',
          answer:
            'You should provide your contact details, educational qualifications, work experience, skills, certifications and other relevant career information.'
        },
        {
          question: 'Can you prepare a CV for fresh graduates?',
          answer:
            'Yes. We can help fresh graduates organise their education, projects, internships, skills and other relevant experience into a professional CV.'
        },
        {
          question: 'Can you update my existing CV?',
          answer:
            'Yes. You can provide your existing CV and updated information for formatting and content organisation assistance.'
        },
        {
          question: 'Can I request a professional CV design?',
          answer:
            'Yes. We can prepare a professional layout with clear sections, readable formatting and a presentation suited to your requirements.'
        },
        {
          question: 'Can I receive my CV in digital format?',
          answer:
            'Digital document formats can be discussed when placing your CV preparation request.'
        }
      ]
    },


    'company-stamp-making': {
      metaDescription:
        'Custom company stamp making in Dubai. Professional business stamps featuring your company name, logo and required business details.',

      introduction:
        'Company stamps are commonly used by businesses for administrative paperwork, internal documentation and business correspondence. Marshida Internet Services LLC provides customised company stamp designing and making services in Dubai.',

      sections: [
        {
          heading: 'Professional Company Stamp Making',
          paragraphs: [
            'A company stamp can help businesses maintain a consistent presentation across documents and routine administrative processes. The design generally includes relevant company information arranged in a clear and readable format.',
            'Marshida assists businesses with preparing customised stamp layouts based on the details supplied by the customer.'
          ]
        },
        {
          heading: 'Types of Business Stamps',
          paragraphs: [
            'Different stamp styles may be suitable for different business requirements. Available designs and formats can be discussed when placing your order.'
          ],
          bullets: [
            'Company name stamps.',
            'Business address stamps.',
            'Custom text stamps.',
            'Logo-based stamp designs, where suitable.',
            'Personalised office and administrative stamps.'
          ]
        },
        {
          heading: 'Custom Stamp Design',
          paragraphs: [
            'The stamp layout can be prepared using your company name, relevant business details and preferred design. We focus on clear text placement and a practical layout suitable for everyday use.'
          ],
          bullets: [
            'Company name and business details.',
            'Custom text and layout.',
            'Logo placement, where supported.',
            'Readable text arrangement.',
            'Design review before production.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida Internet Services LLC helps customers organise the information required for a customised company stamp. We can discuss your preferred format and prepare a design for review before proceeding with production.'
          ]
        },
        {
          heading: 'Why Accurate Stamp Details Matter',
          paragraphs: [
            'It is important to check the company name, spelling and other details before approving a stamp design. Customers should ensure that the information supplied is accurate and appropriate for their intended use.'
          ]
        }
      ],

      faqs: [
        {
          question: 'What information is needed to make a company stamp?',
          answer:
            'You can provide your company name and the business details you want displayed. A trade licence or other reference information may be useful to confirm the correct spelling and details.'
        },
        {
          question: 'Can I customise my company stamp?',
          answer:
            'Yes. The stamp layout can be customised according to your preferred text, business details and suitable design options.'
        },
        {
          question: 'Can a company logo be included?',
          answer:
            'Logo inclusion depends on the stamp format and production method. You can provide your logo so the available options can be discussed.'
        },
        {
          question: 'Can I review the stamp design before production?',
          answer:
            'The design details can be reviewed and confirmed before production is arranged.'
        },
        {
          question: 'What should I check before ordering a company stamp?',
          answer:
            'Check the company name, spelling, contact details and any other information carefully before approving the final design.'
        }
      ]
    },

    'website-design-development': {
      metaDescription:
        'Professional website design and development in Dubai. Responsive, user-friendly websites tailored to your business and online goals.',
      introduction:
        'Marshida provides website design and development services in Dubai to help businesses establish a professional online presence. We focus on creating responsive, user-friendly websites that present your services clearly and make it easier for customers to connect with your business.',
      sections: [
        {
          heading: 'Professional Website Design in Dubai',
          paragraphs: [
            'Your website is an important part of your business identity. A well-designed website helps visitors understand your business, explore your services and find the information they need.',
            'We create website layouts that reflect your brand, communicate your business message and provide a consistent experience across different devices.'
          ]
        },
        {
          heading: 'Responsive and Mobile-Friendly Websites',
          paragraphs: [
            'A responsive website adapts its layout to different screen sizes, including desktop computers, laptops, tablets and smartphones.',
            'We focus on clear navigation, readable content and accessible page layouts to help visitors browse your website comfortably.'
          ],
          bullets: [
            'Desktop and mobile-friendly layouts',
            'Clear navigation and page structure',
            'Readable text and organised content',
            'Consistent branding and visual presentation'
          ]
        },
        {
          heading: 'Website Development and Functionality',
          paragraphs: [
            'Website development involves building the pages and functionality that make your website work. The features can be planned around your business requirements and the type of website you need.',
            'Depending on the project scope, a website may include service pages, enquiry forms, contact information, image galleries and other useful features.'
          ]
        },
        {
          heading: 'SEO-Friendly Website Structure',
          paragraphs: [
            'A well-organised website structure helps visitors and search engines understand your content. We consider important technical and on-page SEO foundations during website development.',
            'These may include meaningful page titles, meta descriptions, logical heading structures, descriptive URLs and mobile-friendly layouts. Search engine rankings are not guaranteed.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can help you plan and develop a website based on your business objectives, services and preferred design. We work towards delivering a professional online presence that makes your business information easy to access.',
            'Contact our team to discuss your website requirements and the features you would like to include.'
          ]
        }
      ],
      faqs: [
        {
          question: 'Why does my business need a website?',
          answer:
            'A business website provides an online place where customers can learn about your company, explore your services and find your contact information.'
        },
        {
          question: 'Will my website work on mobile phones?',
          answer:
            'We focus on responsive website layouts designed to adapt to mobile phones, tablets and desktop screens.'
        },
        {
          question: 'Can I include separate pages for my services?',
          answer:
            'Yes. Your website can include individual service pages so visitors can find detailed information about each service you offer.'
        },
        {
          question: 'Can my website include an enquiry form?',
          answer:
            'An enquiry form can be included depending on the project requirements, allowing visitors to send questions or service requests through your website.'
        },
        {
          question: 'Will my website automatically appear at the top of Google?',
          answer:
            'No website developer can guarantee a top Google ranking. A properly structured website can support SEO, but search visibility depends on many factors over time.'
        }
      ]
    },

    'custom-software-development': {
      metaDescription:
        'Custom software development in Dubai to help businesses automate tasks, streamline operations and improve productivity with tailored software solutions.',
      introduction:
        'Marshida provides custom software development services to help businesses simplify their operations and manage their day-to-day activities more efficiently. We focus on software solutions planned around your business processes, requirements and objectives.',
      sections: [
        {
          heading: 'Custom Software Development for Businesses',
          paragraphs: [
            'Every business has its own processes and operational requirements. Standard software may not always provide the features or workflow a business needs.',
            'Custom software is developed around specific business requirements, helping organisations manage tasks and information through solutions designed for their operations.'
          ]
        },
        {
          heading: 'Business Process Automation',
          paragraphs: [
            'Automating repetitive tasks can help reduce manual work and create more consistent business processes.',
            'Depending on your requirements, a custom application may help manage records, organise information, track activities and simplify routine administrative tasks.'
          ],
          bullets: [
            'Digital record management',
            'Automated routine workflows',
            'Business data organisation',
            'Task and activity tracking'
          ]
        },
        {
          heading: 'Software Solutions Tailored to Your Needs',
          paragraphs: [
            'A software project begins with understanding your requirements and identifying the features needed to support your business.',
            'The solution may be developed as a web-based application, an internal business tool or another suitable software system depending on the project scope.'
          ]
        },
        {
          heading: 'Usability, Security and Scalability',
          paragraphs: [
            'A useful business application should be straightforward to operate and designed with appropriate data protection considerations.',
            'We consider usability, maintainability and future business requirements when planning a software solution. Specific security and scalability features depend on the agreed project scope.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can discuss your business processes, understand the challenges you want to address and help define a suitable software development project.',
            'Contact our team to explain your requirements and discuss the features and functionality you need.'
          ]
        }
      ],
      faqs: [
        {
          question: 'What is custom software development?',
          answer:
            'Custom software development is the process of creating an application or software solution based on the specific requirements and workflows of a business.'
        },
        {
          question: 'What types of software can be developed?',
          answer:
            'Depending on the project requirements, solutions may include web applications, internal business tools, workflow systems and digital record management applications.'
        },
        {
          question: 'Can software be designed around my business process?',
          answer:
            'Yes. Custom software projects begin by understanding your business processes and identifying the functionality needed to support them.'
        },
        {
          question: 'How long does custom software development take?',
          answer:
            'The development timeline depends on the complexity, features, integrations and scope of the project. A timeline can be discussed after reviewing your requirements.'
        },
        {
          question: 'How can I request a software development service?',
          answer:
            'You can contact Marshida with your business requirements and explain the problem you want the software to solve. Our team can discuss the project scope with you.'
        }
      ]
    },

    'seo-services-dubai': {
      metaDescription:
        'SEO services in Dubai to improve website structure, search visibility and organic traffic through on-page and technical search engine optimisation.',
      introduction:
        'Marshida provides Search Engine Optimization (SEO) services in Dubai to help businesses improve their online visibility and reach relevant audiences. Our approach focuses on website content, technical foundations and search-friendly page structures.',
      sections: [
        {
          heading: 'Professional SEO Services in Dubai',
          paragraphs: [
            'Search Engine Optimization (SEO) is the process of improving a website so that search engines can better understand its content and users can find relevant information more easily.',
            'A structured SEO strategy can support long-term organic visibility by improving website content, page organisation and technical performance.'
          ]
        },
        {
          heading: 'On-Page SEO Optimisation',
          paragraphs: [
            'On-page SEO focuses on improving the content and HTML elements of individual website pages. Clear, useful content helps visitors understand your services and helps search engines interpret each page.',
            'Our on-page SEO approach may include:'
          ],
          bullets: [
            'Keyword research and relevant keyword placement',
            'Unique page titles and meta descriptions',
            'Logical heading structures',
            'Descriptive URLs and internal links',
            'Useful and well-organised website content'
          ]
        },
        {
          heading: 'Technical SEO Foundations',
          paragraphs: [
            'Technical SEO focuses on aspects of a website that help search engines crawl, access and understand its pages.',
            'Depending on the website and project scope, technical improvements may include mobile usability, page performance, sitemap configuration, robots.txt checks and canonical URL setup.'
          ]
        },
        {
          heading: 'Local SEO for Dubai Businesses',
          paragraphs: [
            'Local SEO helps businesses improve their online presence for searches connected to a particular service area or location.',
            'Relevant local content, consistent business information and an accurately maintained Google Business Profile can support local search visibility.'
          ]
        },
        {
          heading: 'SEO Content and Website Performance',
          paragraphs: [
            'Useful website content should answer visitors’ questions and explain products or services clearly. Regular content improvements can help keep information relevant and useful.',
            'SEO results take time and depend on competition, website condition, content quality and other search engine factors. No particular ranking or traffic result can be guaranteed.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can help review your website and identify SEO improvements based on your business objectives. Our services focus on building a clearer website structure and improving the quality of your online presence.',
            'Contact our team to discuss your website, target audience and SEO requirements.'
          ]
        }
      ],
      faqs: [
        {
          question: 'What is SEO?',
          answer:
            'SEO stands for Search Engine Optimization. It involves improving website content and technical elements to help search engines understand pages and users discover relevant information.'
        },
        {
          question: 'How long does SEO take to show results?',
          answer:
            'SEO is a gradual process. The time required to see measurable improvements depends on competition, website condition, content quality and the work carried out.'
        },
        {
          question: 'What is local SEO?',
          answer:
            'Local SEO focuses on improving a business’s online visibility for searches associated with its location and service area.'
        },
        {
          question: 'Can SEO guarantee the first position on Google?',
          answer:
            'No. Search engine rankings are determined by many factors, and no SEO provider can guarantee a particular position on Google.'
        },
        {
          question: 'Does my website need technical SEO?',
          answer:
            'Technical SEO helps search engines access and understand your website. Areas such as mobile usability, crawlability, page performance and sitemap configuration can be important.'
        }
      ]
    },

    'mobile-app-development': {
      metaDescription:
        'Mobile app development services in Dubai for businesses seeking user-friendly Android and iOS applications tailored to their requirements.',
      introduction:
        'Marshida provides mobile app development services for businesses looking to establish a mobile presence and connect with their customers. We focus on planning and developing applications around business requirements, user needs and project objectives.',
      sections: [
        {
          heading: 'Professional Mobile App Development',
          paragraphs: [
            'Mobile applications provide businesses with another way to deliver services, share information and interact with customers.',
            'A successful app starts with a clear understanding of its purpose, target users and required features. We help plan application solutions around these requirements.'
          ]
        },
        {
          heading: 'Android and iOS Application Development',
          paragraphs: [
            'Mobile applications can be developed for Android devices, Apple iPhones and other supported platforms depending on the project scope.',
            'The choice of platform and development approach depends on your target audience, required functionality, budget and long-term plans.'
          ],
          bullets: [
            'Android application development',
            'iOS application development',
            'Cross-platform app solutions where suitable',
            'Business-focused mobile applications'
          ]
        },
        {
          heading: 'User-Friendly App Design',
          paragraphs: [
            'An effective mobile application should be easy to navigate and present information clearly.',
            'We consider screen layouts, navigation, accessibility and the overall user experience when planning application interfaces.'
          ]
        },
        {
          heading: 'Mobile App Features and Functionality',
          paragraphs: [
            'Application features are selected according to the purpose of the project and the needs of its users.',
            'Depending on the agreed scope, an application may include user accounts, enquiry forms, notifications, information management and integration with other services.'
          ]
        },
        {
          heading: 'Testing and Application Quality',
          paragraphs: [
            'Testing helps identify functional issues and usability problems before an application is released.',
            'The testing process and supported devices depend on the application requirements and agreed project scope.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can discuss your app idea, understand your business objectives and help define the features required for your mobile application.',
            'Contact our team to discuss your project, preferred platforms and development requirements.'
          ]
        }
      ],
      faqs: [
        {
          question: 'Can you develop Android and iOS applications?',
          answer:
            'Mobile app projects can be planned for Android, iOS or suitable cross-platform development depending on the project requirements.'
        },
        {
          question: 'How long does mobile app development take?',
          answer:
            'The development timeline depends on the app complexity, features, integrations, design requirements and testing scope.'
        },
        {
          question: 'Can my app include user accounts and notifications?',
          answer:
            'Features such as user accounts and notifications can be considered during project planning, subject to technical requirements and the agreed scope.'
        },
        {
          question: 'Can an existing mobile application be improved?',
          answer:
            'Existing applications may be reviewed for design, functionality and performance improvements depending on the available source code and technical condition.'
        },
        {
          question: 'How do I start a mobile app development project?',
          answer:
            'Start by explaining your app idea, intended users and the main features you need. These details help define the project requirements and development scope.'
        }
      ]
    },

    'digital-marketing-services': {
      metaDescription:
        'Digital marketing services in Dubai to help businesses build brand awareness, reach potential customers and generate online enquiries.',
      introduction:
        'Marshida provides digital marketing services in Dubai to help businesses strengthen their online presence and connect with potential customers. We focus on practical digital strategies that support brand awareness, audience engagement and business growth.',
      sections: [
        {
          heading: 'Professional Digital Marketing Services in Dubai',
          paragraphs: [
            'Digital marketing helps businesses promote their products and services through online channels. It provides opportunities to reach relevant audiences, communicate business messages and generate customer enquiries.',
            'An effective digital marketing approach begins with understanding your business objectives, target audience and available marketing channels.'
          ]
        },
        {
          heading: 'Search Engine Marketing',
          paragraphs: [
            'Search engine marketing helps businesses reach people who are actively searching for relevant products or services.',
            'Depending on your requirements, campaigns may include paid search advertising, keyword planning, advertisement creation and campaign performance monitoring.'
          ]
        },
        {
          heading: 'Social Media Marketing',
          paragraphs: [
            'Social media platforms allow businesses to communicate with their audiences, share updates and build brand awareness.',
            'A planned social media approach can include content planning, creative posts, audience engagement and promotional campaigns.'
          ]
        },
        {
          heading: 'Content and Online Brand Promotion',
          paragraphs: [
            'Useful and relevant content helps explain your business offerings and build trust with potential customers.',
            'Digital content may include website content, promotional graphics, campaign messages and other materials suited to your target audience.'
          ]
        },
        {
          heading: 'Digital Campaign Monitoring',
          paragraphs: [
            'Monitoring campaign performance helps businesses understand how their online marketing activities are performing.',
            'Depending on the platforms and tools used, performance reviews may consider website visits, audience engagement, enquiries and advertising results.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can discuss your marketing objectives and help identify suitable digital channels for promoting your business.',
            'Contact our team to discuss your target audience, services and digital marketing requirements.'
          ]
        }
      ],
      faqs: [
        {
          question: 'What is digital marketing?',
          answer:
            'Digital marketing involves promoting products and services through online channels such as search engines, websites, social media and digital advertising platforms.'
        },
        {
          question: 'Which digital marketing channels can businesses use?',
          answer:
            'Common channels include search engine optimisation, paid search advertising, social media marketing, email marketing and content marketing.'
        },
        {
          question: 'Is digital marketing suitable for small businesses?',
          answer:
            'Yes. Small businesses can use digital marketing to build awareness and reach relevant audiences. The appropriate approach depends on their objectives and budget.'
        },
        {
          question: 'How long does digital marketing take to show results?',
          answer:
            'Timelines vary by channel, campaign objectives, competition, budget and audience. Paid advertising and organic marketing can have different performance timelines.'
        },
        {
          question: 'Can digital marketing generate customer enquiries?',
          answer:
            'Digital campaigns can be designed to encourage enquiries, but results depend on the offer, audience, website experience, campaign quality and other factors.'
        }
      ]
    },

    'social-media-marketing': {
      metaDescription:
        'Social media marketing services in Dubai to build brand awareness, engage customers and improve your business presence across social platforms.',
      introduction:
        'Marshida provides social media marketing services in Dubai to help businesses connect with their audiences, strengthen brand awareness and promote their products and services. We focus on content and marketing activities aligned with your business objectives.',
      sections: [
        {
          heading: 'Professional Social Media Marketing in Dubai',
          paragraphs: [
            'Social media marketing helps businesses communicate with customers, share updates and develop an online brand presence.',
            'A consistent social media approach can help businesses present their services, interact with their audience and maintain visibility across relevant platforms.'
          ]
        },
        {
          heading: 'Social Media Content Creation',
          paragraphs: [
            'Useful and engaging content gives your audience reasons to interact with your business and learn more about your services.',
            'Content planning may include promotional posts, business updates, service highlights and informative graphics based on your brand identity.'
          ],
          bullets: [
            'Promotional social media posts',
            'Business and service announcements',
            'Branded graphics and creative content',
            'Content calendars and post planning'
          ]
        },
        {
          heading: 'Social Media Account Management',
          paragraphs: [
            'Maintaining an active social media presence requires organised content planning and regular account updates.',
            'Depending on the agreed service scope, account management may include profile updates, post scheduling, content publishing and basic audience engagement.'
          ]
        },
        {
          heading: 'Social Media Advertising',
          paragraphs: [
            'Paid social media campaigns can help businesses reach selected audiences based on available platform targeting options.',
            'Campaign planning may consider advertising objectives, audience selection, creative materials and budget allocation. Advertising performance is not guaranteed.'
          ]
        },
        {
          heading: 'Build a Consistent Brand Presence',
          paragraphs: [
            'Consistent visual presentation and messaging help customers recognise your business across different social media channels.',
            'Using suitable brand colours, clear descriptions and relevant content can support a more professional online presence.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can discuss your social media goals and help plan suitable content and promotional activities for your business.',
            'Contact our team to discuss the platforms you use, your target audience and your marketing requirements.'
          ]
        }
      ],
      faqs: [
        {
          question: 'Which social media platforms can businesses use?',
          answer:
            'Businesses may use platforms such as Facebook, Instagram, LinkedIn and other channels depending on their target audience and industry.'
        },
        {
          question: 'Can you create social media posts for my business?',
          answer:
            'Social media content may include promotional posts, branded graphics, business updates and service highlights depending on the agreed requirements.'
        },
        {
          question: 'How often should a business post on social media?',
          answer:
            'Posting frequency depends on the platform, audience, content resources and marketing objectives. A consistent and manageable schedule is generally preferable.'
        },
        {
          question: 'Can social media marketing help generate enquiries?',
          answer:
            'Social media marketing can help businesses reach potential customers and encourage enquiries, although results depend on content, audience, campaign strategy and other factors.'
        },
        {
          question: 'Do I need paid advertising for social media marketing?',
          answer:
            'No. Businesses can publish organic content without paid advertising. Paid campaigns are an additional option for reaching selected audiences.'
        }
      ]
    },

    'google-ads-management': {
      metaDescription:
        'Google Ads management services in Dubai to help businesses reach potential customers through targeted search advertising and campaign optimisation.',
      introduction:
        'Marshida provides Google Ads management services to help businesses promote their products and services through Google advertising. We focus on campaign planning, relevant targeting and ongoing optimisation based on your business objectives.',
      sections: [
        {
          heading: 'Professional Google Ads Management in Dubai',
          paragraphs: [
            'Google Ads is an online advertising platform that allows businesses to display paid advertisements across eligible Google advertising networks.',
            'A well-planned campaign can help businesses reach people searching for relevant products and services, direct visitors to suitable landing pages and encourage enquiries.'
          ]
        },
        {
          heading: 'Google Search Advertising',
          paragraphs: [
            'Search advertising allows businesses to display sponsored results for relevant search queries.',
            'Campaign planning involves selecting appropriate keywords, preparing advertisement content and organising campaigns around your products, services and target locations.'
          ],
          bullets: [
            'Keyword research and selection',
            'Search campaign setup',
            'Advertisement copy preparation',
            'Location and audience targeting where available',
            'Relevant landing page selection'
          ]
        },
        {
          heading: 'Campaign Setup and Configuration',
          paragraphs: [
            'A properly structured advertising campaign helps organise advertisements, keywords, budgets and targeting settings.',
            'Campaign configuration depends on your business goals, advertising budget, target audience and the services you want to promote.'
          ]
        },
        {
          heading: 'Google Ads Budget and Bidding',
          paragraphs: [
            'Businesses can set advertising budgets and choose suitable bidding strategies based on their campaign objectives and available options.',
            'Advertising costs depend on factors such as competition, keyword demand, targeting and bidding settings. The budget should be planned according to your business requirements.'
          ]
        },
        {
          heading: 'Campaign Monitoring and Optimisation',
          paragraphs: [
            'Campaign monitoring helps identify which advertisements and keywords are contributing to your marketing objectives.',
            'Depending on the campaign scope, optimisation may include reviewing search terms, adjusting keywords, improving advertisement content and evaluating performance data.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can discuss your advertising goals, target customers and budget to help plan a suitable Google Ads campaign.',
            'Contact our team to discuss your business requirements and online advertising objectives.'
          ]
        }
      ],
      faqs: [
        {
          question: 'What is Google Ads?',
          answer:
            'Google Ads is Google’s online advertising platform. Businesses can use it to display paid advertisements to relevant audiences across supported Google advertising networks.'
        },
        {
          question: 'How much does Google Ads cost?',
          answer:
            'The cost depends on your advertising budget, competition, keywords, bidding strategy and campaign settings. You can plan a budget according to your business requirements.'
        },
        {
          question: 'Can Google Ads help generate business enquiries?',
          answer:
            'Google Ads campaigns can be designed to attract relevant visitors and encourage enquiries, but actual results depend on the campaign, offer, competition and landing page experience.'
        },
        {
          question: 'How long does it take to see Google Ads results?',
          answer:
            'Campaigns can begin serving advertisements after approval and setup, but meaningful performance evaluation requires sufficient campaign data and depends on the advertising objectives.'
        },
        {
          question: 'Can I control my Google Ads budget?',
          answer:
            'Yes. Google Ads provides budget and bidding settings that allow advertisers to manage their campaign spending. Actual costs depend on campaign activity and settings.'
        }
      ]
    },

    'business-setup-services-dubai': {
      metaDescription:
        'Business setup services in Dubai, UAE. Assistance with company formation, business documentation, trade licence applications and related procedures.',
      introduction:
        'Marshida provides business setup assistance in Dubai to help entrepreneurs and businesses navigate company formation procedures and related administrative requirements. We assist with documentation and application preparation based on your business activities and requirements.',
      sections: [
        {
          heading: 'Business Setup Services in Dubai',
          paragraphs: [
            'Starting a business in Dubai involves selecting an appropriate business activity, choosing a suitable company structure and completing the applicable registration and licensing procedures.',
            'Requirements can vary depending on the business activity, licensing authority, jurisdiction and legal structure.'
          ]
        },
        {
          heading: 'Company Formation Assistance',
          paragraphs: [
            'Company formation involves preparing the necessary information and documentation for establishing a business.',
            'Our assistance may include discussing your proposed business activity, organising application information and helping prepare documents required for the relevant procedures.'
          ],
          bullets: [
            'Initial business setup guidance',
            'Business activity information',
            'Company formation documentation',
            'Application preparation assistance',
            'Related administrative support'
          ]
        },
        {
          heading: 'Mainland and Free Zone Business Setup',
          paragraphs: [
            'Businesses in Dubai may consider different licensing jurisdictions, including mainland and free zone options.',
            'The appropriate option depends on factors such as the intended business activity, ownership structure, operational plans and applicable authority requirements. Specific eligibility and licensing conditions should be confirmed with the relevant authority.'
          ]
        },
        {
          heading: 'Trade Licence and Documentation Support',
          paragraphs: [
            'A trade licence is an important part of operating a business in accordance with the applicable licensing requirements.',
            'We can assist with preparing documentation and organising information for new licence applications and related administrative procedures.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can discuss your business plans and help identify the documentation and administrative steps relevant to your proposed setup.',
            'Contact our team to explain your intended business activity and requirements. Final licensing decisions and approvals remain with the relevant government or licensing authority.'
          ]
        }
      ],
      faqs: [
        {
          question: 'How can I start a business in Dubai?',
          answer:
            'The process generally involves selecting a business activity and suitable legal structure, identifying the relevant licensing authority and completing the applicable registration and licensing procedures.'
        },
        {
          question: 'What is the difference between mainland and free zone company setup?',
          answer:
            'Mainland and free zone businesses operate under different licensing frameworks. Their activities, ownership arrangements and operational permissions depend on the relevant authority and applicable regulations.'
        },
        {
          question: 'What documents are needed for business setup?',
          answer:
            'Documents vary according to the business activity, legal structure and licensing authority. The relevant authority can confirm the current requirements for your application.'
        },
        {
          question: 'Can Marshida assist with trade licence applications?',
          answer:
            'Marshida can assist with documentation preparation and related administrative procedures for trade licence applications, subject to the requirements of the relevant authority.'
        },
        {
          question: 'How long does business setup take in Dubai?',
          answer:
            'The timeline depends on the business activity, licensing authority, documentation and required approvals. Processing times can vary between applications.'
        }
      ]
    },

    'local-sponsorship-services': {
      metaDescription:
        'Local sponsorship assistance in Dubai, UAE, with guidance on sponsorship arrangements, business documentation and related administrative procedures.',
      introduction:
        'Marshida provides assistance with local sponsorship arrangements and related business documentation in the UAE. We help businesses understand applicable administrative requirements and organise documentation based on their circumstances.',
      sections: [
        {
          heading: 'Local Sponsorship Services in Dubai',
          paragraphs: [
            'Local sponsorship arrangements may be relevant to certain business structures and activities in the UAE. The applicable requirements depend on the jurisdiction, business activity and current regulations.',
            'Understanding the relevant rules before proceeding can help businesses make informed decisions about their company structure and documentation.'
          ]
        },
        {
          heading: 'Understanding Sponsorship Arrangements',
          paragraphs: [
            'Sponsorship and ownership arrangements can differ depending on the type of business and the applicable legal framework.',
            'Some activities or structures may have specific requirements, while others may permit different ownership arrangements. Businesses should confirm their eligibility and obligations with the relevant licensing authority or a qualified legal adviser.'
          ]
        },
        {
          heading: 'Business Documentation Assistance',
          paragraphs: [
            'Accurate documentation is important when preparing business applications and related administrative procedures.',
            'Our assistance may include organising relevant business information, preparing paperwork and helping clients understand the documents requested by the applicable authority.'
          ],
          bullets: [
            'Business documentation preparation',
            'Organisation of relevant application details',
            'Assistance with administrative paperwork',
            'Guidance on related application procedures'
          ]
        },
        {
          heading: 'Reviewing Your Business Requirements',
          paragraphs: [
            'The appropriate arrangement depends on your proposed business activity, company structure and licensing jurisdiction.',
            'Reviewing these details helps identify the questions and documentation that may need to be addressed before proceeding.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can discuss your business circumstances and assist with relevant documentation and administrative requirements.',
            'Contact our team to explain your requirements. Any sponsorship arrangement must comply with current UAE laws and the requirements of the relevant authority.'
          ]
        }
      ],
      faqs: [
        {
          question: 'What is local sponsorship in the UAE?',
          answer:
            'Local sponsorship is a term used for certain business-related arrangements involving a UAE national or local entity. Its relevance and legal requirements depend on the business activity and applicable regulations.'
        },
        {
          question: 'Does every Dubai business need a local sponsor?',
          answer:
            'No. Requirements depend on the business activity, legal structure and licensing jurisdiction. Some businesses may be eligible for full foreign ownership, while specific activities can have additional conditions.'
        },
        {
          question: 'Can sponsorship requirements differ by business activity?',
          answer:
            'Yes. Applicable requirements can vary according to the activity, legal structure, licensing authority and current UAE regulations.'
        },
        {
          question: 'Can Marshida help with sponsorship documentation?',
          answer:
            'Marshida can assist with organising relevant business documentation and related administrative procedures, depending on your requirements.'
        },
        {
          question: 'Where can I confirm the applicable sponsorship rules?',
          answer:
            'You should confirm the current requirements with the relevant licensing authority or a qualified legal adviser before entering into any arrangement.'
        }
      ]
    },

    'trade-licence-new-renewal': {
      metaDescription:
        'Trade licence new applications and renewal assistance in Dubai, UAE, including business documentation and administrative support.',
      introduction:
        'Marshida provides assistance with new trade licence applications and trade licence renewals in Dubai. We help businesses organise the necessary documentation and understand the administrative procedures involved in maintaining their business licensing requirements.',
      sections: [
        {
          heading: 'Trade Licence Services in Dubai',
          paragraphs: [
            'A trade licence is an important requirement for carrying out business activities in accordance with the applicable UAE licensing regulations.',
            'Businesses need to ensure that their licence details and validity remain aligned with their approved activities and relevant authority requirements.'
          ]
        },
        {
          heading: 'New Trade Licence Applications',
          paragraphs: [
            'Starting a business involves selecting an appropriate activity and completing the registration and licensing procedures required by the relevant authority.',
            'We can assist with organising application information and preparing the documentation needed for a new trade licence application.'
          ],
          bullets: [
            'Business activity information',
            'Application documentation preparation',
            'Organisation of required details',
            'Administrative application assistance'
          ]
        },
        {
          heading: 'Trade Licence Renewal',
          paragraphs: [
            'Trade licence renewal helps businesses maintain their licensing status and continue operating in accordance with applicable requirements.',
            'Renewal procedures and required documents may vary depending on the licensing authority, business activity and company circumstances.'
          ]
        },
        {
          heading: 'Licence Information and Documentation',
          paragraphs: [
            'Accurate business information is important when applying for a new licence or renewing an existing one.',
            'Businesses may need to review licence details, company information and other documents requested by the relevant authority before submitting an application.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can help organise the information and documentation required for new trade licence applications and renewals.',
            'Contact our team to discuss your business activity, licensing jurisdiction and application requirements. Final approval and licence issuance remain with the relevant authority.'
          ]
        }
      ],
      faqs: [
        {
          question: 'What is a trade licence in Dubai?',
          answer:
            'A trade licence is an official authorisation issued by the relevant licensing authority that permits a business to conduct specified activities, subject to applicable conditions.'
        },
        {
          question: 'Can Marshida assist with a new trade licence?',
          answer:
            'Yes. Marshida can assist with organising application information and preparing documentation for new trade licence procedures.'
        },
        {
          question: 'When should I renew my trade licence?',
          answer:
            'Businesses should review their licence expiry date and begin the renewal process in accordance with the timelines and requirements of their licensing authority.'
        },
        {
          question: 'What documents are required for trade licence renewal?',
          answer:
            'Required documents vary depending on the licensing authority and company circumstances. The relevant authority can confirm the current requirements for your business.'
        },
        {
          question: 'How long does trade licence renewal take?',
          answer:
            'Processing times depend on the licensing authority, completeness of the documentation and any additional approvals required.'
        }
      ]
    },

    'tasheel-services': {
      metaDescription:
        'Tasheel services in Dubai, UAE, with assistance for MOHRE labour transactions, work permit applications and employment documentation.',
      introduction:
        'Marshida provides assistance with Tasheel services in Dubai, helping individuals and businesses with labour-related transactions and documentation procedures. We assist with preparing information and organising paperwork for applicable Ministry of Human Resources and Emiratisation (MOHRE) services.',
      sections: [
        {
          heading: 'Tasheel Services in Dubai',
          paragraphs: [
            'Tasheel is associated with services and transactions connected to the UAE Ministry of Human Resources and Emiratisation (MOHRE). These services support employers and employees with various labour-related procedures.',
            'The available transactions and requirements depend on the applicant, employer circumstances and applicable MOHRE rules.'
          ]
        },
        {
          heading: 'Labour and Employment Transactions',
          paragraphs: [
            'Businesses may need assistance with employment-related applications and documentation when hiring staff or managing workforce records.',
            'Depending on eligibility and current procedures, relevant transactions may include work permit applications, employment contract processing and other labour-related requests.'
          ],
          bullets: [
            'Work permit application assistance',
            'Employment contract documentation',
            'Labour-related application preparation',
            'Employee and employer information updates',
            'Administrative transaction support'
          ]
        },
        {
          heading: 'Work Permit and Employment Documentation',
          paragraphs: [
            'Work permit and employment procedures require accurate information and supporting documents.',
            'Preparing the relevant details carefully can help applicants organise their paperwork before submitting a transaction through the appropriate authorised channel.'
          ]
        },
        {
          heading: 'MOHRE Procedures and Requirements',
          paragraphs: [
            'MOHRE procedures and eligibility conditions may vary depending on the transaction type and individual circumstances.',
            'Applicants should ensure that they meet the applicable requirements and provide the information requested by the relevant authority.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can assist with organising documents and preparing information for applicable Tasheel-related transactions.',
            'Contact our team to discuss your requirement. Transaction processing and final decisions are subject to the relevant authority and applicable rules.'
          ]
        }
      ],
      faqs: [
        {
          question: 'What are Tasheel services?',
          answer:
            'Tasheel services are associated with labour-related transactions and procedures connected to the UAE Ministry of Human Resources and Emiratisation (MOHRE).'
        },
        {
          question: 'Can I get assistance with work permit applications?',
          answer:
            'Marshida can assist with preparing information and organising documentation for applicable work permit procedures, subject to the relevant requirements.'
        },
        {
          question: 'What documents are needed for Tasheel transactions?',
          answer:
            'Documents vary depending on the transaction and applicant circumstances. The relevant authority or authorised service channel can confirm the current requirements.'
        },
        {
          question: 'Can employers get help with employment contracts?',
          answer:
            'Employers can seek assistance with organising employment contract information and related documentation for applicable procedures.'
        },
        {
          question: 'Are all Tasheel transactions available to every applicant?',
          answer:
            'No. Availability and eligibility depend on the transaction type, applicant circumstances and applicable MOHRE requirements.'
        }
      ]
    },

    'amer-services': {
      metaDescription:
        'Amer services in Dubai, UAE, with assistance for visa applications, residency renewals, entry permits and related immigration documentation.',
      introduction:
        'Marshida provides assistance with Amer services in Dubai, helping individuals and families organise documentation for applicable immigration and residency transactions. We support clients with application preparation and related administrative procedures.',
      sections: [
        {
          heading: 'Amer Services in Dubai',
          paragraphs: [
            'Amer centres provide authorised channels for various immigration and residency-related transactions connected to the General Directorate of Residency and Foreigners Affairs (GDRFA) in Dubai.',
            'The available services and application requirements depend on the transaction type and the applicant’s circumstances.'
          ]
        },
        {
          heading: 'Visa and Residency Services',
          paragraphs: [
            'Individuals and families may need assistance with different visa and residency procedures while living, working or visiting the UAE.',
            'Depending on eligibility and current regulations, relevant transactions may include:'
          ],
          bullets: [
            'Residence visa application assistance',
            'Residence visa renewal documentation',
            'Entry permit application support',
            'Family and dependent visa procedures',
            'Related immigration documentation'
          ]
        },
        {
          heading: 'Family Visa and Dependent Applications',
          paragraphs: [
            'Residents may wish to sponsor eligible family members or dependants in accordance with applicable UAE immigration requirements.',
            'Application conditions and supporting documents depend on factors such as the sponsor’s circumstances, the relationship and the type of application.'
          ]
        },
        {
          heading: 'Immigration Documentation Assistance',
          paragraphs: [
            'Accurate documentation and applicant information are important when preparing immigration-related applications.',
            'We can help organise the information and paperwork requested for applicable transactions before submission through the relevant authorised channel.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can assist with organising documents and preparing information for applicable Amer-related immigration and residency transactions.',
            'Contact our team to discuss your requirements. Application eligibility, processing and final decisions remain subject to GDRFA and other relevant UAE authority requirements.'
          ]
        }
      ],
      faqs: [
        {
          question: 'What are Amer services in Dubai?',
          answer:
            'Amer services provide authorised channels for various immigration and residency transactions connected to the General Directorate of Residency and Foreigners Affairs (GDRFA) in Dubai.'
        },
        {
          question: 'Can I get assistance with residence visa renewal?',
          answer:
            'Marshida can assist with organising information and documentation for applicable residence visa renewal procedures, subject to current eligibility requirements.'
        },
        {
          question: 'Can Amer services help with family visas?',
          answer:
            'Eligible residents may apply for family or dependent visas through the applicable immigration procedures. Requirements depend on the sponsor and applicant circumstances.'
        },
        {
          question: 'What documents are required for Amer transactions?',
          answer:
            'Required documents vary by transaction type and applicant circumstances. The relevant authorised channel can confirm the current requirements.'
        },
        {
          question: 'Does Marshida guarantee visa approval?',
          answer:
            'No. Marshida can assist with administrative preparation, but visa eligibility and approval decisions are made by the relevant UAE immigration authorities.'
        }
      ]
    },

    'medical-typing-services': {
      metaDescription:
        'Medical typing services in Dubai, UAE, with assistance for medical fitness applications, healthcare forms and related documentation.',
      introduction:
        'Marshida provides medical typing services in Dubai to help individuals organise healthcare-related applications and documentation. We assist with preparing information for applicable medical fitness procedures, forms and other administrative requirements.',
      sections: [
        {
          heading: 'Medical Typing Services in Dubai',
          paragraphs: [
            'Medical typing involves preparing and organising information for healthcare-related applications and administrative procedures.',
            'Accurate personal details and supporting information are important when completing medical forms and submitting related applications.'
          ]
        },
        {
          heading: 'Medical Fitness Application Assistance',
          paragraphs: [
            'Certain UAE residency and employment procedures may involve medical fitness examinations through approved healthcare facilities.',
            'We can assist with preparing the relevant application information and organising documents for applicable medical fitness procedures.'
          ],
          bullets: [
            'Medical fitness application assistance',
            'Personal information and form preparation',
            'Supporting document organisation',
            'Related administrative paperwork'
          ]
        },
        {
          heading: 'Healthcare Forms and Documentation',
          paragraphs: [
            'Healthcare-related procedures may require forms containing personal details and other supporting information.',
            'Careful preparation helps ensure that the information entered into the relevant forms is clear and consistent with the documents provided.'
          ]
        },
        {
          heading: 'Medical Appointment and Application Information',
          paragraphs: [
            'Applicants may need to provide accurate information when arranging appointments or completing healthcare-related administrative procedures.',
            'The applicable requirements depend on the service, healthcare provider and relevant authority.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can help prepare medical application information and organise relevant documentation for applicable administrative procedures.',
            'Contact our team to discuss your requirements. Medical examinations, clinical decisions and approvals are handled by the authorised healthcare providers and relevant authorities.'
          ]
        }
      ],
      faqs: [
        {
          question: 'What are medical typing services?',
          answer:
            'Medical typing services involve preparing and organising information for healthcare-related forms, applications and administrative documentation.'
        },
        {
          question: 'Can you assist with medical fitness applications?',
          answer:
            'Marshida can assist with preparing information and organising documents for applicable medical fitness application procedures.'
        },
        {
          question: 'What documents may be needed for medical typing?',
          answer:
            'Requirements vary depending on the application. Applicants may be asked for identification details, application information and other supporting documents.'
        },
        {
          question: 'Can you arrange a medical fitness examination?',
          answer:
            'Marshida can discuss the relevant administrative process, but medical examinations are conducted by authorised healthcare facilities.'
        },
        {
          question: 'Does medical typing include medical advice?',
          answer:
            'No. Medical typing is an administrative service and does not include medical diagnosis, treatment or professional medical advice.'
        }
      ]
    },

    'emirates-id-typing-services': {
      metaDescription:
        'Emirates ID typing services in Dubai, UAE, with assistance for new applications, renewals, replacement requests and related documentation.',
      introduction:
        'Marshida provides Emirates ID typing services in Dubai to help individuals prepare information and documentation for applicable Emirates ID procedures. We assist with organising application details for new applications, renewals and replacement requests.',
      sections: [
        {
          heading: 'Emirates ID Typing Services in Dubai',
          paragraphs: [
            'The Emirates ID is an official identity card issued by the Federal Authority for Identity, Citizenship, Customs and Port Security (ICP) in the UAE.',
            'Applicants need to provide accurate personal information and supporting documents when completing applicable identity card procedures.'
          ]
        },
        {
          heading: 'New Emirates ID Applications',
          paragraphs: [
            'Individuals who need an Emirates ID may have to complete an application as part of the relevant residency or identity registration procedure.',
            'We can assist with preparing application information and organising the documents requested for the applicable process.'
          ],
          bullets: [
            'New Emirates ID application assistance',
            'Personal information preparation',
            'Supporting document organisation',
            'Application detail review'
          ]
        },
        {
          heading: 'Emirates ID Renewal Assistance',
          paragraphs: [
            'Emirates ID renewal procedures are subject to the applicant’s identity and residency circumstances.',
            'Preparing accurate information and checking the documents requested by the relevant authority can help applicants organise their renewal application.'
          ]
        },
        {
          heading: 'Lost, Damaged or Replacement ID Requests',
          paragraphs: [
            'Individuals may need to request a replacement Emirates ID if their card is lost, damaged or requires replacement under applicable procedures.',
            'The required information and supporting documents depend on the type of request and the applicant’s circumstances.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can help prepare application information and organise documentation for applicable Emirates ID procedures.',
            'Contact our team to discuss your requirements. Card issuance, eligibility and final application decisions remain with ICP and the relevant UAE authorities.'
          ]
        }
      ],
      faqs: [
        {
          question: 'What is an Emirates ID?',
          answer:
            'The Emirates ID is an official identity card issued by the Federal Authority for Identity, Citizenship, Customs and Port Security (ICP) in the UAE.'
        },
        {
          question: 'Can you assist with a new Emirates ID application?',
          answer:
            'Marshida can assist with preparing application information and organising supporting documents for applicable new Emirates ID procedures.'
        },
        {
          question: 'Can I get help with Emirates ID renewal?',
          answer:
            'Yes. We can assist with organising information and documentation for applicable Emirates ID renewal procedures.'
        },
        {
          question: 'What should I do if my Emirates ID is lost?',
          answer:
            'You should follow the applicable ICP replacement procedure. The authority can confirm the current requirements and any supporting documents needed.'
        },
        {
          question: 'Does Marshida issue Emirates ID cards?',
          answer:
            'No. Emirates ID cards are issued by ICP. Marshida provides administrative typing and application preparation assistance.'
        }
      ]
    },

    'health-insurance-services': {
      metaDescription:
        'Health insurance services in Dubai, UAE, with assistance for medical insurance applications, policy renewals and related documentation.',
      introduction:
        'Marshida provides health insurance assistance in Dubai to help individuals and businesses with medical insurance applications, policy renewals and related documentation. We help clients organise their information and understand the administrative steps involved.',
      sections: [
        {
          heading: 'Health Insurance Services in Dubai',
          paragraphs: [
            'Health insurance helps individuals access eligible healthcare services according to the coverage and conditions of their insurance policy.',
            'In Dubai, health insurance requirements can vary depending on the individual, employer, residency circumstances and applicable regulations.'
          ]
        },
        {
          heading: 'Medical Insurance Application Assistance',
          paragraphs: [
            'Applying for health insurance may involve providing personal details, identification documents and other information requested by the insurance provider.',
            'We can assist with organising the relevant information and documentation for applicable insurance application procedures.'
          ],
          bullets: [
            'Individual medical insurance application assistance',
            'Family insurance documentation support',
            'Employee insurance paperwork assistance',
            'Application information organisation'
          ]
        },
        {
          heading: 'Health Insurance Policy Renewal',
          paragraphs: [
            'Insurance policies have specific validity periods and renewal conditions. Reviewing policy information before expiry can help individuals and businesses plan their renewal requirements.',
            'We can assist with organising renewal information and related administrative documentation.'
          ]
        },
        {
          heading: 'Health Insurance for Individuals and Businesses',
          paragraphs: [
            'Individuals, families and employers may have different health insurance needs depending on their circumstances and applicable requirements.',
            'Coverage, benefits, exclusions, premiums and eligibility are determined by the insurance provider and the selected policy.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can assist with administrative documentation and application preparation related to health insurance requirements.',
            'Contact our team to discuss your requirements. Policy recommendations, underwriting decisions and insurance coverage are subject to the insurer and applicable regulations.'
          ]
        }
      ],
      faqs: [
        {
          question: 'Is health insurance required in Dubai?',
          answer:
            'Health insurance requirements apply in Dubai under the relevant regulations. The specific obligations depend on the individual’s circumstances and applicable rules.'
        },
        {
          question: 'Can you assist with health insurance applications?',
          answer:
            'Marshida can assist with organising information and documentation for applicable health insurance application procedures.'
        },
        {
          question: 'Can I get assistance with policy renewal?',
          answer:
            'Yes. We can help organise renewal-related information and documentation, subject to the insurance provider’s requirements.'
        },
        {
          question: 'What documents are needed for health insurance?',
          answer:
            'Requirements vary by insurer and policy type. Applicants may be asked for identification details and other supporting information.'
        },
        {
          question: 'Does Marshida provide medical treatment or insurance coverage?',
          answer:
            'No. Marshida provides administrative assistance. Medical treatment is provided by healthcare professionals, while insurance coverage is provided by the selected insurer.'
        }
      ]
    },

    'dubai-municipality-services': {
      metaDescription:
        'Dubai Municipality services assistance for applications, permits, approvals and related documentation for individuals and businesses.',
      introduction:
        'Marshida provides assistance with Dubai Municipality services, helping individuals and businesses organise information and documentation for applicable municipal procedures. We support clients with administrative preparation for relevant applications and transactions.',
      sections: [
        {
          heading: 'Dubai Municipality Services',
          paragraphs: [
            'Dubai Municipality provides a range of municipal services and digital transactions for residents, businesses and property-related activities.',
            'The applicable procedures depend on the type of service, applicant circumstances and the relevant municipal requirements.'
          ]
        },
        {
          heading: 'Municipal Applications and Permits',
          paragraphs: [
            'Some business and individual activities may require municipal applications, permits or approvals.',
            'We can assist with organising the information and supporting documentation requested for applicable municipal procedures.'
          ],
          bullets: [
            'Application information preparation',
            'Permit documentation assistance',
            'Supporting document organisation',
            'Administrative transaction support'
          ]
        },
        {
          heading: 'Business and Establishment Requirements',
          paragraphs: [
            'Certain business activities may involve municipal requirements relating to premises, operations or other regulated matters.',
            'The applicable conditions depend on the business activity and the relevant Dubai Municipality procedures. Applicants should confirm the requirements with the municipality.'
          ]
        },
        {
          heading: 'Municipal Documentation Assistance',
          paragraphs: [
            'Clear and accurate documentation helps applicants organise their information before submitting municipal applications.',
            'Our assistance focuses on preparing paperwork and arranging the relevant details for the applicable administrative process.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can help individuals and businesses prepare information and organise documentation for applicable Dubai Municipality transactions.',
            'Contact our team to explain your requirements. Permits, inspections, approvals and final decisions are handled by Dubai Municipality and the relevant authorities.'
          ]
        }
      ],
      faqs: [
        {
          question: 'What services does Dubai Municipality provide?',
          answer:
            'Dubai Municipality provides various municipal services relating to public health, environment, buildings, business activities and other municipal functions.'
        },
        {
          question: 'Can you assist with Dubai Municipality applications?',
          answer:
            'Marshida can assist with organising application information and supporting documents for applicable municipal procedures.'
        },
        {
          question: 'Are municipal permits required for every business?',
          answer:
            'No. Requirements depend on the business activity, premises and applicable municipal regulations.'
        },
        {
          question: 'What documents are required for municipal applications?',
          answer:
            'Required documents vary according to the transaction and applicant circumstances. Dubai Municipality can confirm the current requirements.'
        },
        {
          question: 'Does Marshida issue municipal permits or approvals?',
          answer:
            'No. Marshida provides administrative assistance. Permits and approvals are issued by Dubai Municipality or the relevant authority.'
        }
      ]
    },

    'rta-services-dubai': {
      metaDescription:
        'RTA services in Dubai, UAE, with assistance for vehicle registration, driving licence procedures, traffic fine enquiries and related documentation.',
      introduction:
        'Marshida provides assistance with Roads and Transport Authority (RTA) services in Dubai. We help individuals and businesses organise information and documentation for applicable vehicle, driving licence and traffic-related transactions.',
      sections: [
        {
          heading: 'RTA Services in Dubai',
          paragraphs: [
            'The Roads and Transport Authority (RTA) manages various transport-related services and transactions in Dubai.',
            'These services cover areas such as vehicle registration, driving licences, public transport and traffic-related procedures.'
          ]
        },
        {
          heading: 'Vehicle Registration and Renewal',
          paragraphs: [
            'Vehicle owners need to follow the applicable registration and renewal procedures to maintain valid vehicle registration.',
            'We can assist with organising the information and documents requested for applicable vehicle registration transactions.'
          ],
          bullets: [
            'Vehicle registration application assistance',
            'Vehicle registration renewal documentation',
            'Vehicle-related administrative support',
            'Information preparation for applicable transactions'
          ]
        },
        {
          heading: 'Driving Licence Services',
          paragraphs: [
            'Driving licence procedures may include applications, renewals and other transactions depending on the applicant’s circumstances.',
            'The eligibility conditions and required documents vary according to the type of transaction and applicable RTA rules.'
          ]
        },
        {
          heading: 'Traffic Fine Enquiries and Related Transactions',
          paragraphs: [
            'Vehicle owners and drivers may need to review traffic fines and other vehicle-related information through the applicable official channels.',
            'We can assist with understanding the administrative steps and organising relevant information for supported transactions.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Marshida can help organise documents and prepare information for applicable RTA-related administrative procedures.',
            'Contact our team to discuss your requirements. Eligibility, transaction processing and final decisions remain subject to RTA rules and the relevant authorities.'
          ]
        }
      ],
      faqs: [
        {
          question: 'What does RTA stand for in Dubai?',
          answer:
            'RTA stands for Roads and Transport Authority, the government authority responsible for various transport-related services in Dubai.'
        },
        {
          question: 'Can you assist with vehicle registration renewal?',
          answer:
            'Marshida can assist with organising information and documentation for applicable vehicle registration renewal procedures.'
        },
        {
          question: 'Can I get assistance with driving licence procedures?',
          answer:
            'We can help organise information and documents for applicable driving licence transactions, subject to RTA requirements.'
        },
        {
          question: 'Where can I check Dubai traffic fines?',
          answer:
            'Traffic fines can be checked through the official RTA and other authorised UAE government channels, depending on the fine and vehicle details.'
        },
        {
          question: 'Does Marshida issue driving licences or vehicle registrations?',
          answer:
            'No. Driving licences and vehicle registrations are issued by the relevant authorities. Marshida provides administrative assistance with applicable procedures.'
        }
      ]
    },
    'dubai-police-e-services': {
      metaDescription:
        'Dubai Police e-services assistance for police clearance certificates, traffic fine enquiries, accident reports and related online procedures.',

      introduction:
        'Get assistance with Dubai Police online services in the UAE. Marshida Internet Services helps individuals and businesses understand available e-services, organize required information and prepare documents for related police transactions.',

      sections: [
        {
          heading: 'Dubai Police Online Services',
          paragraphs: [
            'Dubai Police provides various digital services that allow residents, visitors and businesses to access police-related information and complete eligible transactions through official online channels.',
            'Marshida assists customers with understanding available services, preparing information and organizing documents required for relevant applications.'
          ]
        },
        {
          heading: 'Police Clearance Certificate Assistance',
          paragraphs: [
            'A Police Clearance Certificate may be required for employment, immigration, education or other official purposes.',
            'We can assist with understanding the application process and preparing the information and supporting documents that may be requested through the official Dubai Police channels.'
          ]
        },
        {
          heading: 'Traffic Fine Enquiries',
          paragraphs: [
            'Customers may need assistance accessing traffic fine information and understanding the available enquiry and payment procedures.',
            'We help customers identify the relevant online service and organize the information needed to make an enquiry through the appropriate official channels.'
          ]
        },
        {
          heading: 'Accident Reports and Related Services',
          paragraphs: [
            'Dubai Police provides online services related to certain traffic accident reports and other police transactions.',
            'Marshida can assist with understanding the available procedures and preparing relevant information for eligible requests.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Our team provides administrative assistance with navigating available Dubai Police e-services and organizing application information.',
            'The availability, eligibility and approval of police services are determined by Dubai Police and the relevant authorities.'
          ],
          bullets: [
            'Guidance on available Dubai Police online services',
            'Police Clearance Certificate application assistance',
            'Traffic fine enquiry assistance',
            'Accident report request guidance',
            'Document and application information support'
          ]
        }
      ],

      faqs: [
        {
          question: 'What are Dubai Police e-services?',
          answer:
            'Dubai Police e-services are online services that allow eligible users to access police-related information and complete certain transactions digitally.'
        },
        {
          question: 'Can Marshida assist with a Police Clearance Certificate?',
          answer:
            'Yes. Marshida can assist with understanding the application process and preparing the required information. The certificate is issued by the relevant police authority.'
        },
        {
          question: 'Can I enquire about traffic fines?',
          answer:
            'Yes. Traffic fine information can be accessed through the appropriate official Dubai Police or other authorized government channels.'
        },
        {
          question: 'Can I request a traffic accident report online?',
          answer:
            'Certain accident report services may be available online, depending on the circumstances and the applicable authority procedures.'
        },
        {
          question: 'Does Marshida issue police certificates or approve police requests?',
          answer:
            'No. Marshida provides administrative assistance. Certificates, reports and official approvals are issued by the relevant government authorities.'
        }
      ]
    },

    'certificate-attestation-services': {
      metaDescription:
        'Certificate attestation services in Dubai for educational, personal and commercial documents, with assistance preparing paperwork and completing attestation procedures.',

      introduction:
        'Marshida Internet Services provides certificate attestation assistance in Dubai for educational, personal and commercial documents. We help customers understand the applicable procedures, organize their paperwork and prepare documents for the relevant authorities.',

      sections: [
        {
          heading: 'Certificate Attestation Services in Dubai',
          paragraphs: [
            'Certificate attestation is a process used to verify the authenticity of documents for official use in the UAE or another country.',
            'The required procedure depends on the document type, country of origin and purpose for which the certificate will be used.'
          ]
        },
        {
          heading: 'Educational Certificate Attestation',
          paragraphs: [
            'Educational certificates may require attestation for employment, higher education, professional purposes or other official requirements.',
            'We assist with understanding the applicable steps and preparing educational documents for the relevant verification and attestation process.'
          ]
        },
        {
          heading: 'Personal Document Attestation',
          paragraphs: [
            'Personal documents such as birth certificates, marriage certificates and other civil documents may require attestation for residency, family or administrative procedures.',
            'Our team can help identify the documentation requirements based on the intended use of the documents.'
          ]
        },
        {
          heading: 'Commercial Document Attestation',
          paragraphs: [
            'Businesses may need commercial document attestation for company operations, business transactions and official procedures.',
            'We assist with organizing relevant commercial paperwork and understanding the applicable attestation requirements.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Our team helps customers understand the document attestation process and prepare paperwork for submission to the appropriate authorities.',
            'Attestation requirements and processing decisions depend on the issuing country, document type and relevant government authorities.'
          ],
          bullets: [
            'Educational certificate attestation assistance',
            'Personal document attestation guidance',
            'Commercial document attestation assistance',
            'Document checking and preparation',
            'Guidance on applicable attestation procedures'
          ]
        }
      ],

      faqs: [
        {
          question: 'What is certificate attestation?',
          answer:
            'Certificate attestation is a verification process used to authenticate documents for official use. The required steps depend on the document and the country where it was issued.'
        },
        {
          question: 'Which documents may require attestation?',
          answer:
            'Educational certificates, birth certificates, marriage certificates and certain commercial documents may require attestation, depending on their intended use.'
        },
        {
          question: 'Can Marshida assist with educational certificate attestation?',
          answer:
            'Yes. Marshida can assist with understanding the applicable procedures and preparing educational documents for the relevant attestation process.'
        },
        {
          question: 'How long does certificate attestation take?',
          answer:
            'Processing time varies depending on the document type, issuing country, required verification stages and the authorities involved.'
        },
        {
          question: 'Does Marshida issue attested certificates?',
          answer:
            'No. Marshida provides administrative assistance. Official verification and attestation are completed by the relevant authorized authorities.'
        }
      ]
    },
    'arabic-english-letter-typing': {
      metaDescription:
        'Professional Arabic and English letter typing services in Dubai for business letters, official correspondence, application letters and general documentation.',

      introduction:
        'Marshida Internet Services offers professional Arabic and English letter typing services in Dubai. We help individuals and businesses prepare well-formatted letters, official correspondence and application documents in both languages.',

      sections: [
        {
          heading: 'Professional Arabic and English Letter Typing',
          paragraphs: [
            'Clear and professionally formatted letters are important for business communication, official applications and everyday administrative requirements.',
            'Our typing assistance covers Arabic and English documents, with attention to spelling, layout, formatting and presentation.'
          ]
        },
        {
          heading: 'Business Letters and Official Correspondence',
          paragraphs: [
            'Businesses often need professionally prepared letters for customers, suppliers, employees and government-related communication.',
            'We can assist with typing business correspondence, request letters, confirmation letters and other general business documents based on the information provided.'
          ]
        },
        {
          heading: 'Application and Request Letters',
          paragraphs: [
            'Individuals may need application letters, request letters or supporting correspondence for different administrative purposes.',
            'We help organize the supplied information into a clear and properly formatted document suitable for the intended purpose.'
          ]
        },
        {
          heading: 'Arabic and English Document Formatting',
          paragraphs: [
            'Arabic and English documents require appropriate text alignment, spacing and formatting to ensure readability.',
            'Our typing services focus on presenting documents clearly in the requested language and format.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Share your text or document requirements with our team. We can assist with typing, formatting and preparing the final document for your review.',
            'Customers should verify the accuracy of names, dates, reference numbers and official details before using or submitting any document.'
          ],
          bullets: [
            'Arabic letter typing',
            'English letter typing',
            'Business and official correspondence',
            'Application and request letters',
            'Document formatting and presentation'
          ]
        }
      ],

      faqs: [
        {
          question: 'Do you provide both Arabic and English letter typing?',
          answer:
            'Yes. Marshida provides typing assistance for letters and general documents in both Arabic and English.'
        },
        {
          question: 'Can you prepare business letters?',
          answer:
            'Yes. We can assist with typing and formatting general business correspondence using the information and instructions provided by the customer.'
        },
        {
          question: 'Can you type application and request letters?',
          answer:
            'Yes. We can assist with preparing and formatting application letters, request letters and other general correspondence.'
        },
        {
          question: 'Can I provide my own letter content?',
          answer:
            'Yes. You can provide the text or key information, and our team can assist with typing and formatting it.'
        },
        {
          question: 'Can you guarantee acceptance of an official letter?',
          answer:
            'No. Marshida provides typing and formatting assistance. Acceptance depends on the receiving organization and its requirements.'
        }
      ]
    },
    'photocopy-services': {
      metaDescription:
        'Reliable photocopy services in Dubai for personal, business and official documents, including black-and-white and colour photocopying.',

      introduction:
        'Marshida Internet Services provides convenient photocopy services in Dubai for individuals, students and businesses. We assist with duplicating documents clearly for personal, professional and administrative requirements.',

      sections: [
        {
          heading: 'Professional Photocopy Services in Dubai',
          paragraphs: [
            'Photocopying is a convenient way to create additional copies of important documents for everyday use, office records and administrative submissions.',
            'Marshida provides photocopy assistance for a range of personal and business documents, with attention to clear and readable results.'
          ]
        },
        {
          heading: 'Black-and-White and Colour Photocopying',
          paragraphs: [
            'Different documents may require different copying formats. Black-and-white copies are suitable for many standard text documents, while colour copies can help preserve charts, images and coloured information.',
            'Customers can request the appropriate format based on their document requirements and intended use.'
          ]
        },
        {
          heading: 'Personal and Business Document Copies',
          paragraphs: [
            'We assist with photocopying common documents such as forms, letters, certificates, identification documents and business paperwork.',
            'Customers should check whether the receiving organization requires original documents, certified copies or a specific copying format.'
          ]
        },
        {
          heading: 'Document Preparation and Copy Quality',
          paragraphs: [
            'Proper document placement and readable print quality help ensure that important information is reproduced clearly.',
            'Our photocopy assistance focuses on producing neat copies suitable for the requested purpose.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Bring your documents to our team and let us know the number and type of copies required. We can assist with the requested photocopying format, subject to document size and service availability.'
          ],
          bullets: [
            'Black-and-white photocopying',
            'Colour photocopying',
            'Personal document photocopies',
            'Business and office document copies',
            'Forms, letters and certificate copies'
          ]
        }
      ],

      faqs: [
        {
          question: 'Do you provide black-and-white photocopying?',
          answer:
            'Yes. Black-and-white photocopying is available for suitable personal and business documents.'
        },
        {
          question: 'Can I get colour photocopies?',
          answer:
            'Yes. Colour photocopying can be requested for documents containing images, charts or coloured information, subject to service availability.'
        },
        {
          question: 'Can you photocopy certificates and identification documents?',
          answer:
            'We can assist with copying suitable documents. Please check whether the receiving authority requires an original, certified copy or a specific document format.'
        },
        {
          question: 'Can I request multiple copies?',
          answer:
            'Yes. You can specify the number of copies required when requesting the service.'
        },
        {
          question: 'Are photocopies considered certified copies?',
          answer:
            'No. Ordinary photocopies are not certified copies. Certification must be completed by an authorized person or authority where required.'
        }
      ]
    },
    'document-lamination-services': {
      metaDescription:
        'Professional document lamination services in Dubai to protect certificates, ID cards, photographs and important documents.',

      introduction:
        'Marshida Internet Services provides document lamination services in Dubai to help protect important documents and printed materials. We assist customers with suitable lamination options for personal, educational and business documents.',

      sections: [
        {
          heading: 'Professional Document Lamination in Dubai',
          paragraphs: [
            'Lamination adds a protective plastic layer to suitable documents and printed materials. It can help protect them from dust, moisture, stains and everyday handling.',
            'It is commonly used for documents that need additional protection or a neat, durable finish.'
          ]
        },
        {
          heading: 'Certificate and Important Document Lamination',
          paragraphs: [
            'Customers may request lamination for selected certificates, notices, reference documents and other printed materials.',
            'Before laminating an original certificate or official document, check whether the receiving authority requires the document to remain unlaminated.'
          ]
        },
        {
          heading: 'ID Cards and Photographs',
          paragraphs: [
            'Suitable identification cards, photographs and printed cards may be laminated to provide an additional protective covering.',
            'The appropriate lamination option depends on the material, size and intended use of the item.'
          ]
        },
        {
          heading: 'Lamination Sizes and Finishing',
          paragraphs: [
            'Different documents require different sizes and finishing options. Selecting a suitable size helps provide a clean appearance and proper edge coverage.',
            'Customers can discuss their document dimensions and preferred finish with our team before processing.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Our team can help identify a suitable lamination option based on the document or printed material you bring in.',
            'We recommend checking document restrictions before laminating originals that may need future verification or official handling.'
          ],
          bullets: [
            'Certificate and document lamination',
            'Photograph lamination',
            'Suitable card lamination',
            'Different document sizes',
            'Protective finishing for printed materials'
          ]
        }
      ],

      faqs: [
        {
          question: 'What is document lamination?',
          answer:
            'Document lamination involves covering suitable printed materials with a protective plastic layer to help protect them from everyday wear, dust and moisture.'
        },
        {
          question: 'Can certificates be laminated?',
          answer:
            'Some certificates can be laminated, but customers should first confirm whether the organization that issued or receives the certificate requires the original document to remain unlaminated.'
        },
        {
          question: 'Can photographs be laminated?',
          answer:
            'Yes. Suitable photographs can be laminated, depending on their size and material.'
        },
        {
          question: 'Are different lamination sizes available?',
          answer:
            'Lamination options depend on the document dimensions and available materials. Contact our team to discuss your requirements.'
        },
        {
          question: 'Does lamination make a document waterproof?',
          answer:
            'Lamination can provide protection against limited moisture exposure, but it does not necessarily make a document completely waterproof.'
        }
      ]
    },
    'book-binding-services': {
      metaDescription:
        'Professional book binding services in Dubai for reports, presentations, projects, manuals and important documents, with neat and durable finishing.',

      introduction:
        'Marshida Internet Services provides book binding services in Dubai for students, professionals and businesses. We help prepare reports, projects, presentations and other documents with neat and durable binding options.',

      sections: [
        {
          heading: 'Professional Book Binding Services in Dubai',
          paragraphs: [
            'Book binding helps organize loose pages into a neat and convenient document. It is useful for reports, academic projects, business presentations, manuals and other printed materials.',
            'A suitable binding finish improves document presentation and makes pages easier to handle and store.'
          ]
        },
        {
          heading: 'Project and Report Binding',
          paragraphs: [
            'Students and professionals often need neatly bound projects, assignments, reports and research documents.',
            'We assist with preparing printed documents for binding, helping create a clean and organized final presentation.'
          ]
        },
        {
          heading: 'Business Documents and Presentations',
          paragraphs: [
            'Businesses may require bound proposals, training materials, company reports, manuals and presentation documents.',
            'Professional binding helps keep these materials organized for meetings, internal use and document storage.'
          ]
        },
        {
          heading: 'Binding Options and Finishing',
          paragraphs: [
            'The appropriate binding method depends on the number of pages, paper size, document purpose and preferred appearance.',
            'Customers can discuss available binding options and finishing requirements with our team before placing an order.'
          ]
        },
        {
          heading: 'How Marshida Can Assist',
          paragraphs: [
            'Bring your printed pages or discuss your printing and binding requirements with our team. We can help identify a suitable option based on the document and available services.'
          ],
          bullets: [
            'Student project and assignment binding',
            'Business report binding',
            'Presentation and proposal binding',
            'Manual and document binding',
            'Neat document finishing'
          ]
        }
      ],

      faqs: [
        {
          question: 'What types of documents can be bound?',
          answer:
            'Suitable documents include student projects, reports, presentations, proposals, manuals and other printed materials.'
        },
        {
          question: 'Do you provide binding for student projects?',
          answer:
            'Yes. We assist with binding suitable academic projects, assignments and reports.'
        },
        {
          question: 'Can business reports and presentations be bound?',
          answer:
            'Yes. We can assist with binding business reports, proposals, manuals and presentation documents.'
        },
        {
          question: 'Are different binding options available?',
          answer:
            'Available options depend on document size, page count, materials and finishing requirements. Contact our team to discuss your preferred option.'
        },
        {
          question: 'Can I bring my own printed pages?',
          answer:
            'Yes. You can bring your printed pages and discuss the required binding format with our team.'
        }
      ]
    },
  };

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const slug = params.get('slug');

      this.service = this.servicesData.services.find(
        item => item.slug === slug
      ) ?? null;

      if (!this.service || !slug) {
        this.pageContent = null;

        this.titleService.setTitle(
          'Service Not Found | Marshida'
        );

        this.metaService.updateTag({
          name: 'robots',
          content: 'noindex, follow'
        });

        return;
      }

      this.pageContent = this.serviceContent[slug] ?? null;

      this.updateSeoMetadata(slug);

    });

  }

  private updateSeoMetadata(slug: string): void {

    const pageTitle =
      `${this.service.title} in Dubai, UAE | Marshida`;

    const pageDescription =
      this.pageContent?.metaDescription ??
      this.service.description.substring(0, 155);

    const pageUrl =
      `https://marshidanet.com/services/${slug}`;

    const socialImage =
      'https://marshidanet.com/images/og-marshida.png';

    this.titleService.setTitle(pageTitle);

    this.metaService.updateTag({
      name: 'description',
      content: pageDescription
    });

    this.metaService.updateTag({
      name: 'robots',
      content: 'index, follow'
    });

    let canonical = this.document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }

    canonical.href = pageUrl;

    this.metaService.updateTag({
      property: 'og:type',
      content: 'website'
    });

    this.metaService.updateTag({
      property: 'og:title',
      content: pageTitle
    });

    this.metaService.updateTag({
      property: 'og:description',
      content: pageDescription
    });

    this.metaService.updateTag({
      property: 'og:url',
      content: pageUrl
    });

    this.metaService.updateTag({
      property: 'og:image',
      content: socialImage
    });

    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image'
    });

    this.metaService.updateTag({
      name: 'twitter:title',
      content: pageTitle
    });

    this.metaService.updateTag({
      name: 'twitter:description',
      content: pageDescription
    });

    this.metaService.updateTag({
      name: 'twitter:image',
      content: socialImage
    });

    // FAQ Structured Data
    if (this.pageContent?.faqs?.length) {

      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: this.pageContent.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      };

      let script = this.document.querySelector(
        'script[type="application/ld+json"][data-page-faq]'
      ) as HTMLScriptElement | null;

      if (!script) {
        script = this.document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-page-faq', 'true');
        this.document.head.appendChild(script);
      }

      script.textContent = JSON.stringify(faqSchema);

    }

  }


}
