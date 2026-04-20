import React from 'react';
import BlankPage from '../BlankPage';
import RequestDtoFormikForm from '../../shared/forms/RequestDtoFormikForm';

function NewEmployee() {
  return (
    <BlankPage title="New Employee" entity="employee" showNewButton={false} showDepartmentFilter={false} showSearchBox={false}>
      <RequestDtoFormikForm formKey="createEmployeeAccountRequestDto" />
    </BlankPage>
  );
}

export default NewEmployee;