import React from 'react';
import BlankPage from '../BlankPage';
import AdvancedDataTable from "../../shared/components/AdvancedDataTable/AdvancedDataTable";
import { tableConfigs } from "../../shared/components/AdvancedDataTable/tableConfigs";

function MedicationRequests() {
  const config = tableConfigs.issuedRequests;

  return (
    <BlankPage title="Issued Requests" entity="request" showDepartmentFilter={false} showSearchBox={false}>
      <AdvancedDataTable title={config.title} columns={config.columns} data={config.data} options={config.options} />
    </BlankPage>
  );
}

export default MedicationRequests;