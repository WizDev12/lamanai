import { Users, ThumbsUp, MapPin, Clock, Shield } from 'lucide-react';
import { VineDecor } from './TropicalDecor';
import { OptimizedImage } from './OptimizedImage';
import { motion } from 'framer-motion';

const reasons = [
  {
    icon: Users,
    title: 'Expert Guides',
    description: 'All guides are certified professionals with extensive knowledge of Belize cave systems, Mayan history, and eco-tourism.',
  },
  {
    icon: ThumbsUp,
    title: 'Top Rated',
    description: 'We have proudly satisfied a large and diverse audience of tourists from around the world, having successfully completed over 500 tours.',
  },
  {
    icon: MapPin,
    title: 'Prime Location',
    description: 'We offer expertly guided tours to Belize\'s most popular and sought-after destinations, ensuring you experience the best that this beautiful country has to offer.',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Multiple daily departures and customizable tour times to fit your Belize vacation schedule.',
  },
  {
    icon: Shield,
    title: 'Safety Certified',
    description: 'We\'re ready to accommodate your schedule with customizable tour times designed to fit perfectly into your Belize vacation plans.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-gradient-to-b from-turquoise-50 via-lime-50 to-orange-50 relative overflow-hidden">
      {/* Vine decorations */}
      <VineDecor side="left" />
      <VineDecor side="right" />
      
      {/* Vibrant decorative background elements - sunny jungle theme */}
      <div 
        className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(168, 196, 64, 0.4) 0%, rgba(26, 184, 168, 0.3) 50%, transparent 70%)'
        }}
      />
      <div 
        className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(255, 139, 77, 0.4) 0%, rgba(255, 215, 0, 0.3) 50%, transparent 70%)'
        }}
      />
      
      {/* Add adventure texture */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 40px, rgba(90,138,45,0.15) 40px, rgba(90,138,45,0.15) 80px)'
      }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span
            data-aos="fade-up"
            className="text-teal-primary tracking-wider uppercase text-sm font-semibold"
          >
            Why Choose Us
          </span>
          <motion.h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-3xl sm:text-4xl md:text-5xl text-jungle-fresh mb-4 mt-2"
          >
            The Best Cave Tubing Experience
          </motion.h2>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-xl text-teal-dark/80 max-w-3xl mx-auto"
          >
            With over 15 years of experience, we're committed to providing unforgettable adventures
            while maintaining the highest standards of safety and service.
          </p>
        </div>

        {/* Split layout: Image on left, Reasons on right */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left side - Image with glossy effect and solid shadow */}
          <div className="relative" data-aos="fade-right">
            {/* Tilted solid shadow behind for 3D effect - hidden on mobile */}
            <div 
              className="hidden lg:block absolute top-6 -left-3 w-full h-full bg-jungle-green/20 rounded-3xl"
              style={{ transform: 'rotate(-2deg)' }}
            ></div>
            
            {/* Image container with glossy effect - no border */}
            <div 
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              data-aos="flip-left"
              data-aos-duration="1000"
              data-aos-easing="ease-out-cubic"
            >
              {/* Image */}
              <OptimizedImage
                src="https://res.cloudinary.com/dbprf7diz/image/upload/w_1200,f_auto,q_auto/v1765771949/WhatsApp_Image_2025-05-29_at_11.48.07_PM_on0hgt.jpg"
                size="card"
                alt="Cave tubing adventure in underground river"
                className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
                aspectRatio="auto"
              />
              
              {/* Glossy overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent pointer-events-none"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-jungle-green/40 via-transparent to-white/20"></div>
            </div>
          </div>

          {/* Right side - Reasons as pointers */}
          <div className="space-y-6" data-aos="fade-left">
            {reasons.map((reason, idx) => {
              const Icon = reason.icon;
              return (
                <div
                  key={idx}
                  data-aos="fade-left"
                  data-aos-delay={idx * 50}
                  className="flex gap-3 sm:gap-4 group"
                >
                  {/* Icon circle */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-turquoise-primary/20 to-lime-primary/20 border-2 border-turquoise-primary/40 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-teal-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl text-jungle-fresh mb-1 sm:mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-sm sm:text-base text-teal-dark/70 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
