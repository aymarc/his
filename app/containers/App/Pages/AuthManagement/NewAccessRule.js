import React from 'react';
import BlankPage from '../BlankPage';
import RequestDtoFormikForm from '../../shared/forms/RequestDtoFormikForm';

function NewAccessRule() {
  return (
    <BlankPage title="New Access Rule" entity="access rule" showNewButton={false} showDepartmentFilter={false} showSearchBox={false}>
      <RequestDtoFormikForm formKey="createPermissionDto" />
    </BlankPage>
  );
}

export default NewAccessRule;