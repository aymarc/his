import React from 'react';
import BlankPage from '../BlankPage';
import RequestDtoFormikForm from '../../shared/forms/RequestDtoFormikForm';

function NewForm() {
  return (
    <BlankPage title="New Form" entity="form" showNewButton={false} showDepartmentFilter={false} showSearchBox={false}>
      <RequestDtoFormikForm formKey="createConsentTypeDto" />
    </BlankPage>
  );
}

export default NewForm;