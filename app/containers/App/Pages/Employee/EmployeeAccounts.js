import React from 'react';
import BlankPage from '../BlankPage';
import AdvancedDataTable from '../../shared/components/AdvancedDataTable/AdvancedDataTable';
import { tableConfigs } from '../../shared/components/AdvancedDataTable/tableConfigs';

function EmployeeAccounts() {
  const config = tableConfigs.employeeAccounts;

  return (
    <BlankPage title="Employee Accounts" entity="employee" showDepartmentFilter={false} showSearchBox={false}>
      <AdvancedDataTable title={config.title} columns={config.columns} data={config.data} />
    </BlankPage>
  );
}

export default EmployeeAccounts;