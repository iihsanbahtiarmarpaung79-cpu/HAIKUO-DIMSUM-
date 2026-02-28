import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';

const menuCategories = [
  { id: 'all', name: 'All Menu' },
  { id: 'signature', name: 'Signature Dimsum' },
  { id: 'lobak', name: 'Lobak & Keladi' },
  { id: 'puff', name: 'Puff & Tart' },
];

const initialMenuData = {
  signature: [
    {
      id: 1,
      name: "Siomay Udang",
      description: "Steamed shrimp dumplings topped with tobiko.",
      price: "28k",
      image: "/images/menu-1.png",
      popular: true
    },
    {
      id: 2,
      name: "Hakau",
      description: "Crystal shrimp dumplings with translucent skin.",
      price: "30k",
      image: "/images/menu-2.png",
      popular: true
    },
    {
      id: 3,
      name: "Lumpia Kulit Tahu",
      description: "Fried beancurd skin rolls filled with savory shrimp.",
      price: "26k",
      image: "/images/menu-3.png",
      popular: false
    },
    {
      id: 4,
      name: "Bakpao Telur Asin",
      description: "Steamed buns with flowing salted egg yolk custard.",
      price: "25k",
      image: "/images/menu-4.png",
      popular: true
    },
    {
      id: 5,
      name: "Ceker Ayam",
      description: "Braised chicken feet in savory black bean sauce.",
      price: "24k",
      image: "/images/menu-5.png",
      popular: false
    },
    {
      id: 6,
      name: "Bubur Ayam Phitan",
      description: "Silky porridge with century egg and shredded chicken.",
      price: "32k",
      image: "/images/menu-6.png",
      popular: false
    }
  ],
  lobak: [
    {
      id: 7,
      name: "Lobak Goreng XO Telur",
      description: "Fried radish cake with XO sauce and egg.",
      price: "22k",
      image: "/images/menu-7.png",
      popular: true
    },
    {
      id: 8,
      name: "Lobak Goreng XO Seafood",
      description: "Fried radish cake with XO sauce and seafood.",
      price: "25k",
      image: "/images/menu-8.png",
      popular: false
    },
    {
      id: 9,
      name: "Lobak Goreng Biasa",
      description: "Classic fried radish cake.",
      price: "17k",
      image: "/images/menu-9.png",
      popular: false
    },
    {
      id: 10,
      name: "Lobak Keladi Panggang",
      description: "Roasted radish and yam cake.",
      price: "17k",
      image: "/images/menu-10.png",
      popular: false
    },
    {
      id: 11,
      name: "Keladi Ukok",
      description: "Savory yam cake delicacy.",
      price: "22k",
      image: "/images/menu-11.png",
      popular: true
    },
    {
      id: 12,
      name: "Irisan Keladi Goreng Wangi",
      description: "Fragrant fried yam slices.",
      price: "17k",
      image: "/images/menu-12.png",
      popular: false
    }
  ],
  puff: [
    {
      id: 13,
      name: "Pastel Ayam Merah",
      description: "Pastry filled with savory red chicken.",
      price: "25k",
      image: "/images/menu-13.png",
      popular: true
    },
    {
      id: 14,
      name: "Curry Puff Ayam Lada Hitam",
      description: "Black pepper chicken curry puff.",
      price: "15k",
      image: "/images/menu-14.png",
      popular: false
    },
    {
      id: 15,
      name: "Curry Puff Ayam",
      description: "Classic chicken curry puff.",
      price: "15k",
      image: "/images/menu-15.png",
      popular: true
    },
    {
      id: 16,
      name: "Curry Puff Sayur",
      description: "Vegetable curry puff.",
      price: "17k",
      image: "/images/menu-16.png",
      popular: false
    }
  ]
};

export default function MenuGrid() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [menuItemsData, setMenuItemsData] = useState(initialMenuData);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch('/api/menu')
      .then(res => {
        if (res.ok) return res.json();
        throw new Error('Failed to fetch menu');
      })
      .then(data => setMenuItemsData(data))
      .catch(err => console.error('Using initial menu data:', err));
  }, []);

  const getDisplayItems = () => {
    if (activeCategory === 'all') {
      return [
        ...menuItemsData.signature,
        ...menuItemsData.lobak,
        ...menuItemsData.puff
      ];
    }
    return menuItemsData[activeCategory as keyof typeof menuItemsData];
  };

  return (
    <section id="menu" className="py-24 px-4 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-red-900 mb-4">Our Menu</h2>
          <div className="w-24 h-1 bg-amber-400 mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Handcrafted daily using the freshest ingredients. Our menu combines traditional recipes with a touch of modern flair.
          </p>
          
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4">
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-red-900 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-600 hover:bg-red-50 hover:text-red-800 border border-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {getDisplayItems().map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.currentTarget.src = "https://picsum.photos/seed/food/800/600";
                    }}
                  />
                  {item.popular && (
                    <div className="absolute top-4 right-4 bg-amber-400 text-red-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                      Best Seller
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <button 
                      onClick={() => {
                        addToCart({
                          id: item.id,
                          name: item.name,
                          price: item.price,
                          image: item.image
                        });
                        alert('Added to cart!');
                      }}
                      className="w-full bg-white text-red-900 font-medium py-3 rounded-xl hover:bg-amber-50 transition-colors"
                    >
                      Add to Order
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif font-bold text-gray-900 group-hover:text-red-800 transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-lg font-bold text-amber-600">{item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 text-red-900 font-medium border-b-2 border-red-900 pb-1 hover:text-amber-600 hover:border-amber-600 transition-colors">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}
