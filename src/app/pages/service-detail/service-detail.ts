
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

import { Services } from '../../components/services/services';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  templateUrl: './service-detail.html'
})
export class ServiceDetail implements OnInit {

  private route = inject(ActivatedRoute);
  private titleService = inject(Title);
  private metaService = inject(Meta);

  private servicesData = new Services();

  service: any;

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');

    this.service = this.servicesData.services.find(
      item => item.slug === slug
    );

    if (!this.service) {
      return;
    }

    const pageTitle = `${this.service.title} in Dubai, UAE | Marshida`;
    const pageDescription =
      `${this.service.description} Contact Marshida Internet Services LLC in Dubai for assistance.`;

    const pageUrl = `https://marshidanet.com/services/${slug}`;

    this.titleService.setTitle(pageTitle);

    this.metaService.updateTag({
      name: 'description',
      content: pageDescription
    });

    this.metaService.updateTag({
      name: 'robots',
      content: 'index, follow'
    });

    this.metaService.updateTag({
      rel: 'canonical',
      href: pageUrl
    });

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
  }
}
