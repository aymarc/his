import React from 'react';
import BlankPage from '../BlankPage';
import RequestDtoFormikForm from '../../shared/forms/RequestDtoFormikForm';

function NewPayrollRecord() {
  return (
    <BlankPage title="New Payroll Record" entity="payroll record" showNewButton={false} showDepartmentFilter={false} showSearchBox={false}>
      <RequestDtoFormikForm formKey="createPayPeriodDto" />
    </BlankPage>
  );
}

export default NewPayrollRecord;