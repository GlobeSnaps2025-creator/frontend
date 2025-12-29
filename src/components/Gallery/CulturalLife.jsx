import React from 'react'
import { Sparkles, Heart } from 'lucide-react'
import './CulturalLife.css'

function CulturalLife() {
  const culturalEvents = [
    {
      id: 1,
      title: 'Holi Festival',
      location: 'India',
      image: '/images/cultural/india-holi-festival.jpg',
      description: 'Festival of colors celebrating spring'
    },
    {
      id: 2,
      title: 'Rio Carnival',
      location: 'Brazil',
      image: '/images/cultural/brazil-carnival.jpg',
      description: 'World\'s biggest carnival celebration'
    },
    {
      id: 3,
      title: 'Cherry Blossom',
      location: 'Japan',
      image: '/images/cultural/japan-cherry-blossom.jpg',
      description: 'Traditional hanami festival in spring'
    },
    {
      id: 4,
      title: 'Flamenco Dance',
      location: 'Spain',
      image: '/images/cultural/spain-flamenco.jpg',
      description: 'Passionate traditional Spanish dance'
    },
    {
      id: 5,
      title: 'Moroccan Souk',
      location: 'Morocco',
      image: '/images/cultural/morocco-market.jpg',
      description: 'Vibrant traditional marketplace'
    },
    {
      id: 6,
      title: 'Floating Market',
      location: 'Thailand',
      image: '/images/cultural/thailand-floating-market.jpg',
      description: 'Traditional water-based market'
    }
  ]

  return (
    <section id="cultural-life" className="cultural-life section">
      <div className="container">
        <h2 className="section-title">Cultural Life & Traditions</h2>
        <p className="section-subtitle">
          Experience the rich diversity of global cultures through vibrant photography
        </p>

        <div className="cultural-masonry">
          {culturalEvents.map((event, index) => (
            <div 
              key={event.id} 
              className={`cultural-item cultural-item-${(index % 3) + 1}`}
            >
              <div className="cultural-image-wrapper">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="cultural-image"
                  loading="lazy"
                />
                <div className="cultural-overlay">
                  <div className="cultural-content">
                    <div className="cultural-badge">
                      <Sparkles size={14} />
                      <span>{event.location}</span>
                    </div>
                    <h3 className="cultural-title">{event.title}</h3>
                    <p className="cultural-description">{event.description}</p>
                    <button className="cultural-like-button">
                      <Heart size={16} />
                      <span>Save</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CulturalLife