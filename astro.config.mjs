// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://kwaka1208.github.io',
  base: '/invisible-traffic-workshop',
  integrations: [
    starlight({
      title: '見えない通信を見てみよう',
      description: 'Raspberry PiとPi-holeで、ふだん見えない通信を見える化する90分の研修キット',
      defaultLocale: 'root',
      locales: {
        root: { label: '日本語', lang: 'ja' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/kwaka1208/invisible-traffic-workshop' },
      ],
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        { label: 'プログラム', items: [{ autogenerate: { directory: 'program' } }] },
        { label: '準備', items: ['setup/pihole-setup'] },
        {
          label: '教材',
          items: [
            { label: 'スライド', link: '/slides/', attrs: { target: '_blank', rel: 'noopener' } },
            'materials',
          ],
        },
        { label: 'このキットについて', items: ['about/license'] },
      ],
    }),
  ],
});
