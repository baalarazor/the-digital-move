export function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "The Digital Move",
    "url": "https://thedigitalmove.com",
    "description": "The Digital Move is a Berlin-based AI-powered technology and quality engineering partner serving German and European businesses.",
    "email": "baalamurugan.sc@thedigitalmove.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Berlin",
      "addressCountry": "DE",
      "streetAddress": "Berlin, Germany"
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Berlin"
      },
      {
        "@type": "Country",
        "name": "Germany"
      },
      {
        "@type": "Country",
        "name": "Europe"
      }
    ],
    "sameAs": ["https://www.linkedin.com/company/the-digital-move", "https://github.com"],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "The Digital Move",
    "image": "https://thedigitalmove.com/og-image.svg",
    "description": "Managed quality engineering, software testing, AI automation, digital development and system integration in Berlin and Europe",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Berlin",
      "addressCountry": "DE",
      "streetAddress": "Berlin, Germany"
    },
    "url": "https://thedigitalmove.com",
    "telephone": "+49 175 5017453",
    "email": "baalamurugan.sc@thedigitalmove.com",
    "priceRange": "€€",
    "areaServed": ["Berlin", "Germany", "Europe"],
    "serviceType": ["Quality Engineering", "Software Testing", "AI Automation", "Business Process Automation", "Digital Development", "System Integration"],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "The Digital Move",
    "url": "https://thedigitalmove.com",
    "description": "Professional AI automation and digital transformation consulting for businesses in Berlin",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Berlin",
      "addressCountry": "DE",
    },
    "areaServed": "Berlin, Germany",
    "sameAs": ["https://www.linkedin.com/company/the-digital-move", "https://github.com"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
    </>
  );
}
