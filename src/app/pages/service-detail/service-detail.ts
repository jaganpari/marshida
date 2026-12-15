
import { Component, OnInit, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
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
  private document = inject(DOCUMENT);

  private servicesData = new Services();

  service: any;

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const slug = params.get('slug');

      this.service = this.servicesData.services.find(
        item => item.slug === slug
      );

      if (!this.service) {
        this.titleService.setTitle(
          'Service Not Found | Marshida'
        );

        this.metaService.updateTag({
          name: 'robots',
          content: 'noindex, follow'
        });

        return;
      }

      this.updateSeoMetadata(slug!);

    });

  }

  private updateSeoMetadata(slug: string): void {

    const pageTitle =
      `${this.service.title} in Dubai, UAE | Marshida`;

    const pageDescription =
      this.service.description.length > 155
        ? this.service.description.substring(0, 152) + '...'
        : this.service.description;

    const pageUrl =
      `https://marshidanet.com/services/${slug}`;

    const socialImage =
      'https://marshidanet.com/images/og-marshida.png';

    // Browser title
    this.titleService.setTitle(pageTitle);

    // Meta description
    this.metaService.updateTag({
      name: 'description',
      content: pageDescription
    });

    // Robots
    this.metaService.updateTag({
      name: 'robots',
      content: 'index, follow'
    });

    // Canonical URL
    let canonical = this.document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }

    canonical.href = pageUrl;

    // Open Graph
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

    // Twitter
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

  }

}
