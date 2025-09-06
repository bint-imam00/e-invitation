import React, { useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { EventRegistrationService } from '../../../services/eventRegistrationService';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';


const ConfirmationStep = ({ formData, onBack, onStartOver }) => {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [registrationResult, setRegistrationResult] = useState(null);

  const handleConfirm = async () => {
    if (!user) {
      setError('You must be signed in to complete registration');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      // Map form data to database schema
      const registrationData = {
        title: formData?.title || null,
        first_name: formData?.firstName,
        last_name: formData?.lastName,
        email: formData?.email,
        phone: formData?.phone,
        profession: formData?.profession || null,
        organization: formData?.organization || null,
        organization_type: formData?.organizationType || null,
        website: formData?.website || null,
        seat_preference: formData?.seatPreference || 'no_preference',
        networking_interests: formData?.networkingInterests || [],
        dietary_restrictions: formData?.dietaryRestrictions || 'none',
        dietary_other: formData?.dietaryOther || null,
        accessibility_needs: formData?.accessibilityNeeds || [],
        accessibility_other: formData?.accessibilityOther || null,
        transport_mode: formData?.transportMode || null,
        special_requests: formData?.specialRequests || null,
        marketing_consent: formData?.marketingConsent || false,
        media_consent: formData?.mediaConsent || false
      };

      const { data, error } = await EventRegistrationService?.createRegistration(registrationData);

      if (error) {
        setError(error?.message);
        return;
      }

      setRegistrationResult(data);
      setIsSubmitted(true);

    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Show success state
  if (isSubmitted && registrationResult) {
    return (
      <div className="p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="CheckCircle" size={32} className="text-success" />
          </div>
          
          <h2 className="text-2xl font-bold text-primary mb-2">
            Inscription Confirmée !
          </h2>
          <p className="text-muted-foreground mb-6">
            Merci pour votre inscription à l'événement AI-KARANGUÉ. 
            Vous recevrez un email de confirmation sous peu.
          </p>

          {/* Registration Details Card */}
          <div className="bg-muted/50 rounded-lg p-6 mb-8 max-w-md mx-auto">
            <h3 className="font-semibold text-primary mb-4">
              Détails de votre inscription
            </h3>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Code d'inscription:</span>
                <span className="font-mono font-semibold">
                  {registrationResult?.registration_code}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Nom:</span>
                <span>{registrationResult?.first_name} {registrationResult?.last_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Email:</span>
                <span>{registrationResult?.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Statut:</span>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-warning/10 text-warning">
                  En attente
                </span>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mb-8">
            <h3 className="font-semibold text-primary mb-4 flex items-center justify-center">
              <Icon name="Calendar" size={20} className="mr-2" />
              Prochaines Étapes
            </h3>
            
            <div className="space-y-3 text-left text-sm">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                  1
                </div>
                <div>
                  <p className="font-medium">Confirmation par email</p>
                  <p className="text-muted-foreground">
                    Vous recevrez un email avec tous les détails de l'événement.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                  2
                </div>
                <div>
                  <p className="font-medium">Badge d'accès</p>
                  <p className="text-muted-foreground">
                    Votre badge sera disponible le jour de l'événement à l'accueil.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                  3
                </div>
                <div>
                  <p className="font-medium">Jour de l'événement</p>
                  <p className="text-muted-foreground">
                    Présentez-vous 30 minutes avant le début avec une pièce d'identité.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="outline" 
              onClick={onStartOver}
              className="flex items-center"
            >
              <Icon name="RotateCcw" size={16} className="mr-2" />
              Nouvelle Inscription
            </Button>
            
            <Button 
              variant="default"
              onClick={() => window.location.href = '/'}
            >
              <Icon name="Home" size={16} className="mr-2" />
              Retour à l'Accueil
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Show confirmation form
  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-primary mb-2">
          Confirmez votre inscription
        </h2>
        <p className="text-muted-foreground">
          Vérifiez vos informations avant de finaliser votre inscription
        </p>
      </div>
      {error && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="AlertCircle" size={16} className="text-destructive flex-shrink-0" />
            <p className="text-sm text-destructive">{error}</p>
          </div>
        </div>
      )}
      {/* Registration Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Personal Information */}
        <div className="bg-muted/50 rounded-lg p-6">
          <h3 className="font-semibold text-primary mb-4 flex items-center">
            <Icon name="User" size={20} className="mr-2" />
            Informations Personnelles
          </h3>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Nom complet:</span>
              <span>{formData?.title} {formData?.firstName} {formData?.lastName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Email:</span>
              <span>{formData?.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Téléphone:</span>
              <span>{formData?.phone}</span>
            </div>
            {formData?.profession && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Profession:</span>
                <span>{formData?.profession}</span>
              </div>
            )}
            {formData?.organization && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Organisation:</span>
                <span>{formData?.organization}</span>
              </div>
            )}
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-muted/50 rounded-lg p-6">
          <h3 className="font-semibold text-primary mb-4 flex items-center">
            <Icon name="Settings" size={20} className="mr-2" />
            Préférences
          </h3>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Placement:</span>
              <span>{formData?.seatPreference || 'Aucune préférence'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Régime alimentaire:</span>
              <span>{formData?.dietaryRestrictions || 'Aucune restriction'}</span>
            </div>
            {formData?.networkingInterests?.length > 0 && (
              <div>
                <span className="text-muted-foreground">Intérêts networking:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {formData?.networkingInterests?.map((interest, index) => (
                    <span key={index} className="inline-flex px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Consents */}
      {(formData?.marketingConsent || formData?.mediaConsent) && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mb-8">
          <h3 className="font-semibold text-primary mb-4 flex items-center">
            <Icon name="Shield" size={20} className="mr-2" />
            Consentements
          </h3>
          
          <div className="space-y-2 text-sm">
            {formData?.marketingConsent && (
              <div className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-success" />
                <span>Communication marketing acceptée</span>
              </div>
            )}
            {formData?.mediaConsent && (
              <div className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-success" />
                <span>Utilisation média acceptée</span>
              </div>
            )}
          </div>
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <Button 
          variant="outline" 
          onClick={onBack}
          disabled={isSubmitting}
        >
          <Icon name="ArrowLeft" size={16} className="mr-2" />
          Retour
        </Button>
        
        <Button 
          variant="default" 
          onClick={handleConfirm}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Icon name="Loader2" size={16} className="mr-2 animate-spin" />
              Inscription en cours...
            </>
          ) : (
            <>
              <Icon name="Check" size={16} className="mr-2" />
              Confirmer l'inscription
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default ConfirmationStep;