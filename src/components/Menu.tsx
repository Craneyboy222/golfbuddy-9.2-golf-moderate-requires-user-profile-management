import React, { useState } from 'react';
import { Menu as MUIMenu, MenuItem, Button } from '@material-ui/core';

interface MenuProps {
  label: string;
  items: { label: string; onClick: () => void }[];
}

const Menu: React.FC<MenuProps> = ({ label, items }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Button aria-controls="simple-menu" aria-haspopup="true" onClick={handleClick}>
        {label}
      </Button>
      <MUIMenu
        id="simple-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        {items.map((item, index) => (
          <MenuItem key={index} onClick={() => { item.onClick(); handleClose(); }}>
            {item.label}
          </MenuItem>
        ))}
      </MUIMenu>
    </>
  );
};

export default Menu;