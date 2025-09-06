import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import PressReleaseSection from './components/PressReleaseSection';
import MediaGallery from './components/MediaGallery';
import VideoAssets from './components/VideoAssets';
import MediaRegistration from './components/MediaRegistration';
import MediaCoverage from './components/MediaCoverage';
import ContactInformation from './components/ContactInformation';

const MediaCenterPressKit = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Media Center & Press Kit - AI-KARANGUÉ Launch</title>
        <meta name="description" content="Comprehensive media resources for AI-KARANGUÉ launch coverage. Access press releases, high-resolution images, videos, and media registration." />
        <meta name="keywords" content="AI-KARANGUÉ, press kit, media center, Senegal AI, African technology, Gov'Athon winner" />
      </Helmet>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-primary/90 to-tech-deep text-white py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-4xl mx-auto">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-full p-4">
                  <Icon name="FileText" size={32} className="text-white" />
                </div>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6 font-accent">
                Media Center & Press Kit
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
                Comprehensive resources to amplify the AI-KARANGUÉ story across African and global media
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                <div className="flex items-center space-x-2 text-white/80">
                  <Icon name="Calendar" size={20} />
                  <span>Launch Event: September 6, 2025</span>
                </div>
                <div className="hidden sm:block w-1 h-1 bg-white/40 rounded-full"></div>
                <div className="flex items-center space-x-2 text-white/80">
                  <Icon name="MapPin" size={20} />
                  <span>CICAD, Dakar, Senegal</span>
                </div>
                <div className="hidden sm:block w-1 h-1 bg-white/40 rounded-full"></div>
                <div className="flex items-center space-x-2 text-white/80">
                  <Icon name="Trophy" size={20} />
                  <span>Gov'Athon 2024 Winner</span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold mb-1">50+</div>
                  <div className="text-sm text-white/70">Media Assets</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold mb-1">8</div>
                  <div className="text-sm text-white/70">Video Materials</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold mb-1">2</div>
                  <div className="text-sm text-white/70">Languages</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold mb-1">24/7</div>
                  <div className="text-sm text-white/70">Press Support</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Menu */}
        <section className="bg-white border-b border-gray-200 sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-6">
            <nav className="flex items-center space-x-8 py-4 overflow-x-auto">
              <a href="#press-release" className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
                <Icon name="FileText" size={16} />
                <span>Press Release</span>
              </a>
              <a href="#media-gallery" className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
                <Icon name="Image" size={16} />
                <span>Media Gallery</span>
              </a>
              <a href="#video-assets" className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
                <Icon name="Video" size={16} />
                <span>Video Assets</span>
              </a>
              <a href="#media-registration" className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
                <Icon name="UserPlus" size={16} />
                <span>Media Registration</span>
              </a>
              <a href="#coverage-timeline" className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
                <Icon name="TrendingUp" size={16} />
                <span>Coverage Timeline</span>
              </a>
              <a href="#press-contacts" className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
                <Icon name="Phone" size={16} />
                <span>Press Contacts</span>
              </a>
            </nav>
          </div>
        </section>

        {/* Content Sections */}
        <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
          {/* Press Release Section */}
          <div id="press-release">
            <PressReleaseSection />
          </div>

          {/* Media Gallery Section */}
          <div id="media-gallery">
            <MediaGallery />
          </div>

          {/* Video Assets Section */}
          <div id="video-assets">
            <VideoAssets />
          </div>

          {/* Media Registration Section */}
          <div id="media-registration">
            <MediaRegistration />
          </div>

          {/* Media Coverage Timeline */}
          <div id="coverage-timeline">
            <MediaCoverage />
          </div>

          {/* Contact Information */}
          <div id="press-contacts">
            <ContactInformation />
          </div>
        </div>

        {/* Footer CTA */}
        <section className="bg-gradient-to-r from-secondary to-african-energy text-white py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-accent">
              Ready to Cover the Story?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join us in documenting Africa's most ambitious tech launch
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#media-registration"
                className="inline-flex items-center px-8 py-4 bg-white text-secondary font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Icon name="UserPlus" size={20} className="mr-2" />
                Register for Media Access
              </a>
              <a
                href="#press-contacts"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-secondary transition-colors"
              >
                <Icon name="Phone" size={20} className="mr-2" />
                Contact Press Team
              </a>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-secondary to-african-energy rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">AK</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold font-accent">AI-KARANGUÉ</h3>
                  <p className="text-sm text-white/70">Media Center</p>
                </div>
              </div>
              <p className="text-white/80 mb-4">
                Comprehensive media resources for covering Africa's most ambitious AI launch.
              </p>
              <div className="flex items-center space-x-4">
                <Icon name="Mail" size={20} className="text-white/60" />
                <span className="text-sm">press@ai-karangue.sn</span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#press-release" className="hover:text-white transition-colors">Press Release</a></li>
                <li><a href="#media-gallery" className="hover:text-white transition-colors">Media Gallery</a></li>
                <li><a href="#video-assets" className="hover:text-white transition-colors">Video Assets</a></li>
                <li><a href="#media-registration" className="hover:text-white transition-colors">Media Registration</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Event Info</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>September 6, 2025</li>
                <li>CICAD, Dakar</li>
                <li>Gov'Athon Winner</li>
                <li>African Tech Innovation</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-white/60">
            <p>&copy; {new Date()?.getFullYear()} AI-KARANGUÉ. All rights reserved. | Media resources for editorial use only.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MediaCenterPressKit;