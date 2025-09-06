import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const AdditionalInfoStep = ({ formData, updateFormData, onNext, onBack, errors, setErrors }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dietaryOptions = [
    { value: 'none', label: 'Aucune restriction' },
    { value: 'vegetarian', label: 'Végétarien' },
    { value: 'vegan', label: 'Végétalien' },
    { value: 'halal', label: 'Halal' },
    { value: 'gluten-free', label: 'Sans gluten' },
    { value: 'dairy-free', label: 'Sans lactose' },
    { value: 'nut-free', label: 'Sans noix' },
    { value: 'other', label: 'Autre (préciser)' }
  ];

  const accessibilityOptions = [
    { id: 'wheelchair', label: 'Accès fauteuil roulant' },
    { id: 'hearing', label: 'Assistance auditive' },
    { id: 'visual', label: 'Assistance visuelle' },
    { id: 'mobility', label: 'Assistance mobilité' },
    { id: 'interpreter', label: 'Interprète en langue des signes' }
  ];

  const transportOptions = [
    { value: 'own-car', label: 'Véhicule personnel' },
    { value: 'taxi', label: 'Taxi/VTC' },
    { value: 'public', label: 'Transport public' },
    { value: 'shuttle', label: 'Navette organisée' },
    { value: 'walking', label: 'À pied' },
    { value: 'other', label: 'Autre' }
  ];

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleAccessibilityChange = (optionId, checked) => {
    const currentNeeds = formData?.accessibilityNeeds || [];
    const updatedNeeds = checked
      ? [...currentNeeds, optionId]
      : currentNeeds?.filter(id => id !== optionId);
    
    updateFormData({ accessibilityNeeds: updatedNeeds });
  };

  const validateStep = () => {
    const newErrors = {};

    if (!formData?.dietaryRestrictions) {
      newErrors.dietaryRestrictions = 'Veuillez sélectionner vos restrictions alimentaires';
    }

    if (formData?.dietaryRestrictions === 'other' && !formData?.dietaryOther?.trim()) {
      newErrors.dietaryOther = 'Veuillez préciser vos restrictions alimentaires';
    }

    if (!formData?.transportMode) {
      newErrors.transportMode = 'Veuillez sélectionner votre mode de transport';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = async () => {
    if (!validateStep()) return;

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    onNext();
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-primary mb-2">Informations Complémentaires</h2>
        <p className="text-muted-foreground">
          Aidez-nous à personnaliser votre expérience et à répondre à vos besoins spécifiques
        </p>
      </div>
      {/* Dietary Requirements */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-soft">
        <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
          <Icon name="Utensils" size={20} className="mr-2" />
          Restrictions Alimentaires
        </h3>
        <p className="text-muted-foreground mb-6">
          Nous proposons un cocktail de networking avec des options adaptées aux traditions sénégalaises
        </p>

        <Select
          label="Restrictions alimentaires"
          options={dietaryOptions}
          value={formData?.dietaryRestrictions}
          onChange={(value) => handleInputChange('dietaryRestrictions', value)}
          error={errors?.dietaryRestrictions}
          required
          placeholder="Sélectionner vos restrictions"
        />

        {formData?.dietaryRestrictions === 'other' && (
          <div className="mt-4">
            <Input
              label="Précisez vos restrictions alimentaires"
              type="text"
              value={formData?.dietaryOther}
              onChange={(e) => handleInputChange('dietaryOther', e?.target?.value)}
              error={errors?.dietaryOther}
              required
              placeholder="Décrivez vos besoins alimentaires spécifiques"
            />
          </div>
        )}
      </div>
      {/* Accessibility Needs */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-soft">
        <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
          <Icon name="Heart" size={20} className="mr-2" />
          Besoins d'Accessibilité
        </h3>
        <p className="text-muted-foreground mb-6">
          Le CICAD est entièrement accessible. Sélectionnez les services dont vous avez besoin
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {accessibilityOptions?.map((option) => (
            <Checkbox
              key={option?.id}
              label={option?.label}
              checked={(formData?.accessibilityNeeds || [])?.includes(option?.id)}
              onChange={(e) => handleAccessibilityChange(option?.id, e?.target?.checked)}
              className="p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
            />
          ))}
        </div>

        <div className="mt-4">
          <Input
            label="Besoins spécifiques (optionnel)"
            type="text"
            value={formData?.accessibilityOther}
            onChange={(e) => handleInputChange('accessibilityOther', e?.target?.value)}
            placeholder="Décrivez tout besoin d'assistance particulier"
            description="Notre équipe vous contactera pour organiser l'assistance nécessaire"
          />
        </div>
      </div>
      {/* Transportation */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-soft">
        <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
          <Icon name="Car" size={20} className="mr-2" />
          Mode de Transport
        </h3>
        <p className="text-muted-foreground mb-6">
          Cette information nous aide à organiser le parking et les services de transport
        </p>

        <Select
          label="Comment comptez-vous vous rendre à l'événement ?"
          options={transportOptions}
          value={formData?.transportMode}
          onChange={(value) => handleInputChange('transportMode', value)}
          error={errors?.transportMode}
          required
          placeholder="Sélectionner votre mode de transport"
        />

        {formData?.transportMode === 'own-car' && (
          <div className="mt-4 p-4 bg-accent/10 rounded-lg border border-accent/20">
            <div className="flex items-start space-x-3">
              <Icon name="Info" size={20} className="text-accent mt-0.5" />
              <div>
                <h4 className="font-medium text-accent">Parking Disponible</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Le CICAD dispose d'un parking gratuit. Arrivez 30 minutes avant l'événement pour garantir une place.
                </p>
              </div>
            </div>
          </div>
        )}

        {formData?.transportMode === 'shuttle' && (
          <div className="mt-4 p-4 bg-success/10 rounded-lg border border-success/20">
            <div className="flex items-start space-x-3">
              <Icon name="Bus" size={20} className="text-success mt-0.5" />
              <div>
                <h4 className="font-medium text-success">Navette Organisée</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Navettes gratuites depuis les principaux hôtels de Dakar. Horaires communiqués par email.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Special Requests */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-soft">
        <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
          <Icon name="MessageSquare" size={20} className="mr-2" />
          Demandes Spéciales
        </h3>

        <Input
          label="Commentaires ou demandes particulières (optionnel)"
          type="text"
          value={formData?.specialRequests}
          onChange={(e) => handleInputChange('specialRequests', e?.target?.value)}
          placeholder="Toute information que vous souhaitez partager avec l'équipe organisatrice"
          description="Nous ferons de notre mieux pour répondre à vos demandes"
        />
      </div>
      {/* Privacy Consent */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-soft">
        <h3 className="text-lg font-semibold text-primary mb-4 flex items-center">
          <Icon name="Shield" size={20} className="mr-2" />
          Consentements
        </h3>

        <div className="space-y-4">
          <Checkbox
            label="J'accepte de recevoir des communications sur les futurs événements AI-KARANGUÉ"
            checked={formData?.marketingConsent || false}
            onChange={(e) => handleInputChange('marketingConsent', e?.target?.checked)}
            description="Vous pouvez vous désabonner à tout moment"
          />

          <Checkbox
            label="J'autorise la prise de photos/vidéos pendant l'événement à des fins promotionnelles"
            checked={formData?.mediaConsent || false}
            onChange={(e) => handleInputChange('mediaConsent', e?.target?.checked)}
            description="Vos images pourront être utilisées sur nos supports de communication"
          />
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
          iconName="Check"
          iconPosition="right"
          className="min-w-32"
        >
          Finaliser
        </Button>
      </div>
    </div>
  );
};

export default AdditionalInfoStep;