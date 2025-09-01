import React from 'react';
import { Star, Award, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Biographie = () => {
  const achievements = [
    {
      year: '2012',
      title: 'Révélation dans Teenager',
      description: 'Première apparition remarquée dans le rôle de Melissa'
    },
    {
      year: '2013',
      title: 'Miss District de Marcory',
      description: 'Élue Miss District, confirmant son influence dans la mode'
    },
    {
      year: '2019',
      title: 'Lancement de MPA',
      description: 'Création de sa marque entrepreneuriale à 19 ans'
    },
    {
      year: '2023',
      title: 'Maquisards',
      description: 'Rôle principal de Suzi dans cette série acclamée'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Biographie
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            L'histoire d'une femme d'exception qui a su conquérir les écrans et l'entrepreneuriat
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Photo and Basic Info */}
          <div className="space-y-8">
            <div className="relative">
              <div className="aspect-[3/4] bg-gradient-to-br from-pink-900/20 to-purple-900/20 rounded-2xl overflow-hidden">
                <img
                  src="/images/Marie Paule Ad.jpg"
                  alt="Marie-Paule Adjé"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 rounded-2xl p-8 border border-gray-700/50">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Star className="text-pink-400" size={24} />
                Informations
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="text-purple-400" size={20} />
                  <span className="text-gray-300">Née le 17 juillet 1994</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="text-pink-400" size={20} />
                  <span className="text-gray-300">Côte d'Ivoire</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="text-purple-400" size={20} />
                  <span className="text-gray-300">Miss District de Marcory 2013</span>
                </div>
              </div>
            </div>
          </div>

          {/* Biography Content */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 rounded-2xl p-8 border border-gray-700/50">
              <h3 className="text-2xl font-bold text-white mb-6">Parcours Artistique</h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                Marie-Paule Adjé, née le 17 juillet 1994, est une actrice, chroniqueuse télé, 
                mannequin et entrepreneure ivoirienne. Révélée en 2012 dans la série Teenager, 
                puis dans Impact : rêves brisés (Maquisard) où elle incarne Suzi, elle s'impose 
                comme l'une des figures montantes du cinéma ivoirien.
              </p>
              <p className="text-gray-300 leading-relaxed">
                En 2013, elle est élue Miss District de Marcory, confirmant son influence dans 
                la mode et l'audiovisuel. Elle est ancienne chroniqueuse mode à C'Midi et à Life TV.
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-900/30 to-purple-900/30 rounded-2xl p-8 border border-pink-400/20">
              <h3 className="text-2xl font-bold text-white mb-6">Entrepreneuriat</h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                À seulement 19 ans, Marie-Paule Adjé se lance dans l'entrepreneuriat dans le 
                domaine de la mode. Malgré des débuts difficiles, elle parvient à se faire un 
                nom grâce au soutien de sa famille et de ses proches.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Elle fonde par la suite MPA, une marque regroupant MPA Luxury Hair, MPA Collection, 
                MPA Cosmetics, Master The Game et Travel with MPA devenant ainsi une référence 
                dans le secteur de la beauté en Côte d'Ivoire.
              </p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <section className="mt-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">
            Moments Clés
          </h2>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-pink-500 to-purple-600"></div>
            
            <div className="space-y-12">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 rounded-2xl p-6 border border-gray-700/50 hover:border-pink-400/50 transition-all duration-300">
                      <h3 className="text-xl font-bold text-white mb-2">{achievement.title}</h3>
                      <p className="text-gray-300">{achievement.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-3 px-6 rounded-full shadow-lg">
                      {achievement.year}
                    </div>
                  </div>
                  
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="mt-20">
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
        </section>
      </div>
    </div>
  );
};

export default Biographie;