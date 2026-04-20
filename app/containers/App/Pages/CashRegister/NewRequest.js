import React from 'react';
import BlankPage from '../BlankPage';
import RequestDtoFormikForm from '../../shared/forms/RequestDtoFormikForm';

function NewRequest() {
  return (
    <BlankPage title="New Request" entity="request" showNewButton={false} showDepartmentFilter={false} showSearchBox={false}>
      <RequestDtoFormikForm formKey="createOrderDto" />
    </BlankPage>
  );
}

export default NewRequest;