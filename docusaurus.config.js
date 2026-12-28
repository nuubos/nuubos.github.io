// @ts-check
const github = 'https://github.com/nuubos/nuubOS';
const downloads = 'https://sourceforge.net/projects/nuubos/files/';
const discord = 'https://discord.gg/VHfUANfVvX';

/** @type {import('@docusaurus/types').Config} */
export default {
  title: 'nuubOS',
  tagline: 'Small System. Big Adventures.',
  favicon: 'img/favicon.svg',
  url: 'https://nuubos.github.io',
  baseUrl: '/',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',
  markdown: {format: 'detect', hooks: {onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw'}},
  i18n: {defaultLocale: 'en', locales: ['en']},
  customFields: {github, downloads, discord},
  presets: [['classic', {
    docs: {sidebarPath: './sidebars.json',
      editUrl: 'https://github.com/nuubos/nuubos.github.io/edit/main/', breadcrumbs: true},
    blog: false,
    theme: {customCss: './src/css/custom.css'},
  }]],
  themes: [['@easyops-cn/docusaurus-search-local', {hashed: true, indexBlog: false}]],
  themeConfig: {
    image: 'img/tv_home_recent.png',
    colorMode: {defaultMode: 'dark', disableSwitch: true, respectPrefersColorScheme: false},
    docs: {sidebar: {autoCollapseCategories: true}},
    navbar: {
      logo: {alt: 'nuubOS', src: 'img/logo.svg', width: 111, height: 21},
      items: [
        {to: '/docs/Installation', label: 'Guide', position: 'left'},
        {to: '/docs/Supported-Devices', label: 'Devices', position: 'left'},
        {type: 'dropdown', label: "What's new", position: 'left', items: [
          {to: '/docs/Release-Notes', label: 'Stable'},
          {to: '/docs/Nightly-and-RC-Notes', label: 'Nightly and RC'}]},
        // Never "active": it is a place on the home page, not a page.
        {to: '/#philosophy', label: 'Philosophy', position: 'left', activeBaseRegex: '^$'},
        {href: github, label: 'GitHub', position: 'right'},
        {href: discord, label: 'Discord', position: 'right'},
      ],
    },
    footer: {
      links: [
        {title: 'Start', items: [
          {label: 'All downloads', href: downloads},
          {label: 'Installation', to: '/docs/Installation'},
          {label: 'Supported devices', to: '/docs/Supported-Devices'}]},
        {title: 'Help', items: [
          {label: 'How do I...?', to: '/docs/How-Do-I'},
          {label: 'Troubleshooting', to: '/docs/Troubleshooting'},
          {label: 'Known issues', to: '/docs/Known-Issues'}]},
        {title: 'Community', items: [
          {label: 'Discord', href: discord},
          {label: 'Report a bug', href: `${github}/issues`},
          {label: 'Roadmap', href: `${github}/blob/main/ROADMAP.md`}]},
        {title: 'Project', items: [
          {label: 'Philosophy', to: '/#philosophy'},
          {label: 'Source code', href: github},
          {label: 'Privacy', to: '/docs/Privacy'},
          {label: 'License', to: '/docs/License'}]},
      ],
      copyright: 'nuubOS is free software under the GPL-3.0-or-later. It is an independent project, not affiliated with Anbernic or any game company. nuubOS does not include games, BIOS files or any other copyrighted material, and is against piracy. If you find nuubOS preinstalled on a device for sale, that device is not authorized.',
    },
  },
};
