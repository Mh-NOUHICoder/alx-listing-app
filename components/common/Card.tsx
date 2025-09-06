import React from 'react';

export interface CardProps {
  title: string;
  description?: string;
  imageUrl?: string;
}

export const Card: React.FC<CardProps> = ({ title, description, imageUrl }) => {
  return (
    <div className='border rounded-lg p-4 shadow hover:shadow-lg transition'>
      {imageUrl && <img src={imageUrl} alt={title} className='w-full h-48 object-cover rounded-md mb-4' />}
      <h2 className='text-xl font-bold'>{title}</h2>
      {description && <p className='text-gray-600 mt-2'>{description}</p>}
    </div>
  );
};
