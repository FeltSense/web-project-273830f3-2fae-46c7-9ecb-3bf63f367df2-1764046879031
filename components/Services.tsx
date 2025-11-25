import React from 'react';
import Image from 'next/image';
import { Calendar, Wine, ChefHat, Sparkles } from 'lucide-react';

const Services = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-r from-amber-100 to-orange-100">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold italic tracking-wide text-amber-900 mb-4">
            Nos Services Élégants
          </h2>
          <p className="text-xl text-amber-700 max-w-2xl mx-auto font-light">
            Une expérience culinaire sophistiquée à chaque visite
          </p>
        </div>
        
        {/* Bento Grid Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Featured Card 1 - Large with Image (Spans 2 columns) */}
          <div className="lg:col-span-2 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-amber-100 overflow-hidden hover:shadow-2xl hover:scale-105 hover:border-amber-300 transition-all duration-500 group">
            <div className="relative h-64">
              <Image 
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80" 
                alt="Restaurant dining experience"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 flex items-center gap-4">
                <div className="w-16 h-16 bg-amber-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold italic tracking-wide text-white mb-1">
                    Réservation en Ligne
                  </h3>
                  <p className="text-cream-100 font-light text-sm">
                    Système intelligent avec sélection de date et heure
                  </p>
                </div>
              </div>
            </div>
            <div className="p-8">
              <p className="text-amber-700 font-light leading-relaxed">
                Notre système de réservation sophistiqué vous permet de choisir votre table préférée, 
                de sélectionner l'ambiance désirée et de personnaliser votre expérience culinaire. 
                Recevez des confirmations instantanées et des rappels élégants avant votre visite.
              </p>
            </div>
          </div>

          {/* Small Icon Card 1 */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-amber-100 p-8 hover:shadow-2xl hover:scale-105 hover:border-amber-300 transition-all duration-500 group">
            <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-600 group-hover:scale-110 transition-all duration-500">
              <Wine className="w-8 h-8 text-orange-500 group-hover:text-white transition-colors duration-500" />
            </div>
            <h3 className="text-2xl font-bold italic tracking-wide text-amber-900 mb-3">
              Menu & Accords Mets-Vins
            </h3>
            <p className="text-amber-700 font-light leading-relaxed">
              Explorez notre carte multi-sections avec suggestions d'accords parfaits et tarification transparente. 
              Chaque plat raconte une histoire gastronomique.
            </p>
          </div>

          {/* Small Icon Card 2 */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-amber-100 p-8 hover:shadow-2xl hover:scale-105 hover:border-amber-300 transition-all duration-500 group">
            <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-600 group-hover:scale-110 transition-all duration-500">
              <ChefHat className="w-8 h-8 text-orange-500 group-hover:text-white transition-colors duration-500" />
            </div>
            <h3 className="text-2xl font-bold italic tracking-wide text-amber-900 mb-3">
              Notre Chef & Philosophie
            </h3>
            <p className="text-amber-700 font-light leading-relaxed">
              Découvrez l'artiste derrière chaque création, sa vision culinaire inspirée des traditions françaises 
              et son engagement envers l'excellence gastronomique.
            </p>
          </div>

          {/* Featured Card 2 - Large with Image (Spans 2 columns) */}
          <div className="lg:col-span-2 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-amber-100 overflow-hidden hover:shadow-2xl hover:scale-105 hover:border-amber-300 transition-all duration-500 group">
            <div className="relative h-64">
              <Image 
                src="https://images.unsplash.com/photo-1519167758481-83f29da8fd37?w=800&q=80" 
                alt="Private dining and events"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 flex items-center gap-4">
                <div className="w-16 h-16 bg-amber-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold italic tracking-wide text-white mb-1">
                    Espaces Privés & Événements
                  </h3>
                  <p className="text-cream-100 font-light text-sm">
                    Réservation exclusive pour vos moments inoubliables
                  </p>
                </div>
              </div>
            </div>
            <div className="p-8">
              <p className="text-amber-700 font-light leading-relaxed">
                Célébrez vos occasions spéciales dans nos salons privés élégamment aménagés. 
                De 10 à 50 convives, nous créons des expériences sur mesure avec menus personnalisés, 
                service attentif et ambiance raffinée. Parfait pour anniversaires, célébrations d'entreprise ou dîners intimes.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <button className="bg-amber-600 hover:bg-amber-700 text-white rounded-full px-8 py-4 shadow-lg font-bold italic tracking-wide transition-all duration-500 hover:scale-105">
            Découvrir Tous Nos Services
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
