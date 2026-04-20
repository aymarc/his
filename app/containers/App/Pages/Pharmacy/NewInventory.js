import React from 'react';
import BlankPage from '../BlankPage';
import RequestDtoFormikForm from '../../shared/forms/RequestDtoFormikForm';

function NewInventory() {
  return (
    <BlankPage title="New Inventory" entity="inventory" showNewButton={false} showDepartmentFilter={false} showSearchBox={false}>
      <RequestDtoFormikForm formKey="createInventoryDto" />
    </BlankPage>
  );
}

export default NewInventory;