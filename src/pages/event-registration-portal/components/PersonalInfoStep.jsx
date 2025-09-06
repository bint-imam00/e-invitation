import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';


const PersonalInfoStep = ({ formData, updateFormData, onNext, errors, setErrors }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const titleOptions = [
    { value: 'mr', label: 'M.' },
    { value: 'mrs', label: 'Mme' },
    { value: 'ms', label: 'Mlle' },
    { value: 'dr', label: 'Dr.' },
    { value: 'prof', label: 'Prof.' }
  ];

  const professionOptions = [
    { value: 'developer', label: 'Développeur/Développeuse' },
    { value: 'entrepreneur', label: 'Entrepreneur/Entrepreneuse' },
    { value: 'student', label: 'Étudiant(e)' },
    { value: 'researcher', label: 'Chercheur/Chercheuse' },
    { value: 'investor', label: 'Investisseur/Investisseuse' },
    { value: 'government', label: 'Fonctionnaire' },
    { value: 'journalist', label: 'Journaliste' },
    { value: 'consultant', label: 'Consultant(e)' },
    { value: 'other', label: 'Autre' }
  ];

  const organizationTypeOptions = [
    { value: 'startup', label: 'Startup' },
    { value: 'corporation', label: 'Grande entreprise' },
    { value: 'sme', label: 'PME' },
    { value: 'university', label: 'Université' },
    { value: 'government', label: 'Gouvernement' },
    { value: 'ngo', label: 'ONG' },
    { value: 'media', label: 'Média' },
    { value: 'individual', label: 'Particulier' }
  ];

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep = () => {
    const newErrors = {};

    if (!formData?.title) newErrors.title = 'Veuillez sélectionner un titre';
    if (!formData?.firstName?.trim()) newErrors.firstName = 'Le prénom est requis';
    if (!formData?.lastName?.trim()) newErrors.lastName = 'Le nom est requis';
    if (!formData?.email?.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Format d\'email invalide';
    }
    if (!formData?.phone?.trim()) {
      newErrors.phone = 'Le téléphone est requis';
    } else if (!/^(\+221|00221)?[0-9]{9}$/?.test(formData?.phone?.replace(/\s/g, ''))) {
      newErrors.phone = 'Format de téléphone sénégalais invalide';
    }
    if (!formData?.profession) newErrors.profession = 'Veuillez sélectionner votre profession';
    if (!formData?.organization?.trim()) newErrors.organization = 'L\'organisation est requise';
    if (!formData?.organizationType) newErrors.organizationType = 'Veuillez sélectionner le type d\'organisation';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = async () => {
    if (!validateStep()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsSubmitting(false);
    onNext();
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-primary mb-2">Informations Personnelles</h2>
        <p className="text-muted-foreground">
          Veuillez remplir vos informations pour créer votre badge d'accès personnalisé
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-1">
          <Select
            label="Titre"
            options={titleOptions}
            value={formData?.title}
            onChange={(value) => handleInputChange('title', value)}
            error={errors?.title}
            required
            placeholder="Sélectionner un titre"
          />
        </div>

        <div className="md:col-span-1">
          <Input
            label="Prénom"
            type="text"
            value={formData?.firstName}
            onChange={(e) => handleInputChange('firstName', e?.target?.value)}
            error={errors?.firstName}
            required
            placeholder="Votre prénom"
          />
        </div>

        <div className="md:col-span-2">
          <Input
            label="Nom de famille"
            type="text"
            value={formData?.lastName}
            onChange={(e) => handleInputChange('lastName', e?.target?.value)}
            error={errors?.lastName}
            required
            placeholder="Votre nom de famille"
          />
        </div>

        <div className="md:col-span-1">
          <Input
            label="Adresse email"
            type="email"
            value={formData?.email}
            onChange={(e) => handleInputChange('email', e?.target?.value)}
            error={errors?.email}
            required
            placeholder="votre.email@exemple.com"
            description="Utilisé pour l'envoi de votre QR code d'accès"
          />
        </div>

        <div className="md:col-span-1">
          <Input
            label="Numéro de téléphone"
            type="tel"
            value={formData?.phone}
            onChange={(e) => handleInputChange('phone', e?.target?.value)}
            error={errors?.phone}
            required
            placeholder="+221 XX XXX XX XX"
            description="Format sénégalais requis"
          />
        </div>

        <div className="md:col-span-1">
          <Select
            label="Profession"
            options={professionOptions}
            value={formData?.profession}
            onChange={(value) => handleInputChange('profession', value)}
            error={errors?.profession}
            required
            placeholder="Sélectionner votre profession"
            searchable
          />
        </div>

        <div className="md:col-span-1">
          <Input
            label="Organisation"
            type="text"
            value={formData?.organization}
            onChange={(e) => handleInputChange('organization', e?.target?.value)}
            error={errors?.organization}
            required
            placeholder="Nom de votre organisation"
          />
        </div>

        <div className="md:col-span-2">
          <Select
            label="Type d'organisation"
            options={organizationTypeOptions}
            value={formData?.organizationType}
            onChange={(value) => handleInputChange('organizationType', value)}
            error={errors?.organizationType}
            required
            placeholder="Sélectionner le type d'organisation"
          />
        </div>

        <div className="md:col-span-2">
          <Input
            label="Site web (optionnel)"
            type="url"
            value={formData?.website}
            onChange={(e) => handleInputChange('website', e?.target?.value)}
            placeholder="https://votre-site.com"
            description="Sera affiché sur votre badge de networking"
          />
        </div>
      </div>
      <div className="flex justify-end pt-6">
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

export default PersonalInfoStep;