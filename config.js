/* Edit this file when you publish a new version. Every download button and label reads from here. */

// Google Site Name metadata. These tags are added to <head> before the page renders.
const siteNameMeta = document.createElement('meta');
siteNameMeta.setAttribute('property', 'og:site_name');
siteNameMeta.setAttribute('content', 'dbsetu');
document.head.appendChild(siteNameMeta);

const websiteSchema = document.createElement('script');
websiteSchema.type = 'application/ld+json';
websiteSchema.textContent = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'dbsetu',
  alternateName: 'DBSetu',
  url: 'https://www.dbsetu.com/'
});
document.head.appendChild(websiteSchema);

window.SETU = {
  version: '1.0.0',
  // Where the installer lives. A path inside this website, or a full https:// link
  // (for example a GitHub Releases download link).
  installerUrl: 'downloads/Setu-Setup-1.0.0.exe',
  installerSize: '70 MB',
  installerSha256: 'B56FEEEE7931A4F985BCCA6E06CBA0DBCB70EA36E7368670BA3F4E061F334CEF',
  // Optional: a full link to the portable zip. Leave empty to hide the link.
  portableZipUrl: '',
  contactEmail: 'bavisettikalyan109@gmail.com',
};
