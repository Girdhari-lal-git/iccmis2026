import { Metadata } from 'next'

export const siteConfig = {
  name: "ICCMIS-2026",
  title: "ICCMIS-2026 - 1st International Conference on Computational Mathematics and Intelligent Systems",
  description: "Join ICCMIS-2026 at PIET, Jaipur - 1st International Conference on Computational Mathematics and Intelligent Systems. Explore cutting-edge research in computational mathematics, scientific computing, optimization, and intelligent systems.",
  url: "https://www.iccmis2026.org",
  ogImage: "/assets/pics/logo-ici.png",
  author: "PIET Department of Applied Sciences",
  developer: "imron88",
  developerGithub: "https://github.com/imron88",
  keywords: [
    "ICCMIS-2026",
    "ICCMIS 2026",
    "International Conference",
    "Computational Mathematics",
    "Intelligent Systems",
    "Scientific Computing",
    "Mathematical Modelling",
    "Optimization Techniques",
    "Artificial Intelligence",
    "Machine Learning",
    "Data Science",
    "PIET Jaipur",
    "Department of Applied Sciences",
    "Poornima Institute",
    "Research Conference 2026",
    "Technology Conference India",
    "Academic Conference",
    "Call for Papers",
    "Research Paper Submission",
    "Springer Conference",
    "Springer LNNS",
    "Springer CCIS"
  ]
}

interface SEOProps {
  title?: string
  description?: string
  image?: string
  noindex?: boolean
  canonical?: string
  keywords?: string[]
}

export function generateSEO({
  title,
  description,
  image,
  noindex = false,
  canonical,
  keywords = []
}: SEOProps = {}): Metadata {
  const seoTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title
  const seoDescription = description || siteConfig.description
  const seoImage = image || siteConfig.ogImage
  const seoKeywords = [...siteConfig.keywords, ...keywords]

  return {
    title: seoTitle,
    description: seoDescription,
    keywords: seoKeywords,
    ...(canonical && {
      alternates: {
        canonical
      }
    }),
    ...(noindex && {
      robots: {
        index: false,
        follow: false
      }
    }),
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteConfig.url,
      title: seoTitle,
      description: seoDescription,
      siteName: siteConfig.name,
      images: [
        {
          url: seoImage,
          width: 1200,
          height: 630,
          alt: seoTitle,
        }
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: [seoImage],
      creator: "@PIET_Jaipur",
    },
  }
}

// Event structured data generator
export function generateEventStructuredData(eventData?: Partial<{
  name: string
  description: string
  startDate: string
  endDate: string
  location: string
  organizer: string
}>) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": eventData?.name || "ICCMIS-2026 - 1st International Conference on Computational Mathematics and Intelligent Systems",
    "description": eventData?.description || siteConfig.description,
    "url": siteConfig.url,
    "startDate": eventData?.startDate || "2026-10-30",
    "endDate": eventData?.endDate || "2026-10-31",
    "eventStatus": "https://schema.org/EventScheduled",
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": eventData?.location || "Poornima Institute of Engineering and Technology",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "ISI-2, RIICO Institutional Area, Sitapura",
        "addressLocality": "Jaipur",
        "addressRegion": "Rajasthan",
        "postalCode": "302022",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "26.767779",
        "longitude": "75.850381"
      }
    },
    "organizer": {
      "@type": "Organization",
      "name": eventData?.organizer || "Department of Applied Sciences, Poornima Institute of Engineering and Technology",
      "url": "https://poornima.org",
      "logo": `${siteConfig.url}/assets/pics/logo-ici.png`
    },
    "offers": {
      "@type": "Offer",
      "url": `${siteConfig.url}/registration`,
      "price": "1500",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-07-15"
    },
    "image": `${siteConfig.url}/assets/pics/logo-ici.png`,
    "keywords": siteConfig.keywords.join(", "),
    "inLanguage": "en",
    "isAccessibleForFree": false
  }
}

// Organization structured data
export function generateOrganizationStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Poornima Institute of Engineering and Technology",
    "alternateName": "PIET",
    "url": "https://poornima.org",
    "logo": `${siteConfig.url}/assets/pics/piet.png`,
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-9785487195",
      "contactType": "customer service",
      "email": "iccmis2026@poornima.org",
      "availableLanguage": "English"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "ISI-2, RIICO Institutional Area, Sitapura",
      "addressLocality": "Jaipur",
      "addressRegion": "Rajasthan",
      "postalCode": "302022",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "26.767779",
      "longitude": "75.850381"
    },
    "sameAs": [
      "https://www.linkedin.com/school/poornima-group-of-colleges",
      "https://twitter.com/PIET_Jaipur",
      "https://www.instagram.com/piet_jaipur/?hl=en"
    ]
  }
}

// FAQ structured data generator
export function generateFAQStructuredData(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  }
}