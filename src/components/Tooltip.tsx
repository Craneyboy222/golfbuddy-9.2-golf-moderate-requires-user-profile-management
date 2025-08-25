import React from 'react';
import { Tooltip as MUITooltip } from '@material-ui/core';

interface TooltipProps {
  title: string;
  children: React.ReactElement;
}

const Tooltip: React.FC<TooltipProps> = ({ title, children }) => {
  return (
    <MUITooltip title={title} arrow aria-label={title}>
      {children}
    </MUITooltip>
  );
};

export default Tooltip;