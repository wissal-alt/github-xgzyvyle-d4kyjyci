import { useTheme } from '../context/ThemeContext';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

const Star = ({ x, y, delay }: { x: number; y: number; delay: number }) => (
  <motion.div
    initial={{ opacity: 1, scale: 1, x: x, y: y }}
    animate={{ opacity: 0, scale: 0, x: x + (Math.random() - 0.5) * 100, y: y - Math.random() * 100 }}
    transition={{ duration: 0.8, delay, ease: 'easeOut' }}
    className="pointer-events-none fixed"
  >
    <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  </motion.div>
);

export default function Footer() {
  const { isDark } = useTheme();
  const [stars, setStars] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);
  const [nextId, setNextId] = useState(0);

  const handleWissiHover = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const distance = 20;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;

      const newStar = {
        id: nextId + i,
        x,
        y,
        delay: i * 0.05,
      };

      setStars((prev) => [...prev, newStar]);
    }

    setNextId((prev) => prev + 8);

    setTimeout(() => {
      setStars((prev) => prev.slice(8));
    }, 900);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className={`${isDark ? 'bg-[#0a0a1a]' : 'bg-stone-50'} transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <img
              src="/retouch_2025111011403977.png"
              alt="PGD Wooden House Logo"
              className="w-32 h-auto mb-2"
            />
            <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Crafted with dedication in Jepara, Indonesia.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-amber-900'}`} style={{ fontFamily: "'DM Serif Text', serif" }}>
              Quick Links
            </h4>
            <nav className="space-y-3">
              {['home', 'collections', 'products', 'about', 'faq', 'consultation', 'rare-finds', 'contact'].map((link) => (
                <button
                  key={link}
                  onClick={() => scrollToSection(link)}
                  className={`block text-sm transition-colors duration-200 capitalize ${
                    isDark
                      ? 'text-gray-400 hover:text-amber-500'
                      : 'text-gray-600 hover:text-amber-900'
                  }`}
                >
                  {link.replace('-', ' ')}
                </button>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-amber-900'}`} style={{ fontFamily: "'DM Serif Text', serif" }}>
              Contact
            </h4>
            <div className="space-y-3">
              <a href="mailto:info@pgdwoodenhouse.com" className={`flex items-center gap-3 text-sm transition-colors duration-200 ${
                isDark ? 'text-gray-400 hover:text-amber-500' : 'text-gray-600 hover:text-amber-900'
              }`}>
                <Mail className="w-4 h-4" />
                info@pgdwoodenhouse.com
              </a>
              <a href="tel:081328835401" className={`flex items-center gap-3 text-sm transition-colors duration-200 ${
                isDark ? 'text-gray-400 hover:text-amber-500' : 'text-gray-600 hover:text-amber-900'
              }`}>
                <Phone className="w-4 h-4" />
                081328835401
              </a>
              <div className={`flex items-start gap-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Jepara, Central Java 59431, Indonesia</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-amber-900'}`} style={{ fontFamily: "'DM Serif Text', serif" }}>
              Business Hours
            </h4>
            <div className={`text-sm space-y-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              <p>Monday - Friday</p>
              <p>9:00 AM - 6:00 PM</p>
              <p className="pt-2">Saturday - Sunday</p>
              <p>Closed</p>
            </div>
          </div>
        </div>

        <div className={`border-t ${isDark ? 'border-gray-800' : 'border-stone-200'} pt-8 pb-6`}>
          <p className={`text-sm text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            © 2025 PGD Wooden House. All rights reserved.
          </p>
        </div>

        <div className={`text-center text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
          <span>Powered by </span>
          <a
            href="https://wissi.space"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={handleWissiHover}
            className="wissi-glow cursor-pointer hover:opacity-80 transition-opacity"
          >
            Wissi
          </a>
          {stars.map((star) => (
            <Star key={star.id} x={star.x} y={star.y} delay={star.delay} />
          ))}
        </div>
      </div>
    </footer>
  );
}
