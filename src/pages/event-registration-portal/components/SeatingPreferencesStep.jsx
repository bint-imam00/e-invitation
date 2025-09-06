import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const SeatingPreferencesStep = ({ formData, updateFormData, onNext, onBack, errors, setErrors }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState(formData?.seatPreference || '');

  const seatingOptions = [
    { value: 'vip-front', label: 'VIP - Première rangée', description: 'Vue optimale, networking privilégié' },
    { value: 'vip-center', label: 'VIP - Centre', description: 'Accès facilité, visibilité parfaite' },
    { value: 'premium', label: 'Premium', description: 'Sièges confortables, bonne visibilité' },
    { value: 'standard', label: 'Standard', description: 'Sièges standards, vue dégagée' },
    { value: 'balcony', label: 'Balcon', description: 'Vue panoramique, ambiance unique' }
  ];

  const networkingInterests = [
    { id: 'ai-ml', label: 'Intelligence Artificielle & Machine Learning' },
    { id: 'blockchain', label: 'Blockchain & Cryptomonnaies' },
    { id: 'fintech', label: 'FinTech & Services Financiers' },
    { id: 'healthtech', label: 'HealthTech & Santé Numérique' },
    { id: 'edtech', label: 'EdTech & Éducation' },
    { id: 'agritech', label: 'AgriTech & Agriculture' },
    { id: 'govtech', label: 'GovTech & Administration' },
    { id: 'startup', label: 'Entrepreneuriat & Startups' },
    { id: 'investment', label: 'Investissement & Financement' },
    { id: 'policy', label: 'Politique & Réglementation' }
  ];

  const handleSeatSelection = (seatId) => {
    setSelectedSeat(seatId);
    updateFormData({ seatPreference: seatId });
    if (errors?.seatPreference) {
      setErrors(prev => ({ ...prev, seatPreference: '' }));
    }
  };

  const handleNetworkingChange = (interestId, checked) => {
    const currentInterests = formData?.networkingInterests || [];
    const updatedInterests = checked
      ? [...currentInterests, interestId]
      : currentInterests?.filter(id => id !== interestId);
    
    updateFormData({ networkingInterests: updatedInterests });
  };

  const validateStep = () => {
    const newErrors = {};

    if (!formData?.seatPreference) {
      newErrors.seatPreference = 'Veuillez sélectionner une préférence de siège';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = async () => {
    if (!validateStep()) return;

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsSubmitting(false);
    onNext();
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-primary mb-2">Préférences de Placement</h2>
        <p className="text-muted-foreground">
          Choisissez votre siège et vos centres d'intérêt pour optimiser votre expérience de networking
        </p>
      </div>
      {/* Venue Map */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-soft">
        <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
          <Icon name="MapPin" size={20} className="mr-2" />
          Plan de la Salle - CICAD
        </h3>
        
        <div className="bg-muted rounded-lg p-6 mb-6">
          <div className="text-center mb-4">
            <div className="inline-block bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium">
              SCÈNE / PODIUM
            </div>
          </div>
          
          <div className="space-y-3">
            {seatingOptions?.map((option) => (
              <div
                key={option?.value}
                onClick={() => handleSeatSelection(option?.value)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                  selectedSeat === option?.value
                    ? 'border-primary bg-primary/5 shadow-brand'
                    : 'border-border hover:border-primary/50 hover:bg-muted/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-4 h-4 rounded-full border-2 transition-all duration-200 ${
                        selectedSeat === option?.value
                          ? 'border-primary bg-primary' :'border-muted-foreground'
                      }`}
                    >
                      {selectedSeat === option?.value && (
                        <div className="w-full h-full rounded-full bg-white scale-50" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{option?.label}</h4>
                      <p className="text-sm text-muted-foreground">{option?.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${
                      option?.value?.includes('vip') ? 'bg-accent' :
                      option?.value === 'premium' ? 'bg-secondary' : 'bg-success'
                    }`} />
                    <span className="text-xs text-muted-foreground">
                      {Math.floor(Math.random() * 20) + 5} places disponibles
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {errors?.seatPreference && (
          <p className="text-error text-sm mt-2 flex items-center">
            <Icon name="AlertCircle" size={16} className="mr-1" />
            {errors?.seatPreference}
          </p>
        )}
      </div>
      {/* Networking Interests */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-soft">
        <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
          <Icon name="Users" size={20} className="mr-2" />
          Centres d'Intérêt pour le Networking
        </h3>
        <p className="text-muted-foreground mb-6">
          Sélectionnez vos domaines d'intérêt pour faciliter les connexions avec d'autres participants
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {networkingInterests?.map((interest) => (
            <Checkbox
              key={interest?.id}
              label={interest?.label}
              checked={(formData?.networkingInterests || [])?.includes(interest?.id)}
              onChange={(e) => handleNetworkingChange(interest?.id, e?.target?.checked)}
              className="p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
            />
          ))}
        </div>
      </div>
      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <Button
          variant="outline"
          onClick={onBack}
          iconName="ArrowLeft"
          iconPosition="left"
        >
          Retour
        </Button>
        
        <Button
          variant="default"
          onClick={handleNext}
          loading={isSubmitting}
          iconName="ArrowRight"
          iconPosition="right"
          className="min-w-32"
        >
          Continuer
        </Button>
      </div>
    </div>
  );
};

export default SeatingPreferencesStep;