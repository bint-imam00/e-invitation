import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MediaCoverage = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const coverageItems = [
    {
      id: 1,
      title: "Senegalese AI Startup Wins Gov\'Athon 2024 with Zero Budget Innovation",
      publication: "TechCrunch Africa",
      date: "August 28, 2025",
      type: "international",
      url: "#",
      excerpt: "AI-KARANGUÉ demonstrates that breakthrough innovation doesn't require massive funding, just vision and determination...",
      logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop"
    },
    {
      id: 2,
      title: "L'Intelligence Artificielle Sénégalaise à l'Honneur",
      publication: "Le Soleil",
      date: "August 30, 2025",
      type: "local",
      url: "#",
      excerpt: "Une équipe sénégalaise révolutionne l'approche de l'IA en Afrique avec AI-KARANGUÉ, une plateforme développée localement...",
      logo: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=100&h=100&fit=crop"
    },
    {
      id: 3,
      title: "African Tech Innovation: The AI-KARANGUÉ Story",
      publication: "Disrupt Africa",
      date: "September 1, 2025",
      type: "regional",
      url: "#",
      excerpt: "From Gov'Athon victory to continental recognition, AI-KARANGUÉ represents the new wave of African technological sovereignty...",
      logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop"
    },
    {
      id: 4,
      title: "Zero Budget, Maximum Impact: Senegal's AI Revolution",
      publication: "Ventures Africa",
      date: "September 2, 2025",
      type: "regional",
      url: "#",
      excerpt: "How a Senegalese team proved that innovation thrives on creativity, not capital, with their groundbreaking AI platform...",
      logo: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=100&fit=crop"
    },
    {
      id: 5,
      title: "AI-KARANGUÉ: La Fierté Technologique du Sénégal",
      publication: "Sud Quotidien",
      date: "September 3, 2025",
      type: "local",
      url: "#",
      excerpt: "Cette innovation locale prouve que le Sénégal peut rivaliser avec les géants technologiques mondiaux...",
      logo: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=100&h=100&fit=crop"
    },
    {
      id: 6,
      title: "The Future of AI is Being Written in Africa",
      publication: "MIT Technology Review",
      date: "September 4, 2025",
      type: "international",
      url: "#",
      excerpt: "AI-KARANGUÉ's success story challenges conventional wisdom about tech development and funding requirements...",
      logo: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=100&h=100&fit=crop"
    },
    {
      id: 7,
      title: "Senegal\'s Tech Ecosystem Gets Global Recognition",
      publication: "African Business",
      date: "September 5, 2025",
      type: "regional",
      url: "#",
      excerpt: "The AI-KARANGUÉ launch event symbolizes Africa\'s growing influence in the global technology landscape...",
      logo: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=100&h=100&fit=crop"
    },
    {
      id: 8,
      title: "Innovation Sans Frontières: Le Modèle AI-KARANGUÉ",
      publication: "Jeune Afrique",
      date: "September 5, 2025",
      type: "regional",
      url: "#",
      excerpt: "Comment une équipe sénégalaise redéfinit les règles du développement technologique en Afrique...",
      logo: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=100&h=100&fit=crop"
    }
  ];

  const filterOptions = [
    { id: 'all', label: 'All Coverage', count: coverageItems?.length },
    { id: 'international', label: 'International', count: coverageItems?.filter(item => item?.type === 'international')?.length },
    { id: 'regional', label: 'Regional', count: coverageItems?.filter(item => item?.type === 'regional')?.length },
    { id: 'local', label: 'Local', count: coverageItems?.filter(item => item?.type === 'local')?.length }
  ];

  const filteredCoverage = selectedFilter === 'all' 
    ? coverageItems 
    : coverageItems?.filter(item => item?.type === selectedFilter);

  const getTypeColor = (type) => {
    switch (type) {
      case 'international': return 'bg-primary/10 text-primary';
      case 'regional': return 'bg-secondary/10 text-secondary';
      case 'local': return 'bg-success/10 text-success';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'international': return 'Globe';
      case 'regional': return 'Map';
      case 'local': return 'MapPin';
      default: return 'FileText';
    }
  };

  return (
    <section className="bg-white rounded-xl shadow-soft border border-gray-200 p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-primary mb-2">Media Coverage Timeline</h2>
        <p className="text-muted-foreground">Track AI-KARANGUÉ's journey through global and local media coverage</p>
      </div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200">
        {filterOptions?.map((filter) => (
          <button
            key={filter?.id}
            onClick={() => setSelectedFilter(filter?.id)}
            className={`flex items-center space-x-2 px-4 py-3 rounded-t-lg text-sm font-medium transition-all duration-200 ${
              selectedFilter === filter?.id
                ? 'bg-primary text-primary-foreground border-b-2 border-primary'
                : 'text-muted-foreground hover:text-primary hover:bg-muted'
            }`}
          >
            <span>{filter?.label}</span>
            <span className={`px-2 py-1 rounded-full text-xs ${
              selectedFilter === filter?.id 
                ? 'bg-primary-foreground/20' 
                : 'bg-muted'
            }`}>
              {filter?.count}
            </span>
          </button>
        ))}
      </div>
      {/* Coverage Grid */}
      <div className="space-y-4 mb-8">
        {filteredCoverage?.map((item) => (
          <div key={item?.id} className="bg-muted rounded-lg p-6 hover:shadow-medium transition-all duration-300">
            <div className="flex flex-col lg:flex-row lg:items-start gap-4">
              <div className="flex-shrink-0">
                <img
                  src={item?.logo}
                  alt={item?.publication}
                  className="w-16 h-16 rounded-lg object-cover"
                />
              </div>
              
              <div className="flex-grow">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-1 hover:text-primary/80 cursor-pointer">
                      {item?.title}
                    </h3>
                    <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                      <span className="font-medium">{item?.publication}</span>
                      <span>•</span>
                      <span>{item?.date}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(item?.type)}`}>
                      <Icon name={getTypeIcon(item?.type)} size={12} className="mr-1" />
                      {item?.type?.charAt(0)?.toUpperCase() + item?.type?.slice(1)}
                    </span>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {item?.excerpt}
                </p>
                
                <div className="flex items-center space-x-3">
                  <Button variant="outline" size="sm">
                    <Icon name="ExternalLink" size={14} className="mr-2" />
                    Read Article
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Icon name="Share2" size={14} className="mr-2" />
                    Share
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Icon name="Bookmark" size={14} className="mr-2" />
                    Save
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Coverage Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-6 border-t border-gray-200">
        <div className="text-center p-4 bg-primary/5 rounded-lg">
          <div className="text-2xl font-bold text-primary mb-1">{coverageItems?.length}</div>
          <div className="text-sm text-muted-foreground">Total Articles</div>
        </div>
        <div className="text-center p-4 bg-secondary/5 rounded-lg">
          <div className="text-2xl font-bold text-secondary mb-1">12</div>
          <div className="text-sm text-muted-foreground">Publications</div>
        </div>
        <div className="text-center p-4 bg-success/5 rounded-lg">
          <div className="text-2xl font-bold text-success mb-1">5</div>
          <div className="text-sm text-muted-foreground">Countries</div>
        </div>
        <div className="text-center p-4 bg-accent/5 rounded-lg">
          <div className="text-2xl font-bold text-accent mb-1">2.5M</div>
          <div className="text-sm text-muted-foreground">Est. Reach</div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 mt-8">
        <Button variant="default">
          <Icon name="Download" size={16} className="mr-2" />
          Download Coverage Report
        </Button>
        <Button variant="outline">
          <Icon name="Mail" size={16} className="mr-2" />
          Subscribe to Updates
        </Button>
        <Button variant="outline">
          <Icon name="Rss" size={16} className="mr-2" />
          RSS Feed
        </Button>
      </div>
    </section>
  );
};

export default MediaCoverage;