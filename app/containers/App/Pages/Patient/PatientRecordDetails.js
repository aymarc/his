import React from 'react';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';
import BlankPage from '../BlankPage';
import { buildPatientVisitSummaryPath, patientRecordRows } from '../../shared/components/AdvancedDataTable/tableConfigs';

function formatProfileLabel(profile) {
  if (profile === 'IN_PATIENT') {
    return 'In-Patient';
  }

  if (profile === 'OUT_PATIENT') {
    return 'Out-Patient';
  }

  return profile;
}

function getStatusColor(status) {
  if (status === 'Active') {
    return 'success';
  }

  if (status === 'Flagged') {
    return 'warning';
  }

  return 'error';
}

function getVisitStatus(visit) {
  return visit.visitActive ? 'Active' : 'Ended';
}

function getVisitStatusColor(visit) {
  return visit.visitActive ? 'success' : 'default';
}

function PatientRecordDetails() {
  const navigate = useNavigate();
  const { patientId } = useParams();
  const patient = patientRecordRows.find((item) => item.patientId === patientId);

  if (!patient) {
    return (
      <BlankPage
        title="Patient Details"
        entity="patient"
        showBackBreadcrumb
        backLabel="Patient Records"
        onBackClick={() => navigate('/app/patient-records')}
        showNewButton={false}
        showDepartmentFilter={false}
        showSearchBox={false}
      >
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>Patient not found</Typography>
          <Typography variant="body2" color="text.secondary">The selected patient record could not be found.</Typography>
        </Paper>
      </BlankPage>
    );
  }

  const detailItems = [
    { label: 'Patient ID', value: patient.patientId },
    { label: 'Full Name', value: patient.fullName },
    { label: 'Gender', value: patient.gender },
    { label: 'Age', value: `${patient.age} yrs` },
    { label: 'Phone', value: patient.phone },
    { label: 'Email', value: patient.email },
    { label: 'Primary Department', value: patient.primaryDepartment },
    { label: 'Blood Group', value: patient.bloodGroup },
    { label: 'Patient Profile', value: formatProfileLabel(patient.patientProfile) },
    { label: 'Address', value: patient.address },
  ];

  return (
    <BlankPage
      title="Patient Details"
      description={patient.fullName}
      entity="patient"
      showBackBreadcrumb
      backLabel="Patient Records"
      onBackClick={() => navigate('/app/patient-records')}
      showNewButton={false}
      showDepartmentFilter={false}
      showSearchBox={false}
    >
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2, mb: 3 }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>{patient.fullName}</Typography>
            <Typography variant="body2" color="text.secondary">Complete patient record and visit history</Typography>
          </Box>
          <Chip label={patient.recordStatus} color={getStatusColor(patient.recordStatus)} size="small" />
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

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>Visit History</Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>No</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Date & Time</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Visit Profile</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Condition</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Visit Status</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {patient.visits.map((visit) => (
                <TableRow key={visit.number} hover>
                  <TableCell>{visit.number}</TableCell>
                  <TableCell>{visit.dateTime}</TableCell>
                  <TableCell>{visit.visitProfile}</TableCell>
                  <TableCell>{visit.condition}</TableCell>
                  <TableCell>
                    <Chip
                      label={getVisitStatus(visit)}
                      size="small"
                      color={getVisitStatusColor(visit)}
                      sx={visit.visitActive ? undefined : { backgroundColor: '#E5E7EB', color: '#374151' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      component={RouterLink}
                      to={buildPatientVisitSummaryPath(patient, visit)}
                      variant="outlined"
                      size="small"
                      sx={{ minWidth: 80, whiteSpace: 'nowrap' }}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </BlankPage>
  );
}

export default PatientRecordDetails;