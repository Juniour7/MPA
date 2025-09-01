import React from 'react';
import { Play, Instagram, Facebook, Youtube, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Accueil = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-900/50 to-purple-900/50 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/images/Marie Paule.jpg')`,
          }}
        ></div>
        
        <div className="relative z-20 text-center px-6">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom duration-1000">
            MARIE-PAULE
          </h1>
          <h2 className="text-3xl md:text-5xl font-light mb-8 text-white animate-in fade-in slide-in-from-bottom duration-1000 delay-300">
            ADJÉ
          </h2>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom duration-1000 delay-500">
            Actrice • Entrepreneure • Icône Mode
          </p>
        </div>
      </section>

      {/* Latest Film Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Dernier Film
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <div className="aspect-video bg-gray-800 rounded-2xl overflow-hidden shadow-2xl">
                <iframe
                  src="https://www.youtube.com/embed/lOvL289FMEk"
                  title="Maquisards - Rôle de Suzi"
                  className="w-full h-full"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-bold text-white">
                Maquisards
              </h3>
              <p className="text-xl text-pink-400 font-semibold">
                Rôle de Suzi
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Découvrez Marie-Paule dans son rôle captivant de Suzi dans la série "Maquisards". 
                Une performance remarquable qui confirme son talent d'actrice et sa place dans 
                l'industrie cinématographique ivoirienne.
              </p>
              <a
                href="https://www.youtube.com/watch?v=lOvL289FMEk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 hover:scale-105"
              >
                <Play size={20} />
                Regarder maintenant
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Suivez-moi
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <a
              href="https://www.instagram.com/mariepauleadje"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center p-6 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-2xl hover:from-pink-500/30 hover:to-purple-500/30 transition-all duration-300 hover:scale-105"
            >
              <Instagram size={48} className="text-pink-400 mb-4 group-hover:scale-110 transition-transform" />
              <span className="text-white font-semibold">Instagram</span>
            </a>
            
            <a
              href="https://www.facebook.com/profile.php?id=100044270927445"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center p-6 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-2xl hover:from-blue-500/30 hover:to-indigo-500/30 transition-all duration-300 hover:scale-105"
            >
              <Facebook size={48} className="text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
              <span className="text-white font-semibold">Facebook</span>
            </a>
            
            <a
              href="https://www.tiktok.com/@mariepauleadje_compteoff"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center p-6 bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-2xl hover:from-red-500/30 hover:to-pink-500/30 transition-all duration-300 hover:scale-105"
            >
              <div className="w-12 h-12 mb-4 flex items-center justify-center">
                <span className="text-3xl group-hover:scale-110 transition-transform">🎵</span>
              </div>
              <span className="text-white font-semibold">TikTok</span>
            </a>
            
            <a
              href="https://www.youtube.com/@mariepauleadje"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center p-6 bg-gradient-to-br from-red-600/20 to-red-500/20 rounded-2xl hover:from-red-600/30 hover:to-red-500/30 transition-all duration-300 hover:scale-105"
            >
              <Youtube size={48} className="text-red-400 mb-4 group-hover:scale-110 transition-transform" />
              <span className="text-white font-semibold">YouTube</span>
            </a>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-pink-900/40 to-purple-900/40">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Prêt à collaborer ?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Contactez-moi pour vos projets de partenariat de marque et découvrons ensemble 
            comment nous pouvons créer quelque chose d'extraordinaire.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 hover:scale-105 text-lg"
          >
            Démarrer une collaboration
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Accueil;