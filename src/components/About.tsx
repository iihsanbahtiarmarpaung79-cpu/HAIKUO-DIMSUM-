import { motion } from 'motion/react';
import { Clock, MapPin, Phone } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-4 bg-red-900 text-white relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-amber-400/50" />
            <img
              src="https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?q=80&w=1000&auto=format&fit=crop"
              alt="Chef preparing dimsum"
              referrerPolicy="no-referrer"
              className="rounded-lg shadow-2xl w-full object-cover aspect-[4/3]"
            />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-amber-400/50" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            A Story of <span className="text-amber-400">Tradition</span>
          </h2>
          <p className="text-red-100 text-lg leading-relaxed mb-6">
            Located in the bustling district of Petisah, Haikou Dimsum brings the authentic teahouse experience to Medan. 
            Our name "Haikou" pays homage to the coastal city known for its rich culinary heritage.
          </p>
          <p className="text-red-100 text-lg leading-relaxed mb-8">
            We believe that dimsum is more than just food—it's about gathering, sharing, and "touching the heart" (the literal translation of dim sum). 
            Every basket served at our table is handmade with precision, patience, and passion.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
              <Clock className="text-amber-400 shrink-0" />
              <div>
                <h4 className="font-bold text-lg mb-1">Opening Hours</h4>
                <p className="text-sm text-gray-300">Mon - Sun: 07:00 - 22:00</p>
                <p className="text-sm text-gray-300">Breakfast & Supper Available</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
              <MapPin className="text-amber-400 shrink-0" />
              <div>
                <h4 className="font-bold text-lg mb-1">Location</h4>
                <p className="text-sm text-gray-300">Jl. Rotan No. 1 ABC</p>
                <p className="text-sm text-gray-300">Petisah Tengah, Medan 20111</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
