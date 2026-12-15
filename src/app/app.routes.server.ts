
import { RenderMode, ServerRoute } from '@angular/ssr';
import { Services } from './components/services/services';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'services/:slug',
    renderMode: RenderMode.Prerender,

    getPrerenderParams: async () => {
      const servicesData = new Services();

      return servicesData.services.map(service => ({
        slug: service.slug
      }));
    }
  },
  {
    path: '**',
    renderMode: RenderMode.Server
  }
];
