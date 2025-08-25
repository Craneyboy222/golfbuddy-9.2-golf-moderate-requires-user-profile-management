import React, { useState } from 'react';
import { Skeleton } from '@mui/material';

type VideoProps = {
  src: string;
  title: string;
  className?: string;
};

const Video: React.FC<VideoProps> = ({ src, title, className = '' }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative ${className}`} aria-busy={!loaded} aria-live="polite">
      {!loaded && <Skeleton variant="rectangular" width="100%" height="100%" />}
      <video
        className={`w-full h-auto ${loaded ? 'visible' : 'invisible'}`}
        controls
        onCanPlay={() => setLoaded(true)}
      >
        <source src={src} type="video/mp4" />
        {title}
      </video>
    </div>
  );
};

export default Video;