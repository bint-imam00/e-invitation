import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ProgressIndicator from './components/ProgressIndicator';
import PersonalInfoStep from './components/PersonalInfoStep';
import SeatingPreferencesStep from './components/SeatingPreferencesStep';
import AdditionalInfoStep from './components/AdditionalInfoStep';
import ConfirmationStep from './components/ConfirmationStep';
import CapacityIndicator from './components/CapacityIndicator';
import Icon from '../../components/AppIcon';

const EventRegistrationPortal = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Info
    title: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    profession: '',
    organization: '',
    organizationType: '',
    website: '',
    
    // Seating Preferences
    seatPreference: '',
    networkingInterests: [],
    
    // Additional Info
    dietaryRestrictions: '',
    dietaryOther: '',
    accessibilityNeeds: [],
    accessibilityOther: '',
    transportMode: '',
    specialRequests: '',
    marketingConsent: false,
    mediaConsent: false
  });
  
  const [errors, setErrors] = useState({});
  const [isOffline, setIsOffline] = useState(false);

  const totalSteps = 4;
  const stepTitles = ['Informations', 'Placement', 'Préférences', 'Confirmation'];

  // Offline detection
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Save form data to localStorage
  useEffect(() => {
    localStorage.setItem('ai-karangue-registration', JSON.stringify(formData));
  }, [formData]);

  // Load saved form data on mount
  useEffect(() => {
    const savedData = localStorage.getItem('ai-karangue-registration');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setFormData(parsedData);
      } catch (error) {
        console.error('Error loading saved form data:', error);
      }
    }
  }, []);

  const updateFormData = (updates) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleStartOver = () => {
    setCurrentStep(1);
    setFormData({
      title: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      profession: '',
      organization: '',
      organizationType: '',
      website: '',
      seatPreference: '',
      networkingInterests: [],
      dietaryRestrictions: '',
      dietaryOther: '',
      accessibilityNeeds: [],
      accessibilityOther: '',
      transportMode: '',
      specialRequests: '',
      marketingConsent: false,
      mediaConsent: false
    });
    setErrors({});
    localStorage.removeItem('ai-karangue-registration');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <PersonalInfoStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
            errors={errors}
            setErrors={setErrors}
          />
        );
      case 2:
        return (
          <SeatingPreferencesStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
            onBack={handleBack}
            errors={errors}
            setErrors={setErrors}
          />
        );
      case 3:
        return (
          <AdditionalInfoStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
            onBack={handleBack}
            errors={errors}
            setErrors={setErrors}
          />
        );
      case 4:
        return (
          <ConfirmationStep
            formData={formData}
            onBack={handleBack}
            onStartOver={handleStartOver}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Inscription - AI-KARANGUÉ Launch Event</title>
        <meta name="description" content="Inscrivez-vous au plus grand lancement technologique du Sénégal et de l'Afrique. Rejoignez l'histoire de l'innovation africaine." />
        <meta name="keywords" content="AI-KARANGUÉ, inscription, événement tech, Sénégal, intelligence artificielle, innovation africaine" />
        <meta property="og:title" content="Inscription - AI-KARANGUÉ Launch Event" />
        <meta property="og:description" content="Inscrivez-vous au plus grand lancement technologique du Sénégal et de l'Afrique" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://ai-karangue.sn/event-registration-portal" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Offline Indicator */}
        {isOffline && (
          <div className="fixed top-16 left-0 right-0 z-40 bg-warning text-warning-foreground px-4 py-2 text-center text-sm">
            <Icon name="WifiOff" size={16} className="inline mr-2" />
            Mode hors ligne - Vos données seront sauvegardées localement
          </div>
        )}

        <main className="pt-16">
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-primary via-tech-deep to-african-energy text-white py-16">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Icon name="Ticket" size={32} className="text-white" />
                </div>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-4 font-accent">
                Inscription à l'Événement
              </h1>
              <p className="text-xl md:text-2xl mb-6 text-white/90">
                Rejoignez l'histoire de la technologie africaine
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-white/80">
                <div className="flex items-center">
                  <Icon name="Calendar" size={20} className="mr-2" />
                  <span>15 janvier 2025, 14h00</span>
                </div>
                <div className="flex items-center">
                  <Icon name="MapPin" size={20} className="mr-2" />
                  <span>CICAD, Dakar</span>
                </div>
                <div className="flex items-center">
                  <Icon name="Users" size={20} className="mr-2" />
                  <span>500 places limitées</span>
                </div>
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Form */}
              <div className="lg:col-span-2">
                <div className="bg-card rounded-xl p-8 border border-border shadow-soft">
                  <ProgressIndicator
                    currentStep={currentStep}
                    totalSteps={totalSteps}
                    stepTitles={stepTitles}
                  />
                  
                  {renderCurrentStep()}
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                <CapacityIndicator />
                
                {/* Event Highlights */}
                <div className="bg-card rounded-xl p-6 border border-border shadow-soft">
                  <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
                    <Icon name="Star" size={20} className="mr-2" />
                    Points Forts de l'Événement
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Icon name="Zap" size={18} className="text-accent mt-0.5" />
                      <div>
                        <h4 className="font-medium text-foreground text-sm">Première Mondiale</h4>
                        <p className="text-xs text-muted-foreground">
                          Découverte exclusive d'AI-KARANGUÉ en avant-première
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Icon name="Users" size={18} className="text-success mt-0.5" />
                      <div>
                        <h4 className="font-medium text-foreground text-sm">Networking Premium</h4>
                        <p className="text-xs text-muted-foreground">
                          Rencontrez les leaders de la tech africaine
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Icon name="Award" size={18} className="text-primary mt-0.5" />
                      <div>
                        <h4 className="font-medium text-foreground text-sm">Lauréat Gov'Athon</h4>
                        <p className="text-xs text-muted-foreground">
                          Célébration de la victoire historique
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Icon name="Gift" size={18} className="text-secondary mt-0.5" />
                      <div>
                        <h4 className="font-medium text-foreground text-sm">Accès Gratuit</h4>
                        <p className="text-xs text-muted-foreground">
                          Événement entièrement gratuit avec cocktail inclus
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Support */}
                <div className="bg-muted/50 rounded-xl p-6 border border-border">
                  <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
                    <Icon name="HelpCircle" size={20} className="mr-2" />
                    Besoin d'Aide ?
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Icon name="Mail" size={16} className="text-muted-foreground" />
                      <span className="text-sm text-foreground">support@ai-karangue.sn</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Icon name="Phone" size={16} className="text-muted-foreground" />
                      <span className="text-sm text-foreground">+221 77 123 45 67</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Icon name="Clock" size={16} className="text-muted-foreground" />
                      <span className="text-sm text-foreground">Lun-Ven, 9h-18h GMT</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-primary text-primary-foreground py-8">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-white/20 to-accent/20 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">AK</span>
              </div>
              <h3 className="text-xl font-bold font-accent">AI-KARANGUÉ</h3>
            </div>
            
            <p className="text-primary-foreground/80 mb-4">
              L'avenir de l'intelligence artificielle africaine commence ici
            </p>
            
            <div className="flex items-center justify-center space-x-6 text-sm text-primary-foreground/60">
              <span>© {new Date()?.getFullYear()} AI-KARANGUÉ</span>
              <span>•</span>
              <span>Dakar, Sénégal</span>
              <span>•</span>
              <span>Innovation sans limites</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default EventRegistrationPortal;