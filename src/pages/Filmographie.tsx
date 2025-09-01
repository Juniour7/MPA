import React from 'react';
import { Calendar, Play, Tv, Film, Video, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Filmographie = () => {
  const series = [
    {
      year: '2010',
      title: 'Teenager',
      role: 'Melissa',
      description: 'Première apparition remarquée dans cette série populaire'
    },
    {
      year: '2021',
      title: 'Impact',
      role: 'Jessica Gradel',
      description: 'Performance captivante dans ce drame social'
    },
    {
      year: '2023',
      title: 'Maquisards',
      role: 'Suzi',
      description: 'Rôle principal dans cette série historique acclamée'
    }
  ];

  const longMetrages = [
    {
      title: 'Les Coups de la vie',
      type: 'Film',
      description: 'Un drame touchant sur les défis de la vie moderne'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Filmographie
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Découvrez le parcours artistique de Marie-Paule à travers ses rôles marquants
          </p>
        </div>

        {/* Séries Section */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-12">
            <Tv className="text-pink-400" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold text-white">Séries</h2>
          </div>
          
          <div className="grid gap-8">
            {series.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-gray-900/50 to-gray-800/50 rounded-2xl p-8 border border-gray-700/50 hover:border-pink-400/50 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-2 px-4 rounded-full">
                      {item.year}
                    </div>
                    <Calendar className="text-pink-400" size={24} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-pink-400 font-semibold mb-3">Rôle: {item.role}</p>
                    <p className="text-gray-300">{item.description}</p>
                  </div>
                  
                  <button className="bg-pink-500 hover:bg-pink-600 text-white p-3 rounded-full transition-all duration-300 hover:scale-110">
                    <Play size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Longs-métrages Section */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-12">
            <Film className="text-purple-400" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold text-white">Longs-métrages</h2>
          </div>
          
          <div className="grid gap-8">
            {longMetrages.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-2xl p-8 border border-gray-700/50 hover:border-purple-400/50 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-2 px-4 rounded-full">
                      {item.type}
                    </div>
                    <Video className="text-purple-400" size={24} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-gray-300">{item.description}</p>
                  </div>
                  
                  <button className="bg-purple-500 hover:bg-purple-600 text-white p-3 rounded-full transition-all duration-300 hover:scale-110">
                    <Play size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action Section */}
        <div className="text-center bg-gradient-to-r from-pink-900/40 to-purple-900/40 rounded-2xl p-12 border border-pink-400/20">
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
      </div>
    </div>
  );
};

export default Filmographie;