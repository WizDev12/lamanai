import { Award, Shield, Heart, Leaf } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Expert Guides',
    description: 'Our certified guides have years of experience and deep knowledge of Belizean caves and Mayan history.'
  },
  {
    icon: Shield,
    title: 'Safety First',
    description: 'We prioritize your safety with top-quality equipment, thorough briefings, and strict safety protocols.'
  },
  {
    icon: Heart,
    title: 'Passionate Service',
    description: 'We love what we do and are committed to creating unforgettable memories for every guest.'
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly',
    description: 'We practice sustainable tourism to preserve Belize\'s natural wonders for future generations.'
  }
];

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative h-96 lg:h-[600px] rounded-xl overflow-hidden shadow-2xl group">
            <img 
              src="https://images.unsplash.com/photo-1585531455806-9491a2f62068?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWxpemUlMjBqdW5nbGUlMjByaXZlcnxlbnwxfHx8fDE3NjUzNzcyNjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Belize jungle river cave tubing adventure with pristine underground waterways and rainforest scenery"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
              width="800"
              height="600"
            />
            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-turquoise-primary/20 via-transparent to-teal-primary/20 opacity-60"></div>
            <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/10 to-transparent"></div>
            
            {/* Glossy border effect */}
            <div className="absolute inset-0 border border-white/20 rounded-xl"></div>
          </div>

          <div className="text-white">
            <span className="text-turquoise-light tracking-wider uppercase text-sm">Premier Belize Cave Tubing Adventures</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-6 mt-2">
              #1 Cave Tubing Tours in Belize
            </h2>
            <div className="space-y-4 text-gray-300">
              <p>
                Welcome to Cave Tubing Belize, your premier adventure tour operator specializing in authentic Mayan cave exploration and underground river adventures. 
                For over 15 years, we've been the top-rated choice for cave tubing tours, kayaking adventures, and eco-tours in Belize's Cayo District.
              </p>
              <p>
                Our expert-guided cave tubing adventures transport you through the ancient Mayan underworld, floating peacefully on 
                crystal-clear underground rivers beneath stunning stalactites and stalagmites. Explore sacred cave systems including Actun Tunichil Muknal, 
                Barton Creek Cave, and pristine underground river networks – the best caves in Belize for tubing and exploration.
              </p>
              <p>
                Based in San Ignacio near Belize City, we offer comprehensive adventure packages including cave tubing and zipline combos, 
                waterfall tours, jungle hiking, river kayaking, and custom eco-tours. Experience the top things to do in Belize with 
                personalized service, certified guides, and an unwavering commitment to safety and sustainable tourism.
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div key={idx} className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-turquoise-light transition-colors">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-turquoise-primary/10 rounded-lg mb-4">
                  <Icon className="w-7 h-7 text-turquoise-light" />
                </div>
                <h3 className="text-xl text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
