import React from 'react';
import BlankPage from '../BlankPage';
import AdvancedDataTable from '../../shared/components/AdvancedDataTable/AdvancedDataTable';
import { tableConfigs } from '../../shared/components/AdvancedDataTable/tableConfigs';

function Transactions() {
  const config = tableConfigs.transactions;

  return (
    <BlankPage title="Transactions" entity="transaction" showDepartmentFilter={false} showSearchBox={false}>
      <AdvancedDataTable title={config.title} columns={config.columns} data={config.data} />
    </BlankPage>
  );
}

export default Transactions;