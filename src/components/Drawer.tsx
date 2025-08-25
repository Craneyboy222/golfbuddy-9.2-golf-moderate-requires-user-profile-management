import React from 'react';
import { Drawer as MuiDrawer, List, ListItem, ListItemIcon, ListItemText } from '@material-ui/core';
import { Home, Event, Forum, Person } from '@material-ui/icons';
import { useHistory } from 'react-router-dom';

const Drawer: React.FC<{ open: boolean; toggleDrawer: () => void }> = ({ open, toggleDrawer }) => {
  const history = useHistory();

  const handleNavigation = (path: string) => {
    history.push(path);
    toggleDrawer();
  };

  return (
    <MuiDrawer anchor="left" open={open} onClose={toggleDrawer}>
      <List>
        <ListItem button onClick={() => handleNavigation('/')}> 
          <ListItemIcon><Home /></ListItemIcon>
          <ListItemText primary="Home" />
        </ListItem>
        <ListItem button onClick={() => handleNavigation('/events')}> 
          <ListItemIcon><Event /></ListItemIcon>
          <ListItemText primary="Events" />
        </ListItem>
        <ListItem button onClick={() => handleNavigation('/forums')}> 
          <ListItemIcon><Forum /></ListItemIcon>
          <ListItemText primary="Forums" />
        </ListItem>
        <ListItem button onClick={() => handleNavigation('/profile')}> 
          <ListItemIcon><Person /></ListItemIcon>
          <ListItemText primary="Profile" />
        </ListItem>
      </List>
    </MuiDrawer>
  );
};

export default Drawer;
