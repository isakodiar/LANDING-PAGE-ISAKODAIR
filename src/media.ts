import type { ServiceId } from './data';
export type PortfolioMedia = { title: string; type: 'video' | 'image'; src: string; poster: string; description: string };
const cdn = 'https://res.cloudinary.com/jfum298a';
const photo = (version: string, id: string, ext: string) => cdn + '/image/upload/c_fill,w_680,h_850,q_auto,f_auto/' + version + '/' + id + '.' + ext;
const clip = (version: string, id: string, width = 900) => cdn + '/video/upload/c_limit,w_' + width + '/q_auto:eco/f_mp4/' + version + '/' + id + '.mp4';
const frame = (version: string, id: string, width = 680) => cdn + '/video/upload/c_fill,h_' + Math.round(width * 1.25) + ',w_' + width + ',so_0.5/q_auto/f_jpg/' + version + '/' + id + '.jpg';
export const heroClips = [
  { title: 'B-roll de Isak Odair · IMG_4652', src: clip('v1798288352', 'isak-odair/landing/hero/isak-broll-img4652'), poster: frame('v1798288352', 'isak-odair/landing/hero/isak-broll-img4652', 900) },
  { title: 'B-roll de Isak Odair · IMG_4639', src: clip('v1798288346', 'isak-odair/landing/hero/isak-broll-img4639'), poster: frame('v1798288346', 'isak-odair/landing/hero/isak-broll-img4639', 900) },
  { title: 'Entrega audiovisual · Fercho', src: clip('v1798288357', 'isak-odair/landing/audiovisual/fercho-delivery'), poster: frame('v1798288357', 'isak-odair/landing/audiovisual/fercho-delivery', 900) },
];
export const serviceMedia: Record<ServiceId, PortfolioMedia[]> = {
  estrategia: [
    { type: 'image', title: 'Campaña deportiva · Box', description: 'Fotografía de campaña THE HEAT.',
      src: photo('v1798287853', 'isak-odair/landing/strategy/the-heat-box-action', 'jpg'), poster: photo('v1798287853', 'isak-odair/landing/strategy/the-heat-box-action', 'jpg') },
    { type: 'image', title: 'Campaña deportiva · Parkour', description: 'Contenido para marcas deportivas.',
      src: photo('v1798288246', 'isak-odair/landing/strategy/the-heat-parkour-action', 'jpg'), poster: photo('v1798288246', 'isak-odair/landing/strategy/the-heat-parkour-action', 'jpg') },
  ],
  audiovisual: [
    { type: 'video', title: 'Producción audiovisual · Fercho', description: 'Entrega audiovisual de cliente.',
      src: clip('v1798288357', 'isak-odair/landing/audiovisual/fercho-delivery'), poster: frame('v1798288357', 'isak-odair/landing/audiovisual/fercho-delivery') },
    { type: 'video', title: 'Contenido deportivo · Yoga', description: 'Video entregado a cliente.',
      src: clip('v1798288290', 'isak-odair/landing/hero/client-yoga-delivery'), poster: frame('v1798288290', 'isak-odair/landing/hero/client-yoga-delivery') },
  ],
  branding: [
    { type: 'video', title: 'La Cassana · Branding', description: 'Diseño y aplicaciones de identidad.',
      src: clip('v1798287904', 'isak-odair/landing/branding/la-cassana-branding'), poster: frame('v1798287904', 'isak-odair/landing/branding/la-cassana-branding') },
    { type: 'image', title: 'La Cassana · Aplicaciones', description: 'Aplicación de identidad visual.',
      src: photo('v1798288260', 'isak-odair/landing/branding/la-cassana-flags', 'jpg'), poster: photo('v1798288260', 'isak-odair/landing/branding/la-cassana-flags', 'jpg') },
  ],
  merchandise: [
    { type: 'image', title: 'QUAIDS · Prendas', description: 'Merchandise y diseño de prendas.',
      src: photo('v1798288380', 'isak-odair/landing/merchandise/quaids-product-1898', 'jpg'), poster: photo('v1798288380', 'isak-odair/landing/merchandise/quaids-product-1898', 'jpg') },
    { type: 'image', title: 'QUAIDS · Texturas', description: 'Fotografía de producto y detalle.',
      src: photo('v1798288374', 'isak-odair/landing/merchandise/quaids-product-1896', 'jpg'), poster: photo('v1798288374', 'isak-odair/landing/merchandise/quaids-product-1896', 'jpg') },
  ],
  digital: [
    { type: 'image', title: 'UX/UI · Interfaz', description: 'Ejemplo de diseño de interfaz.',
      src: photo('v1798288253', 'isak-odair/landing/digital/ux-ui', 'png'), poster: photo('v1798288253', 'isak-odair/landing/digital/ux-ui', 'png') },
    { type: 'image', title: 'Diseño digital · Dashboard', description: 'Experiencia de panel digital.',
      src: photo('v1798288369', 'isak-odair/landing/digital/web-dashboard', 'png'), poster: photo('v1798288369', 'isak-odair/landing/digital/web-dashboard', 'png') },
  ],
};
