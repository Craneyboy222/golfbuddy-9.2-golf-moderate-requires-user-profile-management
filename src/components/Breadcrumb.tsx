import React from 'react';
import { Breadcrumbs, Link, Typography } from '@material-ui/core';

interface BreadcrumbProps {
  links: { label: string; href?: string }[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ links }) => {
  return (
    <Breadcrumbs aria-label="breadcrumb">
      {links.map((link, index) => (
        link.href ? (
          <Link key={index} color="inherit" href={link.href}>
            {link.label}
          </Link>
        ) : (
          <Typography key={index} color="textPrimary">
            {link.label}
          </Typography>
        )
      ))}
    </Breadcrumbs>
  );
};

export default Breadcrumb;