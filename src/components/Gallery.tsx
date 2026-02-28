import { motion } from 'motion/react';

const galleryImages = [
  {
    src: "https://image.pollinations.ai/prompt/busy%20dimsum%20restaurant%20interior%20warm%20lighting%20people%20eating%20chinese%20teahouse%20atmosphere?n=20",
    alt: "Restaurant Atmosphere",
    span: "col-span-1 md:col-span-2 row-span-2"
  },
  {
    src: "https://image.pollinations.ai/prompt/bamboo%20steamers%20stacked%20high%20with%20steam%20rising%20dimsum%20kitchen%20close%20up?n=21",
    alt: "Steaming Dimsum",
    span: "col-span-1 row-span-1"
  },
  {
    src: "https://image.pollinations.ai/prompt/chef%20hand%20folding%20dumplings%20making%20dimsum%20flour%20dust%20kitchen%20action%20shot?n=22",
    alt: "Handmade with Love",
    span: "col-span-1 row-span-1"
  },
  {
    src: "https://image.pollinations.ai/prompt/table%20full%20of%20dimsum%20dishes%20tea%20pot%20chopsticks%20feast%20top%20view%20flatlay?n=23",
    alt: "Dimsum Feast",
    span: "col-span-1 md:col-span-2 row-span-1"
  },
  {
    src: "https://image.pollinations.ai/prompt/pouring%20chinese%20tea%20from%20porcelain%20pot%20into%20cup%20dimsum%20background?n=24",
    alt: "Chinese Tea",
    span: "col-span-1 row-span-1"
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-red-900 mb-4">Our Gallery</h2>
          <div className="w-24 h-1 bg-amber-400 mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A glimpse into our kitchen, our atmosphere, and the joy of sharing good food.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-xl group ${image.span}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl tracking-wider">
                  {image.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
