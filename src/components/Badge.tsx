import React from 'react';
import clsx from 'clsx';

type BadgeProps = {
  content: string | number;
  max?: number;
  color?: string;
  className?: string;
};

const Badge: React.FC<BadgeProps> = ({ content, max = 99, color = 'red', className }) => {
  const displayContent = typeof content === 'number' && content > max ? `${max}+` : content;

  return (
    <span className={clsx('relative flex items-center justify-center', className)}>
      <span className="flex h-5 w-5 items-center justify-center text-white bg-red-600 rounded-full">
        {displayContent}
      </span>
    </span>
  );
};

export default Badge;