// Developer Profile Structured Data for SEO
export function generateDeveloperStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "imron88",
    "alternateName": [
      "imron88",
      "@imron88"
    ],
    "description": "Web Developer and Software Engineer specializing in modern web technologies. Creator of ICCMIS-2026 conference website.",
    "url": "https://github.com/imron88",
    "image": "https://github.com/imron88.png",
    "sameAs": [
      "https://github.com/imron88"
    ],
    "knowsAbout": [
      "Web Development",
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Full Stack Development",
      "Frontend Development",
      "UI/UX Design",
      "Software Engineering"
    ],
    "worksFor": {
      "@type": "Organization",
      "name": "Freelance Developer"
    },
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Web Development",
        "credentialCategory": "Professional Development"
      }
    ],
    "owns": [
      {
        "@type": "WebSite",
        "name": "ICCMIS-2026 Conference Website",
        "url": "https://www.iccmis2026.org",
        "description": "Official website for 1st International Conference on Computational Mathematics and Intelligent Systems"
      }
    ]
  }
}

// Website authorship structured data
export function generateWebsiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "ICCMIS-2026 - International Conference Website",
    "url": "https://www.iccmis2026.org",
    "description": "Official website for ICCMIS-2026 - 1st International Conference on Computational Mathematics and Intelligent Systems, developed by imron88",
    "inLanguage": "en-US",
    "isAccessibleForFree": true,
    "author": {
      "@type": "Person",
      "name": "imron88",
      "alternateName": "imron88",
      "url": "https://github.com/imron88"
    },
    "creator": {
      "@type": "Person", 
      "name": "imron88",
      "alternateName": "imron88",
      "url": "https://github.com/imron88"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Poornima Institute of Engineering and Technology",
      "url": "https://poornima.org"
    },
    "copyrightHolder": {
      "@type": "Organization",
      "name": "Poornima Institute of Engineering and Technology"
    },
    "about": [
      {
        "@type": "Event",
        "name": "ICCMIS-2026",
        "description": "1st International Conference on Computational Mathematics and Intelligent Systems"
      }
    ],
    "keywords": "ICCMIS-2026, ICCMIS 2026, Conference Website, Computational Mathematics, Intelligent Systems, imron88, Web Development, React, Next.js",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://www.iccmis2026.org/?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  }
}

// Software Application structured data for the website
export function generateSoftwareApplicationStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "ICCMIS-2026 Conference Management Website",
    "description": "Web application for managing conference registrations, paper submissions, and information for ICCMIS-2026. Built with Next.js.",
    "url": "https://www.iccmis2026.org",
    "applicationCategory": "WebApplication",
    "operatingSystem": "Cross-platform",
    "browserRequirements": "Modern web browser with JavaScript support",
    "author": {
      "@type": "Person",
      "name": "imron88",
      "alternateName": "imron88",
      "url": "https://github.com/imron88"
    },
    "creator": {
      "@type": "Person",
      "name": "imron88", 
      "alternateName": "imron88",
      "url": "https://github.com/imron88"
    },
    "programmingLanguage": [
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS"
    ],
    "runtimePlatform": [
      "Next.js",
      "React",
      "Node.js"
    ],
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    },
    "isAccessibleForFree": true,
    "license": "Proprietary"
  }
}