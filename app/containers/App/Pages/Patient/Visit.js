import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import BlankPage from '../BlankPage';
import AdvancedDataTable from '../../shared/components/AdvancedDataTable/AdvancedDataTable';
import { visitTabConfigs } from '../../shared/components/AdvancedDataTable/tableConfigs';

const visitTabs = [
  { label: 'New', value: 'new' },
  { label: 'On Going', value: 'ongoing' },
  { label: 'Ended', value: 'ended' },
];

function Visit() {
  const [activeTab, setActiveTab] = useState('new');
  const config = visitTabConfigs[activeTab];

  return (
    <BlankPage title="Visit" entity="visit" showDepartmentFilter={false} showSearchBox={false}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
        <Tabs value={activeTab} onChange={(_event, value) => setActiveTab(value)}>
          {visitTabs.map((tab) => (
            <Tab key={tab.value} label={tab.label} value={tab.value} />
          ))}
        </Tabs>
      </Box>
      <AdvancedDataTable title={config.title} columns={config.columns} data={config.data} options={config.options} />
    </BlankPage>
  );
}

export default Visit;