"use client";
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    const formDataObj = new FormData(e.currentTarget);
    
    // Convert FormData to JSON object
    const formObject: any = {};
    formDataObj.forEach((value, key) => {
      formObject[key] = value;
    });
    
    try {
      const response = await fetch('https://deep-api-server-2moiw.kinsta.app/api/form_submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          form_data: formObject,
          form_id: 'contact_form',
          project_id: '273830f3-2fae-46c7-9ecb-3bf63f367df2',
          founder_id: '',
          submitted_at: new Date().toISOString()
        })
      });
      
      if (!response.ok) throw new Error('Failed to submit form');
      
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 px-6 bg-cream-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold italic tracking-wide text-amber-900 mb-4">
            Réservez Votre Table
          </h2>
          <p className="text-xl text-amber-700 font-light">
            Nous serions ravis de vous accueillir à Maison Élégante
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-amber-900 mb-1">Email</h3>
                <p className="text-amber-700 font-light">reservations@maisonelegante.com</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-amber-900 mb-1">Téléphone</h3>
                <p className="text-amber-700 font-light">+33 1 42 86 82 82</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-amber-900 mb-1">Adresse</h3>
                <p className="text-amber-700 font-light">15 Rue de la Gastronomie<br />75008 Paris, France</p>
              </div>
            </div>

            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-amber-100 p-8 mt-8">
              <h3 className="font-bold italic tracking-wide text-amber-900 mb-4">Heures d'ouverture</h3>
              <div className="space-y-2 text-amber-700 font-light">
                <p className="flex justify-between">
                  <span>Lundi - Vendredi</span>
                  <span>12h00 - 22h30</span>
                </p>
                <p className="flex justify-between">
                  <span>Samedi</span>
                  <span>18h00 - 23h00</span>
                </p>
                <p className="flex justify-between">
                  <span>Dimanche</span>
                  <span>Fermé</span>
                </p>
              </div>
            </div>
          </div>
          
          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-amber-100 p-8 space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-amber-900 mb-2">
                Nom Complet *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-amber-200 focus:border-amber-600 focus:ring-amber-600 bg-cream-50 text-amber-900"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-amber-900 mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-amber-200 focus:border-amber-600 focus:ring-amber-600 bg-cream-50 text-amber-900"
              />
            </div>
            
            <div>
              <label htmlFor="phone" className="block text-sm font-bold text-amber-900 mb-2">
                Téléphone
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-amber-200 focus:border-amber-600 focus:ring-amber-600 bg-cream-50 text-amber-900"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-bold text-amber-900 mb-2">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Précisez vos préférences, allergies alimentaires, ou occasions spéciales..."
                className="w-full px-4 py-3 rounded-xl border-amber-200 focus:border-amber-600 focus:ring-amber-600 bg-cream-50 text-amber-900"
              />
            </div>
            
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-full px-8 py-4 shadow-lg transition-all duration-500 disabled:opacity-50"
            >
              {status === 'loading' ? 'Envoi en cours...' : 'Envoyer la Demande'}
              <Send className="w-5 h-5" />
            </button>
            
            {status === 'success' && (
              <div className="text-center p-4 bg-green-50 border border-green-200 rounded-xl">
                <p className="text-green-700 font-bold">Message envoyé avec succès!</p>
                <p className="text-green-600 text-sm font-light mt-1">Nous vous répondrons dans les plus brefs délais.</p>
              </div>
            )}
            {status === 'error' && (
              <div className="text-center p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-red-700 font-bold">Erreur lors de l'envoi.</p>
                <p className="text-red-600 text-sm font-light mt-1">Veuillez réessayer ou nous contacter par téléphone.</p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
