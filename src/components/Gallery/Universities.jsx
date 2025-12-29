import React from 'react'
import { GraduationCap, Star } from 'lucide-react'
import Card from '../shared/Card'
import './Universities.css'

function Universities() {
  const universities = [
    {
      id: 1,
      name: 'Oxford University',
      location: 'Oxford, UK',
      image: '/images/universities/oxford-university.jpg',
      ranking: '#1 UK',
      description: 'Oldest university in the English-speaking world'
    },
    {
      id: 2,
      name: 'Harvard University',
      location: 'Cambridge, USA',
      image: '/images/universities/harvard-yard.jpg',
      ranking: '#1 USA',
      description: 'Oldest institution of higher learning in the US'
    },
    {
      id: 3,
      name: 'Cambridge University',
      location: 'Cambridge, UK',
      image: '/images/universities/cambridge-kings-college.jpg',
      ranking: '#2 UK',
      description: 'Collegiate research university founded in 1209'
    },
    {
      id: 4,
      name: 'Stanford University',
      location: 'California, USA',
      image: '/images/universities/stanford-campus.jpg',
      ranking: 'Top 5 Global',
      description: 'Leading research university in Silicon Valley'
    },
    {
      id: 5,
      name: 'MIT',
      location: 'Massachusetts, USA',
      image: '/images/universities/mit-dome.jpg',
      ranking: 'Top 5 Global',
      description: 'Private research university emphasizing technology'
    },
    {
      id: 6,
      name: 'University of Tokyo',
      location: 'Tokyo, Japan',
      image: '/images/universities/tokyo-university.jpg',
      ranking: '#1 Asia',
      description: 'Japan\'s premier research university'
    }
  ]

  return (
    <section id="universities" className="universities section">
      <div className="container">
        <h2 className="section-title">Prestigious Universities</h2>
        <p className="section-subtitle">
          Explore the world's most beautiful and renowned academic institutions
        </p>

        <div className="universities-grid">
          {universities.map((university) => (
            <Card key={university.id} className="university-card">
              <div className="university-image-container">
                <img 
                  src={university.image} 
                  alt={university.name}
                  className="university-image"
                  loading="lazy"
                />
                <div className="university-ranking">
                  <Star size={14} fill="currentColor" />
                  <span>{university.ranking}</span>
                </div>
              </div>
              <div className="university-info">
                <div className="university-title-section">
                  <GraduationCap className="university-icon" size={22} />
                  <div>
                    <h3 className="university-name">{university.name}</h3>
                    <p className="university-location">{university.location}</p>
                  </div>
                </div>
                <p className="university-description">{university.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Universities