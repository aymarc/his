import React from 'react';
import BlankPage from '../BlankPage';
import AdvancedDataTable from '../../shared/components/AdvancedDataTable/AdvancedDataTable';
import { tableConfigs } from '../../shared/components/AdvancedDataTable/tableConfigs';

function AccessControl() {
  const config = tableConfigs.accessControl;

  return (
    <BlankPage title="Access Control" entity="access rule" showDepartmentFilter={false} showSearchBox={false}>
      <AdvancedDataTable title={config.title} columns={config.columns} data={config.data} />
    </BlankPage>
  );
}

export default AccessControl;