import { SEO } from '../components/SEO';
import { CTASection } from '../components/CTASection';
import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';

export function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Lamanai — High Temple Lamanai",
    "description": "Everything you need to know about Lamanai Archaeological Reserve in Orange Walk District, Belize: the temples, the history, the wildlife, and how to get there.",
    "url": "https://www.hightemplelamanai.com/about"
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.hightemplelamanai.com" },
      { "@type": "ListItem", "position": 2, "name": "About Lamanai", "item": "https://www.hightemplelamanai.com/about" }
    ]
  };

  return (
    <div className="min-h-screen">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(aboutSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <SEO
        title="About Lamanai — Maya History, Temples & Wildlife | High Temple Lamanai Belize"
        description="Lamanai is one of the longest-occupied Maya cities in the world. Learn about the High Temple, Mask Temple, Jaguar Temple, the New River wildlife corridor, and 3,000 years of history in Orange Walk District, Belize."
        canonical="https://www.hightemplelamanai.com/about"
      />

      {/* ── HERO ── */}
      <section className="relative pt-40 pb-24 bg-gradient-to-b from-gray-900 to-gray-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'repeating-linear-gradient(135deg, transparent, transparent 30px, rgba(201,168,76,0.08) 30px, rgba(201,168,76,0.08) 31px)'
        }} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-turquoise-light tracking-widest uppercase text-sm mb-4">Orange Walk District, Belize</p>
            <h1 className="text-5xl sm:text-6xl text-white mb-6">About Lamanai</h1>
            <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
              One of the longest-continuously-occupied cities in the ancient Maya world. Still surrounded by living rainforest. Still accessible only by river.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── ARTICLE ── */}
      <article className="bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 prose prose-lg prose-headings:text-jungle-fresh prose-p:text-teal-dark/80 prose-p:leading-relaxed prose-a:text-turquoise-primary">

          {/* ── THE NAME ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>"Submerged Crocodile"</h2>
            <p>
              Lamanai is one of the oldest known place names in the Maya world still in use. In Yucatec Maya, <em>lamanay</em> means "submerged crocodile" — a reference to the American crocodiles that have inhabited the New River Lagoon for as long as people have lived here. When Spanish missionaries arrived in the 16th century and found a Maya community still occupying the site, they adapted the name to <em>Lamanai</em>. The crocodiles are still here. So is the name.
            </p>
            <p>
              The site sits on the western shore of the New River Lagoon in Orange Walk District, northern Belize. It is accessible only by boat — there is no road. That isolation is part of why it remained occupied for so long, and part of why it remains so intact today.
            </p>
          </motion.div>

          {/* ── HISTORY ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>3,000 Years of Continuous Occupation</h2>
            <p>
              Settlement at Lamanai began during the Preclassic period, around 1500 BCE. The city grew steadily through the Classic period (250–900 CE) and continued to thrive through the Postclassic, long after most major Maya centres had been abandoned. When the Spanish arrived in the 16th century, Lamanai was still a functioning Maya community — extraordinary evidence of longevity in a region where most cities had been empty for five centuries.
            </p>
            <p>
              Even after Spanish contact and the establishment of a colonial church on the site, the Maya population persisted. Archaeological evidence shows that at some point in the late 17th century, the community dismantled the church and buried it — a deliberate act of cultural reclamation. The site was not formally abandoned until sometime after that.
            </p>
            <p>
              Modern excavations began in the 1970s under the direction of archaeologist David Pendergast of the Royal Ontario Museum. Work has continued since, though the majority of the 950-acre site remains unexcavated. What has been uncovered represents a small fraction of what is here.
            </p>
          </motion.div>

          {/* ── HIGH TEMPLE ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>The High Temple (N10-43)</h2>
            <p>
              The High Temple — designated N10-43 in the archaeological record — is the dominant structure at Lamanai and one of the most impressive Maya pyramids in Belize. It rises 33 metres above the jungle floor, constructed in stages over roughly a thousand years of building and rebuilding. The earliest constructions at its core date to around 100 BCE; later superimpositions continued through the Classic period.
            </p>
            <p>
              The temple is climbable via a steep central staircase. From the summit, the view is one of the finest in Belize: unbroken rainforest extending in every direction, the silver thread of the New River Lagoon visible through the canopy below, and on clear days, a horizon with no visible human construction. It is one of those rare experiences that genuinely earns the word <em>spectacular</em>.
            </p>
            <p>
              The climb is steep and requires reasonable fitness and sure footing. A rope guide assists on the ascent and descent. Worth every step.
            </p>
          </motion.div>

          {/* ── MASK TEMPLE ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>The Mask Temple (N9-56)</h2>
            <p>
              The Mask Temple takes its name from two enormous stucco masks flanking its central stairway. Each mask depicts the face of a Maya ruler — possibly the same individual — in full regalia. At roughly four metres in height, they are among the largest surviving examples of this type of monumental stucco portraiture in the Maya world.
            </p>
            <p>
              The masks date to around 400–200 BCE, placing them in the Middle Preclassic period. They have survived in remarkable condition, partly because they were buried and sealed by later construction — then excavated and re-exposed during modern archaeological work. The detail remaining in the stucco is extraordinary: headdress elements, facial features, and symbolic iconography that your guide can walk you through in real time.
            </p>
          </motion.div>

          {/* ── JAGUAR TEMPLE ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>The Jaguar Temple (N10-9)</h2>
            <p>
              The Jaguar Temple dates to the Late Classic period (roughly 600–900 CE) and is decorated with bas-relief carvings of jaguars on its lower platform. The jaguar held profound symbolic significance in Maya cosmology — a creature of the night, the underworld, and royal power. These carvings are considered among the finest surviving examples of Classic-period bas-relief Maya art in Belize.
            </p>
            <p>
              The temple also features a sunken court at its base, used for ritual ballgame play — a sport that held deep ceremonial importance in Maya culture and was played at major centres throughout Mesoamerica. The acoustics of the court are still remarkable today.
            </p>
          </motion.div>

          {/* ── NEW RIVER ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>The New River Lagoon Boat Journey</h2>
            <p>
              Getting to Lamanai is an experience in itself. There is no road access to the site — the only approach is by boat up the New River Lagoon, a journey of approximately 90 minutes each way through one of the most biodiverse freshwater corridors in Belize.
            </p>
            <p>
              The river narrows as you travel deeper into the jungle. Spider lilies line the banks. The tree canopy closes overhead in places, creating tunnel-like passages where the light drops and the temperature cools. The water runs a deep green-brown, reflecting the vegetation above.
            </p>
            <p>
              Wildlife sightings on the river are reliable rather than occasional. American crocodiles are present throughout — you'll see them on virtually every trip, sunning on logs and banks or sliding silently into the water as the boat approaches. West Indian manatees move through the deeper lagoon sections, visible as dark shapes beneath the surface or surfacing briefly to breathe. Black howler monkeys crash through the canopy, often directly overhead. Keel-billed toucans — Belize's national bird — are common. Morelet's crocodiles, black iguanas, ospreys, great blue herons, belted kingfishers, snail kites, and limpkins round out a list that regularly exceeds 30–40 species on a single trip.
            </p>
          </motion.div>

          {/* ── WILDLIFE ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Wildlife at the Site</h2>
            <p>
              Within the ruins themselves, the wildlife continues. Black howler monkeys are frequently seen — and heard — in the canopy directly above the temples. Their calls carry for kilometres through the jungle and are one of the most striking sounds in Belize. Groups often settle in the trees above the High Temple during the morning hours.
            </p>
            <p>
              Keel-billed toucans perch on the temple parapets. Coatis — a raccoon-like mammal — forage through the cleared areas. Parrots and parakeets move through the canopy in noisy flocks. Belize is one of the most bird-rich countries in Central America, and Lamanai's combination of water, forest, and open archaeological clearings makes it an exceptional birding location. Over 200 bird species have been recorded in and around the site.
            </p>
          </motion.div>

          {/* ── ORANGE WALK ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Orange Walk District</h2>
            <p>
              Lamanai sits in Orange Walk District, the second-largest district in Belize by area and one of the least-touristed. The district's interior is dominated by sugarcane agriculture, citrus groves, and intact tropical forest — very different from the coastal resort strip and the more-visited Cayo District to the south.
            </p>
            <p>
              The town of Orange Walk Town is the district capital and the main departure point for New River boat tours. It is approximately 95 kilometres north of Belize City on the Philip Goldson Highway — a drive of about 1.5 hours. The town itself has a low-key, working atmosphere with a small Mennonite community presence and one of the better collections of traditional Belizean food in the country.
            </p>
          </motion.div>

          {/* ── VISITING TIPS ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Visiting Tips</h2>
            <p><strong>Best time to visit:</strong> Lamanai can be visited year-round. The dry season (December–April) offers easier travel and drier trails. The wet season (May–November) brings lush vegetation, fewer crowds, and often better wildlife activity. The river runs higher and faster in the wet season but remains fully navigable.</p>
            <p><strong>What to wear:</strong> Light, breathable clothing in neutral colours. Long sleeves and trousers are recommended for both sun protection and insects. Closed-toe shoes with grip — not sandals. A hat and sunglasses. The jungle is hot; dress accordingly.</p>
            <p><strong>What to bring:</strong> Insect repellent (essential), sunscreen, a refillable water bottle, camera or binoculars, and cash for lunch at the riverside restaurant near the site. The restaurant serves solid Belizean food and cold drinks.</p>
            <p><strong>Physical requirements:</strong> The site involves moderate walking on uneven terrain. The High Temple climb is steep but manageable for most people in reasonable fitness. There are no formal accessibility accommodations at the site.</p>
            <p><strong>Booking:</strong> Book in advance. Small group sizes fill quickly, particularly in peak season. Contact us at <a href="mailto:info@hightemplelamanai.com">info@hightemplelamanai.com</a> for group bookings of 8 or more.</p>
          </motion.div>

        </div>
      </article>

      {/* ── CTA ── */}
      <CTASection />
    </div>
  );
}
