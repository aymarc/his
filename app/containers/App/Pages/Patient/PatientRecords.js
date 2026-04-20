import React from 'react';
import BlankPage from '../BlankPage';
import AdvancedDataTable from '../../shared/components/AdvancedDataTable/AdvancedDataTable';
import { tableConfigs } from '../../shared/components/AdvancedDataTable/tableConfigs';

function PatientRecords() {
  const config = tableConfigs.patientRecords;

  return (
    <BlankPage title="Patient Records" entity="patient" showDepartmentFilter={false} showSearchBox={false}>
      <AdvancedDataTable title={config.title} columns={config.columns} data={config.data} />
    </BlankPage>
  );
}

export default PatientRecords;