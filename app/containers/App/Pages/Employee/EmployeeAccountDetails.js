import React from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { useNavigate, useParams } from 'react-router-dom';
import BlankPage from '../BlankPage';
import { employeeAccountRows } from '../../shared/components/AdvancedDataTable/tableConfigs';

function getStatusColor(status) {
  if (status === 'Active') {
    return 'success';
  }

  if (status === 'Pending') {
    return 'warning';
  }

  return 'error';
}

function EmployeeAccountDetails() {
  const navigate = useNavigate();
  const { employeeId } = useParams();
  const employee = employeeAccountRows.find((item) => item.employeeNo === employeeId);

  if (!employee) {
    return (
      <BlankPage
        title="Employee Details"
        entity="employee"
        showBackBreadcrumb
        backLabel="Employee Accounts"
        onBackClick={() => navigate('/app/employee-accounts')}
        showNewButton={false}
        showDepartmentFilter={false}
        showSearchBox={false}
      >
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>Employee not found</Typography>
          <Typography variant="body2" color="text.secondary">The selected employee record could not be found.</Typography>
        </Paper>
      </BlankPage>
    );
  }

  const detailItems = [
    { label: 'Employee No.', value: employee.employeeNo },
    { label: 'Full Name', value: employee.name },
    { label: 'Role', value: employee.role },
    { label: 'Department', value: employee.department },
    { label: 'Email', value: employee.email },
    { label: 'Phone', value: employee.phone },
    { label: 'Gender', value: employee.gender },
    { label: 'Employment Type', value: employee.employeeType },
    { label: 'License No.', value: employee.licenseNo },
    { label: 'Joined On', value: employee.joinedOn },
    { label: 'Address', value: employee.address },
  ];

  return (
    <BlankPage
      title="Employee Details"
      description={employee.name}
      entity="employee"
      showBackBreadcrumb
      backLabel="Employee Accounts"
      onBackClick={() => navigate('/app/employee-accounts')}
      showNewButton={false}
      showDepartmentFilter={false}
      showSearchBox={false}
    >
      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2, mb: 3 }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>{employee.name}</Typography>
            <Typography variant="body2" color="text.secondary">Complete employee account details</Typography>
          </Box>
          <Chip label={employee.status} color={getStatusColor(employee.status)} size="small" />
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 2 }}>
          {detailItems.map((item) => (
            <Box key={item.label} sx={{ p: 1.5, border: '1px solid', borderColor: 'divider', borderRadius: 2, backgroundColor: '#FAFAFA' }}>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.75 }}>{item.label}</Typography>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>{item.value}</Typography>
            </Box>
          ))}
        </Box>
      </Paper>
    </BlankPage>
  );
}

export default EmployeeAccountDetails;