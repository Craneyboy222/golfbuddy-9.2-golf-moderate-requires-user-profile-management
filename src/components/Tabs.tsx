import React from 'react';
import { Tabs as MUITabs, Tab } from '@material-ui/core';

interface TabsProps {
  tabs: { label: string; id: string }[];
  currentTab: string;
  onChange: (id: string) => void;
}

const Tabs: React.FC<TabsProps> = ({ tabs, currentTab, onChange }) => {
  const handleChange = (event: React.ChangeEvent<{}>, newValue: string) => {
    onChange(newValue);
  };

  return (
    <MUITabs
      value={currentTab}
      onChange={handleChange}
      aria-label="tabs"
    >
      {tabs.map((tab, index) => (
        <Tab key={index} label={tab.label} value={tab.id} />
      ))}
    </MUITabs>
  );
};

export default Tabs;