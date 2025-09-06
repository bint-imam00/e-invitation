import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ContactInformation = () => {
  const [selectedContact, setSelectedContact] = useState(null);
  const [quickMessage, setQuickMessage] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isMessageSent, setIsMessageSent] = useState(false);

  const pressContacts = [
    {
      id: 1,
      name: "Amadou Diallo",
      title: "Press Relations Director",
      role: "Primary media contact for interviews and press inquiries",
      email: "press@ai-karangue.sn",
      phone: "+221 77 123 45 67",
      languages: ["French", "English", "Wolof"],
      availability: "Monday - Friday, 9:00 - 18:00 GMT",
      specialties: ["Media Relations", "Interview Coordination", "Press Releases"],
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Fatou Seck",
      title: "Technical Communications Lead",
      role: "Technical expert for AI-KARANGUÉ platform demonstrations",
      email: "tech.media@ai-karangue.sn",
      phone: "+221 76 987 65 43",
      languages: ["French", "English"],
      availability: "Tuesday - Saturday, 10:00 - 17:00 GMT",
      specialties: ["Technical Interviews", "Product Demos", "AI Explanations"],
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Ousmane Ba",
      title: "International Media Coordinator",
      role: "Liaison for international press and global media outlets",
      email: "international@ai-karangue.sn",
      phone: "+221 78 456 78 90",
      languages: ["English", "French", "Arabic"],
      availability: "Monday - Friday, 8:00 - 20:00 GMT",
      specialties: ["International Press", "Global Partnerships", "Cross-cultural Communication"],
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    }
  ];

  const quickInquiries = [
    {
      icon: "Calendar",
      title: "Interview Scheduling",
      description: "Schedule interviews with team members",
      action: "Schedule Now"
    },
    {
      icon: "Camera",
      title: "Photo/Video Requests",
      description: "Request specific media assets",
      action: "Request Assets"
    },
    {
      icon: "FileText",
      title: "Press Kit Access",
      description: "Download complete press materials",
      action: "Access Kit"
    },
    {
      icon: "Users",
      title: "Event Accreditation",
      description: "Media credentials for launch event",
      action: "Get Credentials"
    }
  ];

  const handleContactSelect = (contact) => {
    setSelectedContact(selectedContact?.id === contact?.id ? null : contact);
  };

  const handleQuickMessageChange = (e) => {
    const { name, value } = e?.target;
    setQuickMessage(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleQuickMessageSubmit = (e) => {
    e?.preventDefault();
    setIsMessageSent(true);
    setTimeout(() => {
      setIsMessageSent(false);
      setQuickMessage({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <section className="bg-white rounded-xl shadow-soft border border-gray-200 p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-primary mb-2">Press Contacts</h2>
        <p className="text-muted-foreground">Direct access to our media relations team for interviews and inquiries</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Cards */}
        <div className="space-y-4">
          {pressContacts?.map((contact) => (
            <div key={contact?.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-medium transition-all duration-300">
              <div 
                className="p-6 cursor-pointer"
                onClick={() => handleContactSelect(contact)}
              >
                <div className="flex items-start space-x-4">
                  <img
                    src={contact?.avatar}
                    alt={contact?.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  
                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-primary">{contact?.name}</h3>
                      <Icon 
                        name={selectedContact?.id === contact?.id ? "ChevronUp" : "ChevronDown"} 
                        size={20} 
                        className="text-muted-foreground" 
                      />
                    </div>
                    
                    <p className="text-secondary font-medium mb-1">{contact?.title}</p>
                    <p className="text-sm text-muted-foreground mb-3">{contact?.role}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {contact?.languages?.map((lang) => (
                        <span key={lang} className="px-2 py-1 bg-muted text-xs rounded-full">
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {selectedContact?.id === contact?.id && (
                <div className="px-6 pb-6 border-t border-gray-200 bg-muted/30">
                  <div className="pt-4 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-3">
                        <Icon name="Mail" size={16} className="text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Email</p>
                          <p className="text-sm font-medium">{contact?.email}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Icon name="Phone" size={16} className="text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Phone</p>
                          <p className="text-sm font-medium">{contact?.phone}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Icon name="Clock" size={16} className="text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Availability</p>
                        <p className="text-sm font-medium">{contact?.availability}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Specialties</p>
                      <div className="flex flex-wrap gap-2">
                        {contact?.specialties?.map((specialty) => (
                          <span key={specialty} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button variant="default" size="sm">
                        <Icon name="Mail" size={14} className="mr-2" />
                        Send Email
                      </Button>
                      <Button variant="outline" size="sm">
                        <Icon name="Calendar" size={14} className="mr-2" />
                        Schedule Call
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Actions & Contact Form */}
        <div className="space-y-6">
          {/* Quick Inquiries */}
          <div className="bg-muted rounded-lg p-6">
            <h3 className="font-semibold text-primary mb-4">Quick Inquiries</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {quickInquiries?.map((inquiry, index) => (
                <div key={index} className="bg-white rounded-lg p-4 hover:shadow-soft transition-all duration-200 cursor-pointer">
                  <div className="flex items-center space-x-3 mb-2">
                    <Icon name={inquiry?.icon} size={20} className="text-primary" />
                    <h4 className="font-medium text-sm">{inquiry?.title}</h4>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">{inquiry?.description}</p>
                  <Button variant="outline" size="sm" fullWidth>
                    {inquiry?.action}
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Message Form */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
            <h3 className="font-semibold text-primary mb-4">Send Quick Message</h3>
            
            {isMessageSent ? (
              <div className="text-center py-8">
                <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-4" />
                <h4 className="font-semibold text-success mb-2">Message Sent!</h4>
                <p className="text-sm text-muted-foreground">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleQuickMessageSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={quickMessage?.name}
                    onChange={handleQuickMessageChange}
                    required
                  />
                  
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={quickMessage?.email}
                    onChange={handleQuickMessageChange}
                    required
                  />
                </div>

                <Input
                  label="Subject"
                  name="subject"
                  type="text"
                  placeholder="Brief subject line"
                  value={quickMessage?.subject}
                  onChange={handleQuickMessageChange}
                  required
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Your message..."
                    value={quickMessage?.message}
                    onChange={handleQuickMessageChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  />
                </div>

                <Button type="submit" variant="default" fullWidth>
                  <Icon name="Send" size={16} className="mr-2" />
                  Send Message
                </Button>
              </form>
            )}
          </div>

          {/* Emergency Contact */}
          <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-6">
            <h3 className="font-semibold text-primary mb-4 flex items-center">
              <Icon name="AlertCircle" size={20} className="mr-2" />
              Emergency Media Contact
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              For urgent media inquiries outside business hours
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Icon name="Phone" size={16} className="text-secondary" />
                <span className="text-sm font-medium">+221 70 000 00 00</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Mail" size={16} className="text-secondary" />
                <span className="text-sm font-medium">urgent@ai-karangue.sn</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInformation;