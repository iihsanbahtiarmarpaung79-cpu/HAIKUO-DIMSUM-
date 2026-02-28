/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuGrid from './components/MenuGrid';
import Gallery from './components/Gallery';
import About from './components/About';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 selection:bg-red-900 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <MenuGrid />
        <Gallery />
        <About />
        
        {/* Simple Location/Reservation Section */}
        <section id="location" className="py-24 px-4 bg-stone-100">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Visit Us Today</h2>
            <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
              We are ready to serve you with the best dimsum in town. 
              For large groups or special events, please make a reservation in advance.
            </p>
            
            <div className="bg-white p-2 rounded-2xl shadow-xl inline-block w-full max-w-4xl overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.990416726588!2d98.6635!3d3.5905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x303131c055555555%3A0x0!2sPetisah%20Medan!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid" 
                width="100%" 
                height="400" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                title="Haikou Dimsum Location"
                className="rounded-xl"
              ></iframe>
            </div>

            <div className="mt-12">
              <a 
                href="https://wa.me/6281265616818"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-red-900 hover:bg-red-800 text-white px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                Make a Reservation
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
