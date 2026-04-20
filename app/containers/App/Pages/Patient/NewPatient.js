import React from 'react';
import BlankPage from '../BlankPage';
import RequestDtoFormikForm from '../../shared/forms/RequestDtoFormikForm';

function NewPatient() {
  return (
    <BlankPage title="New Patient" entity="patient" showNewButton={false} showDepartmentFilter={false} showSearchBox={false}>
      <RequestDtoFormikForm formKey="registerPatientRequestDto" />
    </BlankPage>
  );
}

export default NewPatient;