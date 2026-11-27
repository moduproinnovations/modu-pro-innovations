import { useEffect } from 'react';
import { useSite } from '../context/SiteContext';

export default function SeoHead({ title, description, canonicalPath = '/', productSchema = null, noindex = false }) {
  const { siteSettings } = useSite();

  useEffect(() => {
    const companyName = siteSettings?.companyName || 'Modu Pro Innovation Pvt. Ltd.';
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${canonicalPath}`;
    const ogImage = `${origin}${siteSettings?.logoUrl || '/assets/logo/modu-pro-logo.png'}`;
    const isAdminHost = window.location.hostname.startsWith('admin.');
    const fullTitle = title
      ? `${title} | ${companyName}`
      : siteSettings?.seoDefaults?.defaultTitle ||
        `${companyName} — Complete Solutions for Woodworking & Modular Industries`;
    const metaDesc =
      description ||
      siteSettings?.seoDefaults?.defaultDescription ||
      'Modu Pro Innovation Pvt. Ltd. brings together Adhhesive products, precision woodworking blades, panel-processing machinery and furniture hardware.';

    document.title = fullTitle;

    const setMeta = (selector, attr, value) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const [attrName, attrVal] = selector.replace('meta[', '').replace(']', '').split('=');
        el.setAttribute(attrName, attrVal.replace(/"/g, ''));
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', metaDesc);
    setMeta('meta[name="robots"]', 'content', noindex || isAdminHost ? 'noindex, nofollow' : 'index, follow');
    setMeta('meta[property="og:type"]', 'content', 'website');
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', metaDesc);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[property="og:image"]', 'content', ogImage);
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', metaDesc);
    setMeta('meta[name="twitter:image"]', 'content', ogImage);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    // Organization + optional Product JSON-LD structured data (verified facts only, no fabricated ratings/prices)
    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: companyName,
      description: metaDesc,
      logo: ogImage,
      email: siteSettings?.contact?.email || 'moduproinnovations2805@gmail.com',
      telephone: siteSettings?.contact?.phones?.[0] || '+91 86230 41894',
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          siteSettings?.contact?.address ||
          'Plot No. 27, Hanuman Daal Mill Road, opposite Royal Touch, Nagpur – 440008',
        addressLocality: 'Nagpur',
        addressRegion: 'Maharashtra',
        postalCode: '440008',
        addressCountry: 'IN',
      },
    };

    const websiteSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: companyName,
      url: origin,
      publisher: { '@type': 'Organization', name: companyName },
    };

    const payload = productSchema ? [websiteSchema, orgSchema, productSchema] : [websiteSchema, orgSchema];
    let ldScript = document.getElementById('modu-json-ld');
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'modu-json-ld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(payload);
  }, [title, description, canonicalPath, productSchema, noindex, siteSettings]);

  return null;
}
