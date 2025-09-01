import React from 'react';
import { ShoppingBag, Star, Heart, Sparkles, Check } from 'lucide-react';
import { useCart, Product } from '../context/CartContext';

const Merch = () => {
  const { addToCart } = useCart();
  const [addedItems, setAddedItems] = React.useState<Set<number>>(new Set());

  const products = [
    {
      id: 1,
      name: 'MPA Luxury Hair - Extensions Premium',
      price: '150,000 FCFA',
      priceValue: 150000,
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'Hair',
      description: 'Extensions de cheveux de qualité premium pour un look glamour'
    },
    {
      id: 2,
      name: 'MPA Cosmetics - Rouge à Lèvres Signature',
      price: '25,000 FCFA',
      priceValue: 25000,
      image: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'Cosmetics',
      description: 'Rouge à lèvres longue tenue dans les teintes signature MPA'
    },
    {
      id: 3,
      name: 'MPA Collection - Robe de Soirée',
      price: '85,000 FCFA',
      priceValue: 85000,
      image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'Fashion',
      description: 'Robe élégante pour vos événements spéciaux'
    },
    {
      id: 4,
      name: 'MPA Cosmetics - Palette Yeux Glamour',
      price: '45,000 FCFA',
      priceValue: 45000,
      image: 'https://images.pexels.com/photos/2533269/pexels-photo-2533269.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'Cosmetics',
      description: 'Palette de fards à paupières aux couleurs vibrantes'
    },
    {
      id: 5,
      name: 'MPA Luxury Hair - Perruque Naturelle',
      price: '200,000 FCFA',
      priceValue: 200000,
      image: 'https://images.pexels.com/photos/3993456/pexels-photo-3993456.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'Hair',
      description: 'Perruque en cheveux naturels, style et qualité garantis'
    },
    {
      id: 6,
      name: 'MPA Collection - Ensemble Casual Chic',
      price: '65,000 FCFA',
      priceValue: 65000,
      image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'Fashion',
      description: 'Ensemble décontracté mais élégant pour le quotidien'
    }
  ];

  const categories = ['Tous', 'Hair', 'Cosmetics', 'Fashion'];
  const [selectedCategory, setSelectedCategory] = React.useState('Tous');

  const filteredProducts = selectedCategory === 'Tous' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    setAddedItems(prev => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(product.id);
        return newSet;
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            MPA Store
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Découvrez la collection exclusive de produits de beauté et mode Marie-Paule Adjé
          </p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 rounded-2xl overflow-hidden border border-gray-700/50 hover:border-pink-400/50 transition-all duration-300 hover:scale-[1.02] group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-bold py-1 px-3 rounded-full">
                    {product.category}
                  </div>
                </div>
                <button className="absolute top-4 left-4 bg-black/50 hover:bg-pink-500 text-white p-2 rounded-full transition-all duration-300">
                  <Heart size={16} />
                </button>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-pink-400 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-400 mb-4 text-sm">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-pink-400">
                    {product.price}
                  </span>
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className={`font-bold py-2 px-6 rounded-full transition-all duration-300 hover:scale-105 flex items-center gap-2 ${
                      addedItems.has(product.id)
                        ? 'bg-green-500 hover:bg-green-600'
                        : 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700'
                    } text-white`}
                  >
                    {addedItems.has(product.id) ? (
                      <>
                        <Check size={16} />
                        Ajouté
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={16} />
                        Acheter
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Brand Story */}
        <section className="mt-20 bg-gradient-to-r from-pink-900/30 to-purple-900/30 rounded-2xl p-12 border border-pink-400/20">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Sparkles className="text-pink-400" size={48} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              L'Histoire de MPA
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed max-w-4xl mx-auto mb-8">
              MPA est née de la passion de Marie-Paule pour la beauté et la mode. Créée à seulement 19 ans, 
              la marque regroupe MPA Luxury Hair, MPA Collection, MPA Cosmetics, Master The Game et Travel with MPA. 
              Chaque produit est conçu avec soin pour révéler la beauté naturelle de chaque femme.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-400">5+</div>
                <div className="text-gray-400">Marques</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400">1000+</div>
                <div className="text-gray-400">Clientes satisfaites</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-400">10+</div>
                <div className="text-gray-400">Années d'expérience</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Merch;