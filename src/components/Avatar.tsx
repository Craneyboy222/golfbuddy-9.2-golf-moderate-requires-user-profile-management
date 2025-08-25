import React from 'react';
import clsx from 'clsx';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'medium', className }) => {
  const sizeClass = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  }[size];

  return (
    <img
      src={src}
      alt={alt}
      className={clsx('rounded-full object-cover', sizeClass, className)}
      aria-label={alt}
    />
  );
};

export default Avatar;