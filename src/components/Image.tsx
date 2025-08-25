import React from 'react';
import { Skeleton } from '@mui/material';

type ImageProps = {
  src: string;
  alt: string;
  className?: string;
};

const Image: React.FC<ImageProps> = ({ src, alt, className = '' }) => {
  const [loaded, setLoaded] = React.useState(false);

  return (
    <div className={`relative ${className}`} aria-busy={!loaded} aria-live="polite">
      {!loaded && <Skeleton variant="rectangular" width="100%" height="100%" />}
      <img
        src={src}
        alt={alt}
        className={`transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </div>
  );
};

export default Image;