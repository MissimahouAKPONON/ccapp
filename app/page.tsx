'use client';

import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    nomComplet: '',
    email: '',
    telephone: '',
    pays: '',
    projetEnvisage: '',
    codePromo: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Formulaire soumis:', formData);
    // Ici vous pouvez ajouter la logique de soumission du formulaire
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Section Héro */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            LE CLUB CHRÉTIEN
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
            Le Club Chrétien est une association à but non lucratif de frères et sœurs en Christ unis, ayant décidé de se soutenir mutuellement afin d&apos;accomplir les promesses que Dieu a placées sur leurs vies.
            <br /><br />
            Au Club Chrétien, tu ne seras jamais seul dans ta marche. Tu seras soutenu, accompagné et garanti par une communauté chrétienne engagée.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors">
              Rejoindre le programme
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors">
              Télécharger l&apos;application
            </button>
          </div>
        </div>
      </section>

      {/* Section Qui sommes-nous */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Le Club Chrétien, bien plus qu&apos;une association
          </h2>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Le Club Chrétien est une communauté chrétienne d&apos;entraide, fondée sur la foi, la solidarité et la responsabilité mutuelle.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Nous sommes des frères et sœurs en Christ unis qui ont décidé de se porter garants les uns pour les autres afin de réaliser leurs projets de vie, professionnels et spirituels.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Notre mission est de transformer la foi en actions concrètes, en permettant à chaque membre de bâtir son avenir avec le soutien de la communauté.
            </p>
          </div>
        </div>
      </section>

      {/* Section Vision */}
      <section className="bg-indigo-600 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Notre Vision
          </h2>
          <p className="text-2xl md:text-3xl font-semibold text-yellow-300 max-w-4xl mx-auto leading-relaxed">
            SE SOUTENIR POUR ACCOMPLIR CE QUE DIEU A DIT SUR NOS VIES
          </p>
        </div>
      </section>

      {/* Section Objectifs */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Objectifs du Programme Starter
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-700 mb-8 text-center">
              Le programme a pour objectifs de :
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">1</span>
                <span className="text-lg text-gray-700">Accompagner chaque membre dans la mise en place concrète de son projet</span>
              </li>
              <li className="flex items-start">
                <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">2</span>
                <span className="text-lg text-gray-700">Créer des réseaux solides et des équipes d&apos;entraide chrétiennes</span>
              </li>
              <li className="flex items-start">
                <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">3</span>
                <span className="text-lg text-gray-700">Former les membres aux principes de base de l&apos;entrepreneuriat</span>
              </li>
              <li className="flex items-start">
                <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">4</span>
                <span className="text-lg text-gray-700">Faciliter l&apos;accès à un fonds de démarrage par un modèle collaboratif</span>
              </li>
              <li className="flex items-start">
                <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">5</span>
                <span className="text-lg text-gray-700">Développer le leadership chrétien dans les affaires</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section Parcours du membre */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Le parcours du participant
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-2xl mx-auto mb-4">1</div>
              <h3 className="text-xl font-semibold mb-3">Choix du Business</h3>
              <p className="text-gray-600">
                Le participant sélectionne le projet ou le secteur d&apos;activité sur lequel il souhaite être accompagné pendant six (6) mois.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-2xl mx-auto mb-4">2</div>
              <h3 className="text-xl font-semibold mb-3">Formation et accompagnement</h3>
              <p className="text-gray-600">
                Un programme de formation adapté est mis en place avec des sessions régulières animées par des mentors.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-2xl mx-auto mb-4">3</div>
              <h3 className="text-xl font-semibold mb-3">Constitution d&apos;équipe</h3>
              <p className="text-gray-600">
                Chaque participant constitue une équipe de 6 personnes, également inscrites au programme Starter.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-2xl mx-auto mb-4">4</div>
              <h3 className="text-xl font-semibold mb-3">Élargissement du réseau</h3>
              <p className="text-gray-600">
                Chaque membre aide à son tour ses 6 membres à constituer leur propre équipe, créant ainsi un réseau de croissance et de soutien mutuel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Progression et Grade RCBO */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">
            Progression et reconnaissance
          </h2>
          <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto">
            Une fois les critères remplis (formation validée et équipe complète), le participant lève les fonds et obtient le grade officiel :
          </p>
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Rising Christian Business Owner (RCBO)</h3>
            <p className="text-lg">
              Ce grade reconnaît son engagement, sa discipline et ses capacités de leadership au sein de la communauté chrétienne des affaires.
            </p>
          </div>
        </div>
      </section>

      {/* Section Avantages */}
      <section className="bg-indigo-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Pourquoi rejoindre le Club Chrétien ?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Accès à un réseau chrétien engagé</h3>
              <p className="text-gray-600">Rejoignez une communauté de frères et sœurs unis dans la foi et les affaires.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Formation pratique et spirituelle</h3>
              <p className="text-gray-600">Développez vos compétences entrepreneuriales tout en growant spirituellement.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Accompagnement personnalisé</h3>
              <p className="text-gray-600">Bénéficiez du soutien de mentors expérimentés et de la communauté.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Garantie communautaire pour l&apos;accès au financement</h3>
              <p className="text-gray-600">Accédez à des financements grâce au soutien et à la garantie de la communauté.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Développement personnel et professionnel</h3>
              <p className="text-gray-600">Évoluez dans tous les aspects de votre vie avec le soutien de vos frères.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Croissance dans la foi et dans les affaires</h3>
              <p className="text-gray-600">Alignez votre succès professionnel avec vos valeurs spirituelles.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Application mobile */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Le Club Chrétien en version digitale
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex items-start">
                <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">1</span>
                <p className="text-lg text-gray-700">Choisis une activité génératrice de revenus</p>
              </div>
              <div className="flex items-start">
                <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">2</span>
                <p className="text-lg text-gray-700">Crée ton business plan en quelques clics avec l&apos;application mobile Club Chrétien</p>
              </div>
              <div className="flex items-start">
                <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">3</span>
                <p className="text-lg text-gray-700">Soumets ton dossier directement sur la plateforme</p>
              </div>
              <div className="flex items-start">
                <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">4</span>
                <p className="text-lg text-gray-700">L&apos;intelligence artificielle analyse ton implication et ton impact dans la communauté</p>
              </div>
              <div className="flex items-start">
                <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">5</span>
                <p className="text-lg text-gray-700">Ton score de confiance détermine le montant du financement garanti par le Club, jusqu&apos;à 25 000 000 FCFA, auprès des banques partenaires</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Rejoindre le programme */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">
            Rejoindre le Programme Starter
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            L&apos;inscription est gratuite.
          </p>
          <p className="text-lg text-gray-700 mb-12">
            Pour rejoindre le programme :
          </p>
          <div className="space-y-6 text-left max-w-2xl mx-auto">
            <div className="flex items-start">
              <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">1</span>
              <span className="text-lg text-gray-700">Remplis le formulaire d&apos;inscription</span>
            </div>
            <div className="flex items-start">
              <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">2</span>
              <span className="text-lg text-gray-700">Participe à un entretien initial avec un mentor ou un frère ayant le grade RCBO</span>
            </div>
            <div className="flex items-start">
              <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">3</span>
              <span className="text-lg text-gray-700">Accède à l&apos;application mobile gratuitement</span>
            </div>
            <div className="flex items-start">
              <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1">4</span>
              <span className="text-lg text-gray-700">Commence ton parcours de transformation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Formulaire d'inscription */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            S&apos;inscrire au Club Chrétien
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="nomComplet" className="block text-sm font-medium text-gray-700 mb-2">
                Nom complet *
              </label>
              <input
                type="text"
                id="nomComplet"
                name="nomComplet"
                required
                value={formData.nomComplet}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label htmlFor="telephone" className="block text-sm font-medium text-gray-700 mb-2">
                Téléphone *
              </label>
              <input
                type="tel"
                id="telephone"
                name="telephone"
                required
                value={formData.telephone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label htmlFor="pays" className="block text-sm font-medium text-gray-700 mb-2">
                Pays *
              </label>
              <input
                type="text"
                id="pays"
                name="pays"
                required
                value={formData.pays}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label htmlFor="projetEnvisage" className="block text-sm font-medium text-gray-700 mb-2">
                Projet envisagé *
              </label>
              <textarea
                id="projetEnvisage"
                name="projetEnvisage"
                required
                rows={4}
                value={formData.projetEnvisage}
                onChange={handleChange}
                placeholder="Décris ton projet ou secteur d&apos;activité..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label htmlFor="codePromo" className="block text-sm font-medium text-gray-700 mb-2">
                Code promo (facultatif)
              </label>
              <input
                type="text"
                id="codePromo"
                name="codePromo"
                value={formData.codePromo}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="text-sm text-gray-600 mb-6">
              En t&apos;inscrivant, tu acceptes de rejoindre une communauté chrétienne fondée sur la foi, la solidarité et la responsabilité mutuelle.
            </div>
            
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors"
            >
              S&apos;inscrire et télécharger l&apos;application
            </button>
          </form>
        </div>
      </section>

      {/* Message de conclusion */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Au Club Chrétien, tu ne marches pas seul.
          </h2>
          <p className="text-xl text-blue-100 leading-relaxed">
            Tu marches avec des frères et sœurs qui croient en toi, qui prient pour toi et qui s&apos;engagent à te soutenir pour accomplir ce que Dieu a promis sur ta vie.
          </p>
        </div>
      </section>
    </div>
  );
}