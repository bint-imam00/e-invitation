import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PressReleaseSection = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('french');

  const pressReleases = {
    french: {
      title: "COMMUNIQUÉ DE PRESSE OFFICIEL",
      subtitle: "Lancement Historique d\'AI-KARANGUÉ",
      date: "6 septembre 2025",
      content: `DAKAR, Sénégal - AI-KARANGUÉ, la plateforme d'intelligence artificielle révolutionnaire développée au Sénégal, sera officiellement lancée lors d'une cérémonie historique au Centre International de Conférences Abdou Diouf (CICAD).

Cette innovation technologique, lauréate du Gov'Athon 2024, représente un tournant majeur dans l'écosystème technologique africain. Développée avec un budget zéro mais une vision maximale, AI-KARANGUÉ démontre que l'excellence technologique africaine n'a pas besoin d'autorisation externe pour prospérer."Nous assistons à la naissance du futur de la technologie africaine", déclare l'équipe de développement. "AI-KARANGUÉ n'est pas seulement une plateforme IA, c'est un symbole de souveraineté technologique africaine."

La cérémonie de lancement réunira les leaders de l'écosystème tech africain, les représentants gouvernementaux, et les médias internationaux pour célébrer cette réalisation historique.Pour plus d'informations sur l'événement et les opportunités de couverture médiatique, contactez notre équipe presse.`
    },
    english: {
      title: "OFFICIAL PRESS RELEASE",
      subtitle: "Historic Launch of AI-KARANGUÉ",
      date: "September 6, 2025",
      content: `DAKAR, Senegal - AI-KARANGUÉ, the revolutionary artificial intelligence platform developed in Senegal, will be officially launched during a historic ceremony at the Abdou Diouf International Conference Center (CICAD).

This technological innovation, winner of Gov'Athon 2024, represents a major turning point in the African tech ecosystem. Developed with zero budget but maximum vision, AI-KARANGUÉ demonstrates that African technological excellence doesn't need external permission to thrive.

"We are witnessing the birth of the future of African technology," states the development team. "AI-KARANGUÉ is not just an AI platform, it's a symbol of African technological sovereignty."

The launch ceremony will bring together leaders from the African tech ecosystem, government representatives, and international media to celebrate this historic achievement.

For more information about the event and media coverage opportunities, contact our press team.`
    }
  };

  const currentRelease = pressReleases?.[selectedLanguage];

  return (
    <section className="bg-white rounded-xl shadow-soft border border-gray-200 p-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-primary mb-2">Press Release</h2>
          <p className="text-muted-foreground">Official announcement and media materials</p>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 lg:mt-0">
          <button
            onClick={() => setSelectedLanguage('french')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              selectedLanguage === 'french' ?'bg-primary text-primary-foreground shadow-soft' :'bg-muted text-muted-foreground hover:bg-primary/10'
            }`}
          >
            Français
          </button>
          <button
            onClick={() => setSelectedLanguage('english')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              selectedLanguage === 'english' ?'bg-primary text-primary-foreground shadow-soft' :'bg-muted text-muted-foreground hover:bg-primary/10'
            }`}
          >
            English
          </button>
        </div>
      </div>
      <div className="bg-muted rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-primary mb-1">{currentRelease?.title}</h3>
            <h4 className="text-lg font-semibold text-secondary mb-2">{currentRelease?.subtitle}</h4>
            <p className="text-sm text-muted-foreground">{currentRelease?.date}</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Icon name="Download" size={16} className="mr-2" />
              PDF
            </Button>
            <Button variant="outline" size="sm">
              <Icon name="Share2" size={16} className="mr-2" />
              Share
            </Button>
          </div>
        </div>
        
        <div className="prose prose-gray max-w-none">
          <p className="text-text-primary leading-relaxed whitespace-pre-line">
            {currentRelease?.content}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button variant="default" size="sm">
          <Icon name="Download" size={16} className="mr-2" />
          Download Press Kit
        </Button>
        <Button variant="outline" size="sm">
          <Icon name="Mail" size={16} className="mr-2" />
          Email to Editor
        </Button>
        <Button variant="outline" size="sm">
          <Icon name="Copy" size={16} className="mr-2" />
          Copy Link
        </Button>
      </div>
    </section>
  );
};

export default PressReleaseSection;