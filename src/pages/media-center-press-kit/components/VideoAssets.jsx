import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const VideoAssets = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showEmbedCode, setShowEmbedCode] = useState(null);

  const videoAssets = [
    {
      id: 1,
      title: 'AI-KARANGUÉ Launch Trailer',
      description: 'Official promotional video showcasing the platform capabilities',
      thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=450&fit=crop',
      duration: '2:45',
      format: 'MP4',
      size: '125 MB',
      resolution: '1920x1080',
      embedCode: '<iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allowfullscreen></iframe>'
    },
    {
      id: 2,
      title: 'Gov\'Athon Victory Interview',
      description: 'Team interview following the Gov\'Athon 2024 victory',
      thumbnail: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=450&fit=crop',
      duration: '8:32',
      format: 'MP4',
      size: '340 MB',
      resolution: '1920x1080',
      embedCode: '<iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allowfullscreen></iframe>'
    },
    {
      id: 3,
      title: 'Development Documentary',
      description: 'Behind-the-scenes look at AI-KARANGUÉ development process',
      thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=450&fit=crop',
      duration: '15:20',
      format: 'MP4',
      size: '680 MB',
      resolution: '1920x1080',
      embedCode: '<iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allowfullscreen></iframe>'
    },
    {
      id: 4,
      title: 'Platform Demo Walkthrough',
      description: 'Comprehensive demonstration of AI-KARANGUÉ features',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop',
      duration: '12:15',
      format: 'MP4',
      size: '520 MB',
      resolution: '1920x1080',
      embedCode: '<iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allowfullscreen></iframe>'
    },
    {
      id: 5,
      title: 'Team Testimonials',
      description: 'Individual team member interviews and insights',
      thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=450&fit=crop',
      duration: '6:48',
      format: 'MP4',
      size: '290 MB',
      resolution: '1920x1080',
      embedCode: '<iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allowfullscreen></iframe>'
    },
    {
      id: 6,
      title: 'African Tech Innovation Story',
      description: 'Contextual piece about African technology advancement',
      thumbnail: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=450&fit=crop',
      duration: '10:30',
      format: 'MP4',
      size: '450 MB',
      resolution: '1920x1080',
      embedCode: '<iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allowfullscreen></iframe>'
    }
  ];

  const playVideo = (video) => {
    setSelectedVideo(video);
  };

  const closeVideo = () => {
    setSelectedVideo(null);
  };

  const toggleEmbedCode = (videoId) => {
    setShowEmbedCode(showEmbedCode === videoId ? null : videoId);
  };

  const copyEmbedCode = (embedCode) => {
    navigator.clipboard?.writeText(embedCode);
    // You could add a toast notification here
  };

  return (
    <section className="bg-white rounded-xl shadow-soft border border-gray-200 p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-primary mb-2">Video Assets</h2>
        <p className="text-muted-foreground">Professional video content with embed codes for easy sharing</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videoAssets?.map((video) => (
          <div key={video?.id} className="bg-muted rounded-lg overflow-hidden hover:shadow-medium transition-all duration-300">
            <div className="relative aspect-video overflow-hidden group cursor-pointer" onClick={() => playVideo(video)}>
              <img
                src={video?.thumbnail}
                alt={video?.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                  <Icon name="Play" size={24} className="text-primary ml-1" />
                </div>
              </div>

              <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                {video?.duration}
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-primary mb-2 line-clamp-2">{video?.title}</h3>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{video?.description}</p>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                <span>{video?.resolution}</span>
                <span>{video?.format} • {video?.size}</span>
              </div>

              <div className="space-y-2">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" fullWidth>
                    <Icon name="Download" size={14} className="mr-2" />
                    Download
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => toggleEmbedCode(video?.id)}
                  >
                    <Icon name="Code" size={14} />
                  </Button>
                </div>

                {showEmbedCode === video?.id && (
                  <div className="mt-3 p-3 bg-gray-100 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-muted-foreground">Embed Code</span>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => copyEmbedCode(video?.embedCode)}
                      >
                        <Icon name="Copy" size={14} />
                      </Button>
                    </div>
                    <Input
                      type="text"
                      value={video?.embedCode}
                      readOnly
                      className="text-xs font-mono"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-gray-200">
        <Button variant="default">
          <Icon name="Download" size={16} className="mr-2" />
          Download All Videos
        </Button>
        <Button variant="outline">
          <Icon name="Archive" size={16} className="mr-2" />
          Get ZIP Package
        </Button>
        <Button variant="outline">
          <Icon name="Share2" size={16} className="mr-2" />
          Share Collection
        </Button>
      </div>
      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={closeVideo}>
          <div className="relative max-w-4xl w-full">
            <button
              onClick={closeVideo}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors z-10"
            >
              <Icon name="X" size={32} />
            </button>
            
            <div className="bg-white rounded-lg overflow-hidden">
              <div className="aspect-video bg-black flex items-center justify-center">
                <div className="text-white text-center">
                  <Icon name="Play" size={64} className="mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">{selectedVideo?.title}</p>
                  <p className="text-sm opacity-75 mt-2">Video player would be embedded here</p>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">{selectedVideo?.title}</h3>
                <p className="text-muted-foreground mb-4">{selectedVideo?.description}</p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    <span className="mr-4">Duration: {selectedVideo?.duration}</span>
                    <span className="mr-4">Resolution: {selectedVideo?.resolution}</span>
                    <span>Size: {selectedVideo?.size}</span>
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

export default VideoAssets;