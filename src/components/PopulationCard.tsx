// PopulationCard.tsx
import React, { useState, useEffect } from 'react';
import { Population } from '../types';
import { useNavigate } from 'react-router-dom';
import { MEDIA_BASE_URL } from '../services/api';

interface PopulationCardProps {
  population: Population;
}

const PopulationCard: React.FC<PopulationCardProps> = ({ population }) => {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  const [imageSrc, setImageSrc] = useState<string>('');

  useEffect(() => {
    // Формируем правильный URL для изображения
    if (population.image) {
      // Если изображение уже полный URL
      if (population.image.startsWith('http')) {
        setImageSrc(population.image);
      } 
      // Если путь относительный
      else if (population.image.startsWith('/media/')) {
        setImageSrc(`${MEDIA_BASE_URL}${population.image.substring(6)}`);
      }
      // Если путь без слеша
      else if (population.image.startsWith('media/')) {
        setImageSrc(`${MEDIA_BASE_URL}/${population.image}`);
      }
      // Иначе используем как есть
      else {
        setImageSrc(population.image);
      }
    } else {
      setImageSrc('/default-image.jpg');
    }
  }, [population.image]);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    console.error('Image failed to load:', {
      attemptedSrc: e.currentTarget.src,
      originalSrc: population.image,
      population: population.title,
    });
    setImageError(true);
    setImageSrc('/default-image.jpg');
  };

  const handleDetailsClick = () => {
    navigate(`/populations/${population.id}`);
  };

  return (
    <div 
      className="population-card-custom"
      onClick={handleDetailsClick}
      style={{ cursor: 'pointer' }}
    >
      <div id="rect"></div>
      <img 
        className="population-card-img"
        src={imageError ? '/default-image.jpg' : imageSrc}
        alt={population.title}
        onError={handleImageError}
        loading="lazy"
      />
      <div className="population-flag">услуга</div>
      <div className="population-card-title">{population.title}</div>
      <div className="population-card-info">{population.main_information}</div>
    </div>
  );
};

export default PopulationCard;