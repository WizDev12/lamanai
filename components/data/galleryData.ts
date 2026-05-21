// Gallery Data for Cave Tubing Belize
// 
// 🚀 CLOUDINARY OPTIMIZATION
// Images now use base URLs only - transformations are applied dynamically
// via the getCloudinaryUrl() helper function for optimal performance
//
// CLOUDINARY URL STRUCTURE:
// Base URL: https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/v1234567890/folder/image-name.jpg
//
// Dynamic transformation sizes:
// - thumbnail: 400px (gallery grid)
// - full: 1200px (gallery popup/lightbox)
// - card: 800px (cover images)
//
// Usage in components:
// import { getCloudinaryUrl } from '../utils/cloudinary';
// <img src={getCloudinaryUrl(image.src, 'thumbnail')} alt={image.alt} />

export interface GalleryImage {
  src: string; // Base Cloudinary URL - transformations applied dynamically
  alt: string;
  title?: string;
}

export interface TourGallery {
  tourId: number;
  slug: string;
  title: string;
  description: string;
  coverImage: string; // Base Cloudinary URL
  images: GalleryImage[];
}

// 📸 TOUR GALLERIES
// Replace the Unsplash URLs below with your Cloudinary URLs
// Keep 6 images per tour for consistency
export const tourGalleries: TourGallery[] = [
  {
    tourId: 1,
    slug: 'cave-tubing-belize',
    title: 'Cave Tubing Belize',
    description: 'Float through ancient Mayan caves on inner tubes along underground rivers',
    coverImage: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772494/GOPR0543_v86qvz.jpg',
    images: [
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772494/GOPR0543_v86qvz.jpg',
        alt: 'Cave tubing through underground river system',
        title: 'Underground River Adventure'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772492/GOPR0426_bqnwqk.jpg',
        alt: 'Tubing through crystal cave formations',
        title: 'Crystal Cave Formations'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772488/robin-canfield-iq4NMisXz7o-unsplash_a58e3j.jpg',
        alt: 'Jungle trail to cave entrance',
        title: 'Scenic Jungle Hike'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772486/GOPR0597_xuisgt.jpg',
        alt: 'Group tubing adventure',
        title: 'Adventure Group Ready'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772484/GOPR0492_ryfnr8.jpg',
        alt: 'Cave entrance with natural light',
        title: 'Mystical Cave Entrance'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772482/GOPR0173_quxjqx.jpg',
        alt: 'Tropical river with tubes',
        title: 'Relaxing River Float'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772480/GOPR0172_s3tzpv.jpg',
        alt: 'Cave tubing in crystal clear water',
        title: 'Crystal Clear Waters'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772478/557221036_122137611062807491_5012662350395916845_n_uqf5ok.jpg',
        alt: 'Adventure group in cave',
        title: 'Cave Adventure Team'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772476/556692165_122137611320807491_5810888668531880022_n_y9mkqq.jpg',
        alt: 'Tubing through underground caves',
        title: 'Underground Exploration'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772473/555770590_122137611146807491_2446658215336041832_n_dhyxzm.jpg',
        alt: 'Cave tubing journey',
        title: 'Cave Journey'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922286/WhatsApp_Image_2025-12-16_at_3.51.58_PM_m74hfs.jpg',
        alt: 'Cave tubing group adventure',
        title: 'Group Cave Adventure'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922286/WhatsApp_Image_2025-12-16_at_3.51.59_PM_ewuyb1.jpg',
        alt: 'Exploring underground river caves',
        title: 'Cave River Exploration'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922281/WhatsApp_Image_2025-12-16_at_3.52.01_PM00008_lcf8f1.jpg',
        alt: 'Cave tubing through ancient formations',
        title: 'Ancient Cave Formations'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922281/WhatsApp_Image_2025-12-16_at_3.52.00_PM_imz9jg.jpg',
        alt: 'Tubing in underground cave system',
        title: 'Underground Cave System'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922280/WhatsApp_Image_2025-12-16_at_3.52.02_PM895645478_jvsuc6.jpg',
        alt: 'Cave tubing adventure experience',
        title: 'Cave Adventure Experience'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922281/WhatsApp_Image_2025-12-16_at_3.52.00_PM000_z77npb.jpg',
        alt: 'Floating through cave chambers',
        title: 'Cave Chamber Float'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922281/WhatsApp_Image_2025-12-16_at_3.52.00_PM0_vm8i6l.jpg',
        alt: 'Cave tubing in pristine waters',
        title: 'Pristine Cave Waters'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922280/WhatsApp_Image_2025-12-16_at_3.52.02_PM343431_r3uw80.jpg',
        alt: 'Adventure in underground caves',
        title: 'Underground Adventure'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922280/WhatsApp_Image_2025-12-16_at_3.52.01_PM2341_umvqoo.jpg',
        alt: 'Cave tubing with headlamps',
        title: 'Illuminated Cave Journey'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922281/WhatsApp_Image_2025-12-16_at_3.52.01_PM234_ukoffq.jpg',
        alt: 'Exploring Mayan cave systems',
        title: 'Mayan Cave Systems'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922280/WhatsApp_Image_2025-12-16_at_3.52.01_PM34545_nfajmq.jpg',
        alt: 'Cave tubing through stalactites',
        title: 'Stalactite Passage'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922280/WhatsApp_Image_2025-12-16_at_3.52.02_PM3453_ciezv6.jpg',
        alt: 'Underground river cave tubing',
        title: 'River Cave Journey'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922280/WhatsApp_Image_2025-12-16_at_3.52.01_PM0876_hrvb6w.jpg',
        alt: 'Cave tubing adventure team',
        title: 'Adventure Team Experience'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922280/111_niwnto.jpg',
        alt: 'Cave exploration on tubes',
        title: 'Cave Exploration'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765922280/WhatsApp_Image_2025-12-16_at_3.52.02_PM345343.jpg',
        alt: 'Memorable cave tubing moments',
        title: 'Unforgettable Moments'
      }
    ]
  },
  {
    tourId: 2,
    slug: 'xunantunich-belize',
    title: 'Xunantunich Mayan Ruins',
    description: 'Explore the magnificent El Castillo temple and ancient Mayan civilization',
    coverImage: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772219/xunan01_ocragj.png',
    images: [
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772219/xunan01_ocragj.png',
        alt: 'El Castillo pyramid at Xunantunich',
        title: 'El Castillo Temple'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772216/p1065784_mbr1bp.jpg',
        alt: 'Mayan temple structures',
        title: 'Ancient Mayan Architecture'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772214/xunantunich_nwam56.jpg',
        alt: 'View from temple summit',
        title: 'Panoramic Jungle Views'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772212/xunantunich-mayan-ruin-belize_xxmbbt.jpg',
        alt: 'Mayan hieroglyphics and carvings',
        title: 'Ancient Hieroglyphics'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772210/mayaruin2_qvfahg.png',
        alt: 'Hand-cranked ferry crossing',
        title: 'Traditional Ferry Crossing'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772208/ch1_qzkkki.jpg',
        alt: 'Tourists exploring Mayan plaza',
        title: 'Exploring The Great Plaza'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772206/CABZJOURN-2_vecnq7.jpg',
        alt: 'Xunantunich temple complex',
        title: 'Temple Complex'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772205/96A3953_m9hizf.jpg',
        alt: 'Ancient Mayan city',
        title: 'Ancient City Exploration'
      }
    ]
  },
  {
    tourId: 3,
    slug: 'atm-cave',
    title: 'ATM Cave Expedition',
    description: 'Belize\'s most famous cave with ancient Mayan artifacts and the Crystal Maiden',
    coverImage: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772201/atm-cave-edited_jprno4.png',
    images: [
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772201/atm-cave-edited_jprno4.png',
        alt: 'ATM Cave crystal formations',
        title: 'Cave Crystal Formations'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772200/offering-cave-belize-pottery-02_1_wrfl7f.jpg',
        alt: 'Ancient Mayan pottery in cave',
        title: 'Ancient Mayan Artifacts'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772197/ATM-Entrance-1_nygasg.jpg',
        alt: 'ATM Cave entrance',
        title: 'Cave Entrance'
      }
    ]
  },
  {
    tourId: 4,
    slug: 'tikal-from-belize',
    title: 'Tikal Guatemala',
    description: 'Journey to the legendary Tikal pyramids in Guatemala',
    coverImage: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772194/pawel-wieladek-zY-86AGUDGc-unsplash_ijzoac.jpg',
    images: [
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772194/pawel-wieladek-zY-86AGUDGc-unsplash_ijzoac.jpg',
        alt: 'Tikal Temple IV rising above jungle',
        title: 'Temple IV Majesty'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772193/pawel-wieladek-EEPqrLYe4T0-unsplash_btppjc.jpg',
        alt: 'Great Plaza at Tikal',
        title: 'The Great Plaza'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772190/cavebranch1-tikal2_st0ixr.png',
        alt: 'Mayan pyramid through trees',
        title: 'Temples in Jungle Canopy'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772188/cavebranch1-tikal1_pzvjfg.png',
        alt: 'View from pyramid summit',
        title: 'Summit Views'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772187/florian-delee-OsH5CltsMGs-unsplash_aetqhb.jpg',
        alt: 'Tourists at Tikal ruins',
        title: 'Exploring Ancient City'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772185/florian-delee-iEblUBoGObs-unsplash_1_qjltfw.jpg',
        alt: 'Wildlife at Tikal',
        title: 'Jungle Wildlife'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772183/cavebranch1-tikal3_z2vyop.png',
        alt: 'Tikal temple complex',
        title: 'Ancient Temple Complex'
      }
    ]
  },
  {
    tourId: 5,
    slug: 'jungle-zip-line',
    title: 'Jungle Zip Line',
    description: 'Soar through the jungle canopy on thrilling zipline cables',
    coverImage: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772179/robin-canfield-iq4NMisXz7o-unsplash_swofiq.jpg',
    images: [
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772179/robin-canfield-iq4NMisXz7o-unsplash_swofiq.jpg',
        alt: 'Ziplining through jungle canopy',
        title: 'Canopy Adventure'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772177/GOPR0666_b9cswl.jpg',
        alt: 'Zipline adventure in Belize jungle',
        title: 'Jungle Zipline Experience'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772175/GOPR0685_qnpaiu.jpg',
        alt: 'Soaring through treetops',
        title: 'Treetop Adventure'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772173/GOPR0680_zqbdet.jpg',
        alt: 'Zipline platform in trees',
        title: 'Platform Views'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772171/GOPR0670_nh2tvy.jpg',
        alt: 'High-speed zipline action',
        title: 'Adrenaline Rush'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765772170/GOPR0651_us0ffz.jpg',
        alt: 'Group zipline adventure',
        title: 'Adventure Team'
      }
    ]
  },
  {
    tourId: 6,
    slug: '5-mile-cave-kayaking',
    title: '5 Mile Cave Kayaking',
    description: 'Paddle through the longest navigable cave river in Belize',
    coverImage: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771956/WhatsApp_Image_2025-05-29_at_11.50.40_PM_2_f9axkk.jpg',
    images: [
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771956/WhatsApp_Image_2025-05-29_at_11.50.40_PM_2_f9axkk.jpg',
        alt: 'Kayaking in cave river',
        title: 'Underground Kayaking'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771954/WhatsApp_Image_2025-05-29_at_11.50.37_PM_kww0w7.jpg',
        alt: 'Cave formations by headlamp',
        title: 'Illuminated Formations'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771952/WhatsApp_Image_2025-05-29_at_11.48.08_PM_2_dercpt.jpg',
        alt: 'Cave chamber with kayak',
        title: 'Massive Cave Chambers'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771950/WhatsApp_Image_2025-05-29_at_11.48.09_PM_efsqmh.jpg',
        alt: 'Crystal clear cave water',
        title: 'Pristine Underground Waters'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771949/WhatsApp_Image_2025-05-29_at_11.48.07_PM_on0hgt.jpg',
        alt: 'Barton Creek entrance',
        title: 'Cave Entrance'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771947/WhatsApp_Image_2025-05-29_at_11.48.02_PM_i1xwde.jpg',
        alt: 'Mayan pottery in cave',
        title: 'Ancient Mayan Artifacts'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771945/WhatsApp_Image_2025-05-29_at_11.47.57_PM_mvhyqk.jpg',
        alt: 'Paddling through cave system',
        title: 'Cave Kayaking Adventure'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771943/WhatsApp_Image_2025-05-29_at_11.47.58_PM_gswbrf.jpg',
        alt: 'Exploring underground river',
        title: 'Underground River Exploration'
      }
    ]
  },
  {
    tourId: 7,
    slug: 'jungle-atv',
    title: 'Jungle ATV Adventure',
    description: 'Navigate jungle trails and river crossings on powerful ATVs',
    coverImage: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771940/Jungle-ATV-Mahogany-Bay-Honduras_x394uh.jpg',
    images: [
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771940/Jungle-ATV-Mahogany-Bay-Honduras_x394uh.jpg',
        alt: 'ATV on jungle trail',
        title: 'Off-Road Adventure'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771939/ATV-Riding-in-Belize_fi682w.jpg',
        alt: 'Jungle trail path',
        title: 'Rainforest Trails'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771937/2000x2000-0-70-49d922f33f0d8185ecb02bd44b5f0d42_tyk39x.jpg',
        alt: 'River crossing on ATV',
        title: 'Water Crossings'
      }
    ]
  },
  {
    tourId: 8,
    slug: 'crystal-cave',
    title: 'Crystal Cave Expedition',
    description: 'Explore pristine cave chambers filled with sparkling crystal formations',
    coverImage: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771932/20221207_120713_pkmlep.jpg',
    images: [
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771932/20221207_120713_pkmlep.jpg',
        alt: 'Sparkling crystal formations',
        title: 'Crystal Wonderland'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771930/20221207_120948_tsyjuq.jpg',
        alt: 'Massive stalactites',
        title: 'Geological Marvels'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771926/20221207_120607_elcyrt.jpg',
        alt: 'Underground pool in cave',
        title: 'Underground Pools'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771924/20221207_105141_fycst2.jpg',
        alt: 'Cave exploration route',
        title: 'Spelunking Adventure'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771920/20221207_113255_byqfuw.jpg',
        alt: 'Jungle hike to cave',
        title: 'Rainforest Trek'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771917/offering-cave-belize-pottery-02_ogm4fq.jpg',
        alt: 'Mayan artifacts in cave',
        title: 'Ancient Mayan Pottery'
      }
    ]
  },
  {
    tourId: 9,
    slug: 'belize-zoo-altun-ha',
    title: 'Belize Zoo & Altun Ha',
    description: 'Combine wildlife encounters with ancient Mayan ruins exploration',
    coverImage: 'https://images.unsplash.com/photo-1557560395-6a53802c03ce?w=800&q=80',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1557560395-6a53802c03ce?w=1200&q=80',
        alt: 'Jaguar at Belize Zoo',
        title: 'Majestic Jaguars'
      },
      {
        src: 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=1200&q=80',
        alt: 'Tropical birds at zoo',
        title: 'Colorful Macaws'
      },
      {
        src: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?w=1200&q=80',
        alt: 'Altun Ha temple',
        title: 'Altun Ha Ruins'
      },
      {
        src: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1200&q=80',
        alt: 'Temple of the Masonry Altars',
        title: 'Temple of Masonry Altars'
      },
      {
        src: 'https://images.unsplash.com/photo-1506829182665-5edd3d6e3eb9?w=1200&q=80',
        alt: 'Tapir at Belize Zoo',
        title: 'Endangered Tapirs'
      },
      {
        src: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?w=1200&q=80',
        alt: 'Exploring Mayan plaza',
        title: 'Ancient Plaza Exploration'
      }
    ]
  },
  {
    tourId: 10,
    slug: 'pine-ridge-package',
    title: 'Pine Ridge Package',
    description: 'Full-day mountain adventure with waterfalls and cave exploration',
    coverImage: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771886/Big-Rock-Falls-in-the-Mountain-Pine-Ridge-Forest-Reserve-Cayo-Belize_r4fapg.webp',
    images: [
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771886/Big-Rock-Falls-in-the-Mountain-Pine-Ridge-Forest-Reserve-Cayo-Belize_r4fapg.webp',
        alt: 'Big Rock Falls waterfall',
        title: 'Big Rock Falls'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771868/BigRockFalls_DSC4414_300rgb-1_vpr31h.jpg',
        alt: 'Big Rock Falls pool',
        title: 'Natural Swimming Pool'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771867/belize-grand-jaguar-tours_bif-rock-falls-pine-ridge1_vtvmpr.jpg',
        alt: 'Mountain Pine Ridge waterfall',
        title: 'Cascade Paradise'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771865/458542131_917886037034367_5173860859398982782_n_ypgsq3.jpg',
        alt: 'Pine Ridge mountain scenery',
        title: 'Mountain Pine Forest'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771864/458495410_917886017034369_255043436152936808_n_tijujj.jpg',
        alt: 'Rio Frio cave entrance',
        title: 'Rio Frio Cave'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771863/458392444_917886020367702_5358533847029955110_n_s6pcfr.jpg',
        alt: 'Mountain valley views',
        title: 'Valley Panoramas'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771861/458291986_917886043701033_8159291097870772216_n_muvigu.jpg',
        alt: 'Waterfall adventure',
        title: 'Waterfall Exploration'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771860/287718124_1344079896068327_4459918100573811236_n_l3ucu6.jpg',
        alt: 'Pine Ridge cave system',
        title: 'Cave Exploration'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771859/454548341_807596978152920_8173637872044971403_n_khpala.jpg',
        alt: 'Mountain forest trails',
        title: 'Forest Trails'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765771858/135231721_3783927255006414_3260064260748941307_o_xkcv7g.jpg',
        alt: 'Pine Ridge adventure group',
        title: 'Group Adventure'
      }
    ]
  },
  {
    tourId: 11,
    slug: 'caracol-package',
    title: 'Caracol Package',
    description: 'Discover Belize\'s largest Mayan site deep in the jungle',
    coverImage: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765777601/caracol-img7_e5lylt.jpg',
    images: [
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765777601/caracol-img7_e5lylt.jpg',
        alt: 'Caracol Caana pyramid',
        title: 'Caana Sky Palace'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765777594/caracol-img5_ie9jbn.jpg',
        alt: 'Mayan plaza at Caracol',
        title: 'Central Plaza'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765777597/caracol-img6_am36zs.jpg',
        alt: 'Ancient temple structures',
        title: 'Temple Complex'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765777591/caracol-img3_c4rziz.jpg',
        alt: 'Exploring Caracol ruins',
        title: 'Ancient City Exploration'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765777587/caracol-img4_xkjgju.jpg',
        alt: 'Mayan architecture details',
        title: 'Architectural Wonders'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765777582/caracol-img2_sq0s9a.jpg',
        alt: 'View from pyramid top',
        title: 'Summit Views'
      },
      {
        src: 'https://res.cloudinary.com/dbprf7diz/image/upload/v1765777580/caracol-img1_psec6q.jpg',
        alt: 'Journey through jungle to Caracol',
        title: 'Jungle Route'
      }
    ]
  }
];

// Helper function to get gallery by slug
export function getGalleryBySlug(slug: string): TourGallery | undefined {
  return tourGalleries.find(gallery => gallery.slug === slug);
}

// Helper function to get gallery by tour ID
export function getGalleryById(tourId: number): TourGallery | undefined {
  return tourGalleries.find(gallery => gallery.tourId === tourId);
}
