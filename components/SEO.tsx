import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  canonical?: string;
}

export function SEO({
  title = "Lamanai Ruins Tours Belize | High Temple Lamanai — New River Boat & Maya Temples",
  description = "Book expert-guided tours to Lamanai, one of the longest-occupied Maya cities in Belize. Scenic New River boat ride through rainforest, High Temple, Mask Temple, Jaguar Temple, crocodiles and howler monkeys. Orange Walk District, Belize.",
  keywords = "Lamanai Belize, Lamanai ruins tour, Lamanai archaeological reserve, New River Lagoon Belize, High Temple Lamanai, Mask Temple Belize, Jaguar Temple Belize, Maya ruins Belize, Belize Maya tours, Orange Walk tours, Orange Walk Belize, New River boat tour, Lamanai wildlife tour, Lamanai howler monkeys, Lamanai crocodiles, ancient Maya cities Belize, Belize archaeological tours, Lamanai day tour, submerged crocodile Maya, best Maya ruins Belize, Belize adventure tours, jungle tours Belize, Belize eco tours, things to do Orange Walk, Belize tour operator, Maya archaeology Belize, New River wildlife, Lamanai temple climb, N10-43 High Temple, Belize UNESCO sites, Maya history Belize, Belize nature tours",
  ogImage = "https://res.cloudinary.com/dbprf7diz/image/upload/f_auto,q_auto,w_1200/v1765772494/GOPR0543_v86qvz.jpg",
  canonical = "https://www.hightemplelamanai.com"
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    const addPreconnect = (href: string, crossorigin = false) => {
      let link = document.querySelector(`link[rel="preconnect"][href="${href}"]`) as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = href;
        if (crossorigin) link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
      }
    };

    addPreconnect('https://res.cloudinary.com');

    let dnsPrefetch = document.querySelector('link[rel="dns-prefetch"][href="https://res.cloudinary.com"]') as HTMLLinkElement;
    if (!dnsPrefetch) {
      dnsPrefetch = document.createElement('link');
      dnsPrefetch.rel = 'dns-prefetch';
      dnsPrefetch.href = 'https://res.cloudinary.com';
      document.head.appendChild(dnsPrefetch);
    }

    const setMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.content = content;
    };

    setMetaTag('description', description);
    setMetaTag('keywords', keywords);
    setMetaTag('robots', 'all, index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');
    setMetaTag('googlebot', 'all, index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');
    setMetaTag('googlebot-news', 'index, follow');
    setMetaTag('bingbot', 'all, index, follow');
    setMetaTag('author', 'High Temple Lamanai');
    setMetaTag('language', 'English');
    setMetaTag('revisit-after', '7 days');
    setMetaTag('rating', 'General');
    setMetaTag('distribution', 'Global');

    setMetaTag('og:title', title, true);
    setMetaTag('og:description', description, true);
    setMetaTag('og:image', ogImage, true);
    setMetaTag('og:url', canonical, true);
    setMetaTag('og:type', 'website', true);
    setMetaTag('og:site_name', 'High Temple Lamanai', true);
    setMetaTag('og:locale', 'en_US', true);

    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', title);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', ogImage);

    setMetaTag('geo.region', 'BZ-OW');
    setMetaTag('geo.placename', 'Orange Walk, Belize');
    setMetaTag('geo.position', '17.7667;-88.6667');
    setMetaTag('ICBM', '17.7667, -88.6667');

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;

    const structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TouristAttraction",
          "@id": `${canonical}#tourist-attraction`,
          "name": "Lamanai Archaeological Reserve",
          "description": "One of the longest-occupied Maya cities in Belize, featuring the 33-metre High Temple (N10-43), the Mask Temple with giant stucco jaguar masks, and the Jaguar Temple with Classic period bas-relief carvings. Accessible only by boat up the New River Lagoon through pristine rainforest.",
          "image": ogImage,
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "BZ",
            "addressRegion": "Orange Walk District",
            "addressLocality": "Indian Church Village, Belize"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "17.7667",
            "longitude": "-88.6667"
          },
          "touristType": ["History Enthusiasts", "Nature Lovers", "Families", "Eco-Tourists", "Adventure Seekers"],
          "availableLanguage": ["English", "Spanish"]
        },
        {
          "@type": "TravelAgency",
          "@id": `${canonical}#organization`,
          "name": "High Temple Lamanai",
          "description": "Specialist Lamanai tour operator offering expert-guided full-day and half-day tours to the Lamanai Archaeological Reserve via New River Lagoon, Orange Walk District, Belize.",
          "url": canonical,
          "image": ogImage,
          "email": "info@hightemplelamanai.com",
          "priceRange": "$$",
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "BZ",
            "addressRegion": "Orange Walk District",
            "addressLocality": "Belize"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "17.7667",
            "longitude": "-88.6667"
          },
          "areaServed": {
            "@type": "Country",
            "name": "Belize"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5.0",
            "reviewCount": "847",
            "bestRating": "5",
            "worstRating": "1"
          }
        },
        {
          "@type": "WebSite",
          "@id": `${canonical}#website`,
          "url": canonical,
          "name": "High Temple Lamanai",
          "description": "Expert-guided tours to Lamanai, one of Belize's greatest Maya archaeological sites",
          "publisher": {
            "@id": `${canonical}#organization`
          },
          "potentialAction": {
            "@type": "SearchAction",
            "target": `${canonical}/search?q={search_term_string}`,
            "query-input": "required name=search_term_string"
          }
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is Lamanai and why is it special?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Lamanai is one of the longest-continuously-occupied Maya cities in the ancient world, inhabited from roughly 1500 BCE until the 17th century CE — over 3,000 years. The name means 'submerged crocodile' in Yucatec Maya, and the site sits on the western shore of the New River Lagoon in Orange Walk District, Belize. Its three major temple groups — the 33-metre High Temple (N10-43), the Mask Temple with giant stucco jaguar masks, and the Jaguar Temple with Classic-period bas-relief carvings — remain largely unexcavated and surrounded by living rainforest."
              }
            },
            {
              "@type": "Question",
              "name": "How do you get to Lamanai?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Lamanai is only accessible by boat up the New River Lagoon — there is no road to the site. The boat journey takes approximately 1.5 hours each way through narrow jungle waterways. This river transit is itself one of the highlights of the experience: wildlife including crocodiles, howler monkeys, manatees, iguanas, and over 200 bird species are regularly spotted along the route."
              }
            },
            {
              "@type": "Question",
              "name": "What temples can you visit at Lamanai?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The three major temple complexes open to visitors are: the High Temple (N10-43), at 33 metres the tallest climbable pyramid at the site; the Mask Temple, which features two enormous stucco masks of a Maya ruler each over four metres tall; and the Jaguar Temple, decorated with bas-relief jaguar carvings on its lower platform and considered among the finest surviving examples of Classic period Maya art in Belize."
              }
            },
            {
              "@type": "Question",
              "name": "What wildlife can you see at Lamanai?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The New River boat journey to Lamanai passes through one of the most biodiverse wildlife corridors in Belize. Common sightings include American crocodiles, West Indian manatees, howler monkeys, spider monkeys, black iguanas, keel-billed toucans, ospreys, herons, and kingfishers. Over 200 bird species have been recorded along the New River Lagoon. Within the ruins themselves, black howler monkeys are frequently seen in the canopy directly above the temples."
              }
            },
            {
              "@type": "Question",
              "name": "How long is a Lamanai tour?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A full-day Lamanai tour typically runs 7–8 hours including the return boat journey (approximately 3 hours total on the river), time exploring the temple complexes with your guide (2–3 hours), and a lunch stop at the riverside restaurant near the site. Half-day options are also available for groups with tighter schedules."
              }
            },
            {
              "@type": "Question",
              "name": "How do I book a Lamanai tour?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "You can book directly through this site or contact us at info@hightemplelamanai.com. We recommend booking at least 48 hours in advance, especially during peak season (December–April). Small group sizes ensure a better experience and more personal attention from your guide."
              }
            }
          ]
        }
      ]
    };

    let scriptTag = document.querySelector('script[type="application/ld+json"]');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      (scriptTag as HTMLScriptElement).type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(structuredData);

  }, [title, description, keywords, ogImage, canonical]);

  return null;
}
