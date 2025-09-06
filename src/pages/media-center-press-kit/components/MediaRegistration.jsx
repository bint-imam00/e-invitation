import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { MediaRegistrationService } from '../../../services/mediaRegistrationService';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const MediaRegistration = () => {
  const { user, loading: authLoading } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    position: '',
    mediaType: '',
    coverage: '',
    specialRequests: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [existingRegistration, setExistingRegistration] = useState(null);
  const [loading, setLoading] = useState(true);

  const mediaTypeOptions = [
    { value: 'newspaper', label: 'Newspaper/Print Media' },
    { value: 'television', label: 'Television' },
    { value: 'radio', label: 'Radio' },
    { value: 'online', label: 'Online Publication' },
    { value: 'blog', label: 'Blog/Independent Media' },
    { value: 'podcast', label: 'Podcast' },
    { value: 'freelance', label: 'Freelance Journalist' },
    { value: 'other', label: 'Other' }
  ];

  const coverageOptions = [
    { value: 'event_coverage', label: 'Event Coverage' },
    { value: 'interviews', label: 'Team Interviews' },
    { value: 'tech_story', label: 'Technology Feature Story' },
    { value: 'african_innovation', label: 'African Innovation Angle' },
    { value: 'startup_journey', label: 'Startup Journey Story' },
    { value: 'live_coverage', label: 'Live Event Coverage' },
    { value: 'post_event', label: 'Post-Event Analysis' }
  ];

  // Load existing registration when user is available
  useEffect(() => {
    const loadExistingRegistration = async () => {
      if (!user || authLoading) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const { data, error } = await MediaRegistrationService?.getUserRegistration();
        
        if (!error && data) {
          setExistingRegistration(data);
          setFormData({
            fullName: data?.full_name || '',
            email: data?.email || '',
            phone: data?.phone || '',
            organization: data?.organization || '',
            position: data?.position || '',
            mediaType: data?.media_type || '',
            coverage: data?.coverage || '',
            specialRequests: data?.special_requests || ''
          });
        }
      } catch (err) {
        setError('Failed to load existing registration');
      } finally {
        setLoading(false);
      }
    };

    loadExistingRegistration();
  }, [user, authLoading]);

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!user) {
      setError('You must be signed in to register for media access');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      // Map form data to database schema
      const registrationData = {
        full_name: formData?.fullName,
        email: formData?.email,
        phone: formData?.phone,
        organization: formData?.organization,
        position: formData?.position,
        media_type: formData?.mediaType,
        coverage: formData?.coverage,
        special_requests: formData?.specialRequests || null
      };

      const { data, error } = existingRegistration
        ? await MediaRegistrationService?.updateRegistration(existingRegistration?.id, registrationData)
        : await MediaRegistrationService?.createRegistration(registrationData);

      if (error) {
        setError(error?.message);
        return;
      }

      setExistingRegistration(data);
      setIsSubmitted(true);

      // Reset form submission state after showing success
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);

    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Show loading state
  if (authLoading || loading) {
    return (
      <section className="bg-white rounded-xl shadow-soft border border-gray-200 p-8">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Icon name="FileText" size={32} className="text-primary" />
          </div>
          <p className="text-muted-foreground">Loading registration form...</p>
        </div>
      </section>
    );
  }

  // Show success state
  if (isSubmitted) {
    return (
      <section className="bg-white rounded-xl shadow-soft border border-gray-200 p-8">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="CheckCircle" size={32} className="text-success" />
          </div>
          <h3 className="text-2xl font-bold text-primary mb-2">
            {existingRegistration ? 'Registration Updated!' : 'Registration Successful!'}
          </h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Thank you for registering for media access. Our press team will contact you within 24 hours with your credentials and additional information.
          </p>
          {existingRegistration?.registration_code && (
            <div className="bg-muted rounded-lg p-4 max-w-md mx-auto">
              <p className="text-sm text-muted-foreground mb-2">Your registration ID:</p>
              <p className="font-mono text-primary font-semibold">
                {existingRegistration?.registration_code}
              </p>
            </div>
          )}
        </div>
      </section>
    );
  }

  // Show authentication required state
  if (!user) {
    return (
      <section className="bg-white rounded-xl shadow-soft border border-gray-200 p-8">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Lock" size={32} className="text-warning" />
          </div>
          <h3 className="text-2xl font-bold text-primary mb-2">Authentication Required</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Please sign in to register for media access and exclusive interview opportunities.
          </p>
          <Button 
            variant="default"
            onClick={() => window.location.href = '/auth/signin'}
          >
            Sign In to Register
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white rounded-xl shadow-soft border border-gray-200 p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-primary mb-2">
          {existingRegistration ? 'Update Media Registration' : 'Media Registration'}
        </h2>
        <p className="text-muted-foreground">
          {existingRegistration 
            ? 'Update your media access registration and interview preferences' :'Register for accredited media access and exclusive interview opportunities'
          }
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Registration Form */}
        <div className="lg:col-span-2">
          {error && (
            <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="AlertCircle" size={16} className="text-destructive flex-shrink-0" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                value={formData?.fullName}
                onChange={handleInputChange}
                required
              />
              
              <Input
                label="Email Address"
                name="email"
                type="email"
                placeholder="your.email@organization.com"
                value={formData?.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Phone Number"
                name="phone"
                type="tel"
                placeholder="+221 XX XXX XX XX"
                value={formData?.phone}
                onChange={handleInputChange}
                required
              />
              
              <Input
                label="Organization"
                name="organization"
                type="text"
                placeholder="Media organization name"
                value={formData?.organization}
                onChange={handleInputChange}
                required
              />
            </div>

            <Input
              label="Position/Title"
              name="position"
              type="text"
              placeholder="e.g., Senior Technology Reporter"
              value={formData?.position}
              onChange={handleInputChange}
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Media Type"
                placeholder="Select media type"
                options={mediaTypeOptions}
                value={formData?.mediaType}
                onChange={(value) => handleSelectChange('mediaType', value)}
                required
              />
              
              <Select
                label="Coverage Interest"
                placeholder="Select coverage type"
                options={coverageOptions}
                value={formData?.coverage}
                onChange={(value) => handleSelectChange('coverage', value)}
                required
              />
            </div>

            <Input
              label="Special Requests"
              name="specialRequests"
              type="text"
              placeholder="Interview requests, specific access needs, etc."
              value={formData?.specialRequests}
              onChange={handleInputChange}
              description="Optional: Any specific requirements or interview requests"
            />

            <Button 
              type="submit" 
              variant="default" 
              fullWidth
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Icon name="Loader2" size={16} className="mr-2 animate-spin" />
                  {existingRegistration ? 'Updating...' : 'Submitting...'}
                </>
              ) : (
                <>
                  <Icon name="Send" size={16} className="mr-2" />
                  {existingRegistration ? 'Update Registration' : 'Submit Media Registration'}
                </>
              )}
            </Button>
          </form>
        </div>

        {/* Benefits & Information */}
        <div className="space-y-6">
          <div className="bg-muted rounded-lg p-6">
            <h3 className="font-semibold text-primary mb-4 flex items-center">
              <Icon name="Star" size={20} className="mr-2" />
              Media Benefits
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start">
                <Icon name="Check" size={16} className="mr-2 mt-0.5 text-success flex-shrink-0" />
                Priority seating at launch event
              </li>
              <li className="flex items-start">
                <Icon name="Check" size={16} className="mr-2 mt-0.5 text-success flex-shrink-0" />
                Exclusive interview opportunities
              </li>
              <li className="flex items-start">
                <Icon name="Check" size={16} className="mr-2 mt-0.5 text-success flex-shrink-0" />
                High-resolution media assets
              </li>
              <li className="flex items-start">
                <Icon name="Check" size={16} className="mr-2 mt-0.5 text-success flex-shrink-0" />
                Press kit and background materials
              </li>
              <li className="flex items-start">
                <Icon name="Check" size={16} className="mr-2 mt-0.5 text-success flex-shrink-0" />
                Live stream access credentials
              </li>
              <li className="flex items-start">
                <Icon name="Check" size={16} className="mr-2 mt-0.5 text-success flex-shrink-0" />
                Post-event follow-up materials
              </li>
            </ul>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
            <h3 className="font-semibold text-primary mb-4 flex items-center">
              <Icon name="Clock" size={20} className="mr-2" />
              Important Dates
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Registration Deadline:</span>
                <span className="font-medium">September 4, 2025</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Credential Distribution:</span>
                <span className="font-medium">September 5, 2025</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Launch Event:</span>
                <span className="font-medium">September 6, 2025</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Press Conference:</span>
                <span className="font-medium">Post-event</span>
              </div>
            </div>
          </div>

          <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-6">
            <h3 className="font-semibold text-primary mb-4 flex items-center">
              <Icon name="MapPin" size={20} className="mr-2" />
              Event Location
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Centre International de Conférences Abdou Diouf (CICAD)
            </p>
            <p className="text-sm text-muted-foreground">
              Route de l'Aéroport, Dakar, Sénégal
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MediaRegistration;