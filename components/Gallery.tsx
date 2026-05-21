import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, MapPin, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

// Expanded image collection with multiple images per grid item
const imagePool = [
  // Grid 1 images
  [
    { url: 'https://images.unsplash.com/photo-1718664383798-cc5a3b6c620e?w=800&q=75&fm=webp', alt: 'Cave tubing adventure in Belize', title: 'Underground Rivers', location: 'Cayo District' },
    { url: 'https://images.unsplash.com/photo-1758978448307-5b1e17378e2b?w=800&q=75&fm=webp', alt: 'Underground river cave exploration', title: 'Underground Rivers', location: 'Cayo District' },
    { url: 'https://images.unsplash.com/photo-1667335630390-62687b685013?w=800&q=75&fm=webp', alt: 'Cave exploration adventure', title: 'Underground Rivers', location: 'Cayo District' },
  ],
  // Grid 2 images
  [
    { url: 'https://images.unsplash.com/photo-1585531455806-9491a2f62068?w=600&q=75&fm=webp', alt: 'Pristine jungle river kayaking', title: 'Jungle Exploration', location: 'Cayo District' },
    { url: 'https://images.unsplash.com/photo-1605071872310-d1e74a26f7dc?w=600&q=75&fm=webp', alt: 'Kayaking jungle river adventure', title: 'Jungle Exploration', location: 'Cayo District' },
    { url: 'https://images.unsplash.com/photo-1621182330829-6bfb652acc74?w=600&q=75&fm=webp', alt: 'Tropical rainforest adventure', title: 'Jungle Exploration', location: 'Cayo District' },
  ],
  // Grid 3 images
  [
    { url: 'https://images.unsplash.com/photo-1585546250005-83b887856883?w=600&q=75&fm=webp', alt: 'Tropical Caribbean beach paradise', title: 'Paradise Beaches', location: 'Caribbean Coast' },
    { url: 'https://images.unsplash.com/photo-1544525977-0a3bca9e560d?w=600&q=75&fm=webp', alt: 'Caribbean beach in Belize', title: 'Paradise Beaches', location: 'Caribbean Coast' },
    { url: 'https://images.unsplash.com/photo-1754576586619-e45e9a16ef85?w=600&q=75&fm=webp', alt: 'Belize jungle waterfall', title: 'Paradise Beaches', location: 'Caribbean Coast' },
  ],
  // Grid 4 images
  [
    { url: 'https://images.unsplash.com/photo-1606257770147-9af6c8e7e081?w=600&q=75&fm=webp', alt: 'Ancient Mayan ruins temple', title: 'Ancient Ruins', location: 'Xunantunich' },
    { url: 'https://images.unsplash.com/photo-1665618980645-ca9cd5e68508?w=600&q=75&fm=webp', alt: 'Mayan ruins temple exploration', title: 'Ancient Ruins', location: 'Xunantunich' },
    { url: 'https://images.unsplash.com/photo-1699694927257-89ac5ce509a1?w=600&q=75&fm=webp', alt: 'Adventure hiking jungle trails', title: 'Ancient Ruins', location: 'Xunantunich' },
  ],
  // Grid 5 images
  [
    { url: 'https://images.unsplash.com/photo-1667335630390-62687b685013?w=600&q=75&fm=webp', alt: 'Cave exploration tour', title: 'Cave Systems', location: 'Actun Tunichil Muknal' },
    { url: 'https://images.unsplash.com/photo-1674342593973-f8680e627e15?w=600&q=75&fm=webp', alt: 'Cave stalactites formations', title: 'Cave Systems', location: 'Actun Tunichil Muknal' },
    { url: 'https://images.unsplash.com/photo-1567601092100-047450499f6d?w=600&q=75&fm=webp', alt: 'River tubing adventure', title: 'Cave Systems', location: 'Actun Tunichil Muknal' },
  ],
  // Grid 6 images
  [
    { url: 'https://images.unsplash.com/photo-1654657639702-60a00cb29311?w=600&q=75&fm=webp', alt: 'Zipline adventure through jungle', title: 'Canopy Adventures', location: 'Jungle Canopy' },
    { url: 'https://images.unsplash.com/photo-1698966378323-51d7982dfd96?w=600&q=75&fm=webp', alt: 'Zipline canopy tour', title: 'Canopy Adventures', location: 'Jungle Canopy' },
    { url: 'https://images.unsplash.com/photo-1733381823367-849c94b7355b?w=600&q=75&fm=webp', alt: 'Wildlife jungle tour', title: 'Canopy Adventures', location: 'Jungle Canopy' },
  ],
];

export function Gallery() {
  const [currentImages, setCurrentImages] = useState<number[]>(imagePool.map(() => 0));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalGridIndex, setModalGridIndex] = useState(0);
  const [modalImageIndex, setModalImageIndex] = useState(0);

  // Rotate images with smoother transitions - each grid at random intervals
  useEffect(() => {
    const intervals: NodeJS.Timeout[] = [];

    // Create individual interval for each grid item with random timing
    imagePool.forEach((_, gridIdx) => {
      const randomDelay = Math.random() * 2000; // Random initial delay 0-2s
      const randomInterval = 4500 + Math.random() * 1500; // Random interval 4.5-6s

      setTimeout(() => {
        const interval = setInterval(() => {
          setCurrentImages(prev => {
            const newImages = [...prev];
            newImages[gridIdx] = (newImages[gridIdx] + 1) % imagePool[gridIdx].length;
            return newImages;
          });
        }, randomInterval);
        intervals.push(interval);
      }, randomDelay);
    });

    return () => {
      intervals.forEach(interval => clearInterval(interval));
    };
  }, []);

  const handleGridClick = (gridIdx: number) => {
    setModalGridIndex(gridIdx);
    setModalImageIndex(currentImages[gridIdx]);
    setIsModalOpen(true);
  };

  const handlePrevImage = () => {
    setModalImageIndex(prev => 
      prev === 0 ? imagePool[modalGridIndex].length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setModalImageIndex(prev => 
      (prev + 1) % imagePool[modalGridIndex].length
    );
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (!isModalOpen) return;
    if (e.key === 'ArrowLeft') handlePrevImage();
    if (e.key === 'ArrowRight') handleNextImage();
    if (e.key === 'Escape') setIsModalOpen(false);
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, modalGridIndex, modalImageIndex]);

  return (
    <section id="gallery" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Simplified background - static gradient instead of animated */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-turquoise-primary/10 rounded-full opacity-30" style={{ filter: 'blur(80px)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {imagePool.map((grid, gridIdx) => (
            <motion.div
              key={gridIdx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ duration: 0.4 }}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                gridIdx === 0 ? 'sm:col-span-2 sm:row-span-2' : 'aspect-square'
              }`}
              onClick={() => handleGridClick(gridIdx)}
            >
              {/* Main image container - prevents layout shift */}
              <div className="relative w-full h-full">
                {/* Image crossfade container */}
                <div className="absolute inset-0">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={`grid-${gridIdx}-img-${currentImages[gridIdx]}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, ease: "easeInOut" }}
                      src={grid[currentImages[gridIdx]].url}
                      alt={grid[currentImages[gridIdx]].alt}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                      width="800"
                      height="600"
                    />
                  </AnimatePresence>
                </div>

                {/* Simplified overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-80 pointer-events-none"></div>
                
                {/* Content overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end pointer-events-none">
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4">
                    <h3 className="text-xl sm:text-2xl text-white mb-2">{grid[currentImages[gridIdx]].title}</h3>
                    <div className="flex items-center gap-2 text-turquoise-light text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{grid[currentImages[gridIdx]].location}</span>
                    </div>
                  </div>
                </div>

                {/* Expand icon */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <Maximize2 className="w-5 h-5 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <div className="inline-block bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-8 py-4">
            <p className="text-gray-300">
              Want to see more? Follow us on social media for daily adventure updates!
            </p>
          </div>
        </motion.div>
      </div>

      {/* Modal for image viewing */}
      <AnimatePresence mode="wait">
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setIsModalOpen(false)}
          >
            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-6xl w-full max-h-[90vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute -top-12 right-0 w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center transition-colors z-10"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Previous Button */}
              <button
                onClick={handlePrevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center transition-colors z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              {/* Next Button */}
              <button
                onClick={handleNextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center transition-colors z-10"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>

              {/* Image Container */}
              <div className="relative w-full h-full flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${modalGridIndex}-${modalImageIndex}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    src={imagePool[modalGridIndex][modalImageIndex].url}
                    alt={imagePool[modalGridIndex][modalImageIndex].alt}
                    className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
                    loading="lazy"
                  />
                </AnimatePresence>
              </div>

              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <div className="text-center">
                  <h3 className="text-2xl text-white mb-2">
                    {imagePool[modalGridIndex][modalImageIndex].title}
                  </h3>
                  <div className="flex items-center justify-center gap-2 text-turquoise-light">
                    <MapPin className="w-4 h-4" />
                    <span>{imagePool[modalGridIndex][modalImageIndex].location}</span>
                  </div>
                  <p className="text-white/60 text-sm mt-2">
                    Image {modalImageIndex + 1} of {imagePool[modalGridIndex].length}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
