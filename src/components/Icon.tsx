import React from 'react';
import { SvgIcon, SvgIconProps } from '@mui/material';

interface IconProps extends SvgIconProps {
  path: string;
}

const Icon: React.FC<IconProps> = ({ path, ...props }) => {
  return (
    <SvgIcon {...props}>
      <path d={path} />
    </SvgIcon>
  );
};

export default Icon;