// The images on the download buttons, by family of devices. Change this file at every
// release. With more than one family the site asks for the device first.
// Each family: id, name, guide (page with the exact models), builds. The first build is
// the main button; there can be any number (stable, release candidate, nightly).
const sf = 'https://sourceforge.net/projects/nuubos/files';

export default [
  {
    id: 'h700', name: 'Anbernic handhelds (H700)', guide: '/docs/Supported-Devices',
    builds: [
      {label: 'Download 1.0', detail: 'Stable, 331 MB', href: `${sf}/v1.0.0/nuubOS-1.0.0-anbernic-h700.img.xz/download`},
      {label: 'Download 1.1 Nightly 5', detail: 'For testers, 532 MB', href: `${sf}/v1.1.0-nightly.20261227/nuubOS-1.1.0-nightly.20261227-anbernic-h700.img.xz/download`},
    ],
  },
];
