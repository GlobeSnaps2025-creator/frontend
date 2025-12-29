import React from 'react'
import { Landmark, Calendar } from 'lucide-react'
import Card from '../shared/Card'
import './HistoricalSites.css'

function HistoricalSites() {
  const sites = [
    {
      id: 1,
      name: 'Colosseum',
      location: 'Rome, Italy',
      image: '/images/historical/rome-colosseum.jpg',
      year: '70-80 AD',
      description: 'Ancient amphitheater and architectural marvel'
    },
    {
      id: 2,
      name: 'Pyramids of Giza',
      location: 'Cairo, Egypt',
      image: '/images/historical/egypt-pyramids.jpg',
      year: '2580-2560 BC',
      description: 'Last remaining wonder of the ancient world'
    },
    {
      id: 3,
      name: 'Taj Mahal',
      location: 'Agra, India',
      image: '/images/historical/india-taj-mahal.jpg',
      year: '1632-1653',
      description: 'Ivory-white marble mausoleum on the Yamuna'
    },
    {
      id: 4,
      name: 'Parthenon',
      location: 'Athens, Greece',
      image: '/images/historical/greece-parthenon.jpg',
      year: '447-432 BC',
      description: 'Former temple dedicated to Athena'
    },
    {
      id: 5,
      name: 'Great Wall',
      location: 'China',
      image: '/images/historical/china-great-wall.jpg',
      year: '7th century BC',
      description: 'Series of fortifications across northern China'
    },
    {
      id: 6,
      name: 'Machu Picchu',
      location: 'Cusco, Peru',
      image: '/images/historical/peru-machu-picchu.jpg',
      year: '1450 AD',
      description: '15th-century Inca citadel in the Andes'
    }
  ]

  return (
    <section id="historical-sites" className="historical-sites section">
      <div className="container">
        <h2 className="section-title">Historical Sites</h2>
        <p className="section-subtitle">
          Journey through time and explore humanity's greatest architectural achievements
        </p>

        <div className="historical-grid">
          {sites.map((site) => (
            <Card key={site.id} className="historical-card">
              <div className="historical-image-wrapper">
                <img 
                  src={site.image} 
                  alt={site.name}
                  className="historical-image"
                  loading="lazy"
                />
                <div className="historical-gradient"></div>
              </div>
              <div className="historical-content">
                <div className="historical-header">
                  <Landmark className="historical-icon" size={20} />
                  <h3 className="historical-name">{site.name}</h3>
                </div>
                <p className="historical-location">{site.location}</p>
                <p className="historical-description">{site.description}</p>
                <div className="historical-year">
                  <Calendar size={14} />
                  <span>{site.year}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HistoricalSites