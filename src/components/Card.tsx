import React from 'react';

type CardProps = {
  title: string;
  content: string;
};

const Card: React.FC<CardProps> = ({ title, content }) => {
  return (
    <div className="border rounded shadow p-4">
      <h2 className="font-bold text-lg">{title}</h2>
      <p>{content}</p>
    </div>
  );
};

export default Card;