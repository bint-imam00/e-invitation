import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MediaGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('team');
  const [selectedImage, setSelectedImage] = useState(null);

  const mediaCategories = [
    { id: 'team', name: 'Team Photos', icon: 'Users' },
    { id: 'workspace', name: 'Development', icon: 'Code' },
    { id: 'victory', name: 'Gov\'Athon Victory', icon: 'Trophy' },
    { id: 'interface', name: 'AI-KARANGUÉ UI', icon: 'Monitor' },
    { id: 'logos', name: 'Brand Assets', icon: 'Image' }
  ];

  const mediaAssets = {
    team: [
      {
        id: 1,
        url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',
        title: 'AI-KARANGUÉ Development Team',
        description: 'Core team members during development phase',
        resolution: '4000x3000',
        format: 'JPG'
      },
      {
        id: 2,
        url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=600&fit=crop',
        title: 'Team Leadership Portrait',
        description: 'Executive team professional headshots',
        resolution: '3200x2400',
        format: 'PNG'
      },
      {
        id: 3,
        url: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop',
        title: 'Collaborative Work Session',
        description: 'Team brainstorming and planning session',
        resolution: '5000x3750',
        format: 'JPG'
      }
    ],
    workspace: [
      {
        id: 4,
        url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop',
        title: 'Development Environment',
        description: 'AI-KARANGUÉ coding workspace setup',
        resolution: '4500x3000',
        format: 'JPG'
      },
      {
        id: 5,
        url: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop',
        title: 'Technical Architecture',
        description: 'System design and planning boards',
        resolution: '3600x2700',
        format: 'PNG'
      }
    ],
    victory: [
      {
        id: 6,
        url: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop',
        title: 'Gov\'Athon 2024 Victory Moment',
        description: 'Team celebrating the Gov\'Athon win',
        resolution: '4800x3200',
        format: 'JPG'
      },
      {
        id: 7,
        url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&h=600&fit=crop',
        title: 'Award Ceremony',
        description: 'Official Gov\'Athon award presentation',
        resolution: '4000x3000',
        format: 'JPG'
      }
    ],
    interface: [
      {
        id: 8,
        url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
        title: 'AI-KARANGUÉ Dashboard',
        description: 'Main platform interface preview',
        resolution: '2560x1440',
        format: 'PNG'
      },
      {
        id: 9,
        url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
        title: 'Analytics Interface',
        description: 'AI insights and data visualization',
        resolution: '3840x2160',
        format: 'PNG'
      }
    ],
    logos: [
      {
        id: 10,
        url: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
        title: 'AI-KARANGUÉ Logo Suite',
        description: 'Complete brand identity package',
        resolution: 'Vector',
        format: 'SVG'
      },
      {
        id: 11,
        url: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&h=600&fit=crop',
        title: 'Brand Guidelines',
        description: 'Color palette and typography guide',
        resolution: '2480x3508',
        format: 'PDF'
      }
    ]
  };

  const currentAssets = mediaAssets?.[selectedCategory] || [];

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <section className="bg-white rounded-xl shadow-soft border border-gray-200 p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-primary mb-2">Media Gallery</h2>
        <p className="text-muted-foreground">High-resolution images and brand assets for media use</p>
      </div>
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200">
        {mediaCategories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => setSelectedCategory(category?.id)}
            className={`flex items-center space-x-2 px-4 py-3 rounded-t-lg text-sm font-medium transition-all duration-200 ${
              selectedCategory === category?.id
                ? 'bg-primary text-primary-foreground border-b-2 border-primary'
                : 'text-muted-foreground hover:text-primary hover:bg-muted'
            }`}
          >
            <Icon name={category?.icon} size={16} />
            <span>{category?.name}</span>
          </button>
        ))}
      </div>
      {/* Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {currentAssets?.map((asset) => (
          <div
            key={asset?.id}
            className="group relative bg-muted rounded-lg overflow-hidden cursor-pointer hover:shadow-medium transition-all duration-300"
            onClick={() => openLightbox(asset)}
          >
            <div className="aspect-video overflow-hidden">
              <Image
                src={asset?.url}
                alt={asset?.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Icon name="ZoomIn" size={32} className="text-white" />
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-primary mb-1 line-clamp-1">{asset?.title}</h3>
              <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{asset?.description}</p>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{asset?.resolution}</span>
                <span className="bg-secondary/10 text-secondary px-2 py-1 rounded">{asset?.format}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Download Actions */}
      <div className="flex flex-wrap gap-3 pt-6 border-t border-gray-200">
        <Button variant="default">
          <Icon name="Download" size={16} className="mr-2" />
          Download All ({currentAssets?.length} files)
        </Button>
        <Button variant="outline">
          <Icon name="Archive" size={16} className="mr-2" />
          Download ZIP
        </Button>
        <Button variant="outline">
          <Icon name="Link" size={16} className="mr-2" />
          Get Shareable Links
        </Button>
      </div>
      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={closeLightbox}>
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <Icon name="X" size={32} />
            </button>
            
            <div className="bg-white rounded-lg overflow-hidden">
              <Image
                src={selectedImage?.url}
                alt={selectedImage?.title}
                className="w-full h-auto max-h-[70vh] object-contain"
              />
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">{selectedImage?.title}</h3>
                <p className="text-muted-foreground mb-4">{selectedImage?.description}</p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    <span className="mr-4">Resolution: {selectedImage?.resolution}</span>
                    <span>Format: {selectedImage?.format}</span>
                  </div>
                  <Button variant="default" size="sm">
                    <Icon name="Download" size={16} className="mr-2" />
                    Download
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MediaGallery;