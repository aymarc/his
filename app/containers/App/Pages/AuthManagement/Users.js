import React from 'react';
import BlankPage from '../BlankPage';
import AdvancedDataTable from '../../shared/components/AdvancedDataTable/AdvancedDataTable';
import { tableConfigs } from '../../shared/components/AdvancedDataTable/tableConfigs';

function Users() {
  const config = tableConfigs.users;

  return (
    <BlankPage title="Users" entity="user" showDepartmentFilter={false} showSearchBox={false}>
      <AdvancedDataTable title={config.title} columns={config.columns} data={config.data} />
    </BlankPage>
  );
}

export default Users;