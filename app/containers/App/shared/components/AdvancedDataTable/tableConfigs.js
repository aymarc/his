import React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';

function buildPatientRecordPath(patientId) {
  return `/app/patient-records/${encodeURIComponent(patientId)}`;
}

function buildEmployeeAccountPath(employeeId) {
  return `/app/employee-accounts/${encodeURIComponent(employeeId)}`;
}

function buildTransactionInvoicePath(transactionId) {
  return `/app/transactions/${encodeURIComponent(transactionId)}/invoice`;
}

function buildPatientVisitSummaryPath(patient, visit) {
  return `/app/current-visit?patient=${encodeURIComponent(patient.fullName)}&visitNumber=${encodeURIComponent(visit.number)}&patientAge=${encodeURIComponent(String(patient.age))}&patientGender=${encodeURIComponent(patient.gender)}&mode=view&patientVisitProfile=${encodeURIComponent(visit.visitProfile)}&encounterType=${encodeURIComponent(visit.encounterType)}&visitActive=${encodeURIComponent(String(visit.visitActive))}`;
}

function renderCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function renderStatusChip(value) {
  const normalized = String(value).toLowerCase();

  if (normalized === 'active' || normalized === 'completed' || normalized === 'issued' || normalized === 'approved' || normalized === 'posted') {
    return <Chip label={value} color="success" size="small" />;
  }

  if (normalized === 'pending' || normalized === 'awaiting approval' || normalized === 'scheduled') {
    return <Chip label={value} color="warning" size="small" />;
  }

  if (normalized === 'suspended' || normalized === 'cancelled' || normalized === 'rejected' || normalized === 'flagged') {
    return <Chip label={value} color="error" size="small" />;
  }

  return <Chip label={value} size="small" />;
}

function renderProgress(value) {
  return <LinearProgress variant="determinate" color="success" value={value} />;
}

function renderQueueId(value) {
  return <Chip label={value} size="small" color="info" variant="outlined" />;
}

function renderPatientInfo(value) {
  return (
    <Box>
      <Typography variant="body2" sx={{ fontWeight: 700 }}>{value.name}</Typography>
      <Typography variant="caption" color="text.secondary">
        {value.age} yrs, {value.sex}
      </Typography>
    </Box>
  );
}

function renderTemperature(value) {
  const isCritical = Number(value) >= 38;

  return (
    <Typography variant="body2" sx={{ color: isCritical ? 'error.main' : 'text.primary', fontWeight: isCritical ? 700 : 600 }}>
      {value}
    </Typography>
  );
}

function renderVisitStatus(value) {
  if (String(value).toLowerCase() === 'critical') {
    return <Chip label="Critical" color="error" size="small" />;
  }

  return <Chip label="Not Critical" size="small" sx={{ backgroundColor: 'grey.100' }} />;
}

function buildCurrentVisitPath(tableMeta, mode, visitActive) {
  const visitNumber = tableMeta?.rowData?.[0] || 'N/A';
  const patient = tableMeta?.rowData?.[1];
  const patientName = typeof patient === 'object' && patient !== null ? patient.name : 'Unknown Patient';
  const patientVisitProfile = typeof patient === 'object' && patient !== null ? patient.visitProfile || 'OUT_PATIENT' : 'OUT_PATIENT';
  const encounterType = typeof patient === 'object' && patient !== null ? patient.encounterType || 'consultation' : 'consultation';
  const patientAge = typeof patient === 'object' && patient !== null && patient.age !== undefined ? String(patient.age) : 'N/A';
  const patientGender = typeof patient === 'object' && patient !== null ? patient.sex || 'Unknown' : 'Unknown';
  return `/app/current-visit?patient=${encodeURIComponent(patientName)}&visitNumber=${encodeURIComponent(visitNumber)}&patientAge=${encodeURIComponent(patientAge)}&patientGender=${encodeURIComponent(patientGender)}&mode=${encodeURIComponent(mode)}&patientVisitProfile=${encodeURIComponent(patientVisitProfile)}&encounterType=${encodeURIComponent(encounterType)}&visitActive=${encodeURIComponent(String(visitActive))}`;
}

function renderVisitActions(visitActive) {
  return (_value, tableMeta) => (
    <Stack direction="row" spacing={1} sx={{ flexWrap: 'nowrap' }}>
      <Button
        variant="contained"
        color="success"
        size="small"
        component={Link}
        to={buildCurrentVisitPath(tableMeta, 'start', visitActive)}
        sx={{ minWidth: 104, whiteSpace: 'nowrap' }}
      >
        Start Visit
      </Button>
      <Button variant="outlined" color="error" size="small" sx={{ minWidth: 80, whiteSpace: 'nowrap' }}>
        Cancel
      </Button>
    </Stack>
  );
}

function renderViewAction(visitActive) {
  return (_value, tableMeta) => (
    <Stack direction="row" spacing={1} sx={{ flexWrap: 'nowrap' }}>
      <Button
        variant="outlined"
        color="primary"
        size="small"
        component={Link}
        to={buildCurrentVisitPath(tableMeta, 'view', visitActive)}
        sx={{ minWidth: 80, whiteSpace: 'nowrap' }}
      >
        View
      </Button>
    </Stack>
  );
}

function renderPatientRecordViewAction(_value, tableMeta) {
  const patientId = tableMeta?.rowData?.[0] || 'N/A';

  return (
    <Button
      variant="outlined"
      color="primary"
      size="small"
      component={Link}
      to={buildPatientRecordPath(patientId)}
      sx={{ minWidth: 80, whiteSpace: 'nowrap' }}
    >
      VIEW
    </Button>
  );
}

function renderEmployeeAccountViewAction(_value, tableMeta) {
  const employeeId = tableMeta?.rowData?.[0] || 'N/A';

  return (
    <Button
      variant="outlined"
      color="primary"
      size="small"
      component={Link}
      to={buildEmployeeAccountPath(employeeId)}
      sx={{ minWidth: 80, whiteSpace: 'nowrap' }}
    >
      VIEW
    </Button>
  );
}

function renderTransactionInvoiceAction() {
  return (_value, tableMeta) => {
    const transactionId = tableMeta?.rowData?.[0] || 'N/A';

    return (
      <Button
        variant="outlined"
        color="primary"
        size="small"
        component={Link}
        to={buildTransactionInvoicePath(transactionId)}
        sx={{ minWidth: 80, whiteSpace: 'nowrap' }}
      >
        VIEW
      </Button>
    );
  };
}

function buildVisitColumns(actionRenderer) {
  return [
    { name: 'Queue#', options: { filter: false, customBodyRender: renderQueueId } },
    { name: 'Patient Name', options: { filter: true, customBodyRender: renderPatientInfo } },
    { name: 'Temp (°C)', options: { filter: false, customBodyRender: renderTemperature } },
    { name: 'BP', options: { filter: false } },
    { name: 'O₂Sat(%)', options: { filter: false } },
    { name: 'Weight (Kg)', options: { filter: false } },
    { name: 'Height (cm)', options: { filter: false } },
    { name: 'Health status', options: { filter: true, customBodyRender: renderVisitStatus } },
    {
      name: 'Action',
      options: {
        filter: false,
        sort: false,
        searchable: false,
        download: false,
        print: false,
        setCellProps: () => ({ style: { minWidth: 210, whiteSpace: 'nowrap' } }),
        customBodyRender: actionRenderer,
      },
    },
  ];
}

const visitOptions = {
  rowsPerPage: 5,
  rowsPerPageOptions: [5, 10, 15],
};

const visitTabConfigs = {
  ended: {
    title: 'Ended Visits (5 patients)',
    columns: buildVisitColumns(renderViewAction(false)),
    data: [
      ['Q-301', { name: 'Olivia Brown', age: 31, sex: 'Female', visitProfile: 'OUT_PATIENT', encounterType: 'consultation' }, '36.7', '118/78', 99, 57, 160, 'Not Critical', ''],
      ['Q-302', { name: 'Ethan Kim', age: 52, sex: 'Male', visitProfile: 'IN_PATIENT', encounterType: 'ward-review' }, '37.0', '126/80', 97, 74, 172, 'Not Critical', ''],
      ['Q-303', { name: 'Grace Njeri', age: 40, sex: 'Female', visitProfile: 'OUT_PATIENT', encounterType: 'consultation' }, '36.9', '120/76', 98, 68, 164, 'Not Critical', ''],
      ['Q-304', { name: 'David Mwangi', age: 47, sex: 'Male', visitProfile: 'IN_PATIENT', encounterType: 'ward-review' }, '37.1', '128/84', 96, 83, 176, 'Not Critical', ''],
      ['Q-305', { name: 'Hannah Lee', age: 26, sex: 'Female', visitProfile: 'OUT_PATIENT', encounterType: 'consultation' }, '36.5', '116/74', 99, 54, 158, 'Not Critical', ''],
    ],
    options: visitOptions,
  },
  new: {
    title: 'New Visits (5 patients)',
    columns: buildVisitColumns(renderVisitActions(true)),
    data: [
      ['Q-101', { name: 'Sarah Johnson', age: 34, sex: 'Female', visitProfile: 'OUT_PATIENT', encounterType: 'consultation' }, '38.5', '130/85', 98, 65, 165, 'Critical', ''],
      ['Q-102', { name: 'Michael Chen', age: 45, sex: 'Male', visitProfile: 'IN_PATIENT', encounterType: 'ward-review' }, '36.8', '140/90', 95, 80, 175, 'Critical', ''],
      ['Q-103', { name: 'Aisha Patel', age: 22, sex: 'Female', visitProfile: 'OUT_PATIENT', encounterType: 'consultation' }, '38.1', '122/80', 93, 60, 160, 'Critical', ''],
      ['Q-104', { name: 'Emily Rodriguez', age: 62, sex: 'Male', visitProfile: 'OUT_PATIENT', encounterType: 'consultation' }, '37.2', '125/82', 99, 58, 162, 'Not Critical', ''],
      ['Q-105', { name: 'James Wilson', age: 28, sex: 'Male', visitProfile: 'OUT_PATIENT', encounterType: 'consultation' }, '36.6', '118/82', 97, 88, 178, 'Not Critical', ''],
    ],
    options: visitOptions,
  },
  ongoing: {
    title: 'On Going Visits (5 patients)',
    columns: buildVisitColumns(renderViewAction(true)),
    data: [
      ['Q-201', { name: 'Noah Garcia', age: 39, sex: 'Male', visitProfile: 'OUT_PATIENT', encounterType: 'consultation' }, '37.8', '132/86', 96, 82, 177, 'Not Critical', ''],
      ['Q-202', { name: 'Mia Davis', age: 29, sex: 'Female', visitProfile: 'IN_PATIENT', encounterType: 'ward-review' }, '38.2', '124/79', 94, 59, 163, 'Critical', ''],
      ['Q-203', { name: 'Lucas Martinez', age: 56, sex: 'Male', visitProfile: 'IN_PATIENT', encounterType: 'ward-review' }, '37.1', '138/88', 95, 86, 174, 'Not Critical', ''],
      ['Q-204', { name: 'Sophia Nguyen', age: 18, sex: 'Female', visitProfile: 'OUT_PATIENT', encounterType: 'consultation' }, '36.9', '114/72', 99, 52, 159, 'Not Critical', ''],
      ['Q-205', { name: 'Benjamin Clark', age: 63, sex: 'Male', visitProfile: 'IN_PATIENT', encounterType: 'ward-review' }, '38.4', '142/90', 92, 79, 170, 'Critical', ''],
    ],
    options: visitOptions,
  },
};

const visitConfig = visitTabConfigs.new;

const patientRecordRows = [
  {
    patientId: 'PAT-2201',
    fullName: 'Diana Nyambura',
    gender: 'Female',
    age: 34,
    phone: '+254 700 110220',
    primaryDepartment: 'Neurology',
    recordStatus: 'Active',
    bloodGroup: 'O+',
    email: 'diana.nyambura@his.local',
    address: 'Westlands, Nairobi',
    patientProfile: 'OUT_PATIENT',
    visits: [
      { number: 'VIS-4101', dateTime: '19 Apr 2026, 09:20', visitProfile: 'Out-Patient', condition: 'Migraine Review', visitActive: true, encounterType: 'consultation' },
      { number: 'VIS-3978', dateTime: '12 Apr 2026, 14:10', visitProfile: 'Out-Patient', condition: 'Post-treatment Follow Up', visitActive: false, encounterType: 'follow_up' },
      { number: 'VIS-3842', dateTime: '28 Mar 2026, 10:00', visitProfile: 'Out-Patient', condition: 'Initial Assessment', visitActive: false, encounterType: 'consultation' },
    ],
  },
  {
    patientId: 'PAT-2202',
    fullName: 'Samuel Kiptoo',
    gender: 'Male',
    age: 41,
    phone: '+254 700 110221',
    primaryDepartment: 'Orthopedics',
    recordStatus: 'Active',
    bloodGroup: 'A+',
    email: 'samuel.kiptoo@his.local',
    address: 'Eldoret CBD',
    patientProfile: 'IN_PATIENT',
    visits: [
      { number: 'VIS-4102', dateTime: '18 Apr 2026, 11:45', visitProfile: 'In-Patient', condition: 'Fracture Review', visitActive: true, encounterType: 'ward-review' },
      { number: 'VIS-4025', dateTime: '09 Apr 2026, 08:30', visitProfile: 'In-Patient', condition: 'Post-op Monitoring', visitActive: false, encounterType: 'ward-review' },
    ],
  },
  {
    patientId: 'PAT-2203',
    fullName: 'Esther Moraa',
    gender: 'Female',
    age: 29,
    phone: '+254 700 110222',
    primaryDepartment: 'Maternity',
    recordStatus: 'Flagged',
    bloodGroup: 'B+',
    email: 'esther.moraa@his.local',
    address: 'Kisii Town',
    patientProfile: 'OUT_PATIENT',
    visits: [
      { number: 'VIS-4091', dateTime: '17 Apr 2026, 16:00', visitProfile: 'Out-Patient', condition: 'Antenatal Review', visitActive: false, encounterType: 'consultation' },
      { number: 'VIS-3961', dateTime: '06 Apr 2026, 13:15', visitProfile: 'Out-Patient', condition: 'Routine Check', visitActive: false, encounterType: 'follow_up' },
    ],
  },
  {
    patientId: 'PAT-2204',
    fullName: 'Kennedy Kariuki',
    gender: 'Male',
    age: 52,
    phone: '+254 700 110223',
    primaryDepartment: 'Cardiology',
    recordStatus: 'Active',
    bloodGroup: 'AB+',
    email: 'kennedy.kariuki@his.local',
    address: 'Thika Road, Nairobi',
    patientProfile: 'IN_PATIENT',
    visits: [
      { number: 'VIS-4104', dateTime: '19 Apr 2026, 07:55', visitProfile: 'In-Patient', condition: 'Cardiac Monitoring', visitActive: true, encounterType: 'ward-review' },
      { number: 'VIS-4010', dateTime: '08 Apr 2026, 15:40', visitProfile: 'In-Patient', condition: 'Medication Titration', visitActive: false, encounterType: 'follow_up' },
    ],
  },
  {
    patientId: 'PAT-2205',
    fullName: 'Ruth Achieng',
    gender: 'Female',
    age: 37,
    phone: '+254 700 110224',
    primaryDepartment: 'Oncology',
    recordStatus: 'Suspended',
    bloodGroup: 'O-',
    email: 'ruth.achieng@his.local',
    address: 'Kisumu Central',
    patientProfile: 'OUT_PATIENT',
    visits: [
      { number: 'VIS-4086', dateTime: '16 Apr 2026, 12:25', visitProfile: 'Out-Patient', condition: 'Chemo Review', visitActive: false, encounterType: 'consultation' },
      { number: 'VIS-3927', dateTime: '02 Apr 2026, 10:35', visitProfile: 'Out-Patient', condition: 'Symptom Management', visitActive: false, encounterType: 'follow_up' },
    ],
  },
];

const patientRecordsConfig = {
  title: 'Patient Records',
  columns: [
    { name: 'Patient ID', options: { filter: false } },
    { name: 'Full Name', options: { filter: true } },
    { name: 'Gender', options: { filter: true } },
    { name: 'Phone', options: { filter: false } },
    { name: 'Primary Department', options: { filter: true } },
    { name: 'Record Status', options: { filter: true, customBodyRender: renderStatusChip } },
    {
      name: 'Action',
      options: {
        filter: false,
        sort: false,
        searchable: false,
        download: false,
        print: false,
        setCellProps: () => ({ style: { minWidth: 110, whiteSpace: 'nowrap' } }),
        customBodyRender: renderPatientRecordViewAction,
      },
    },
  ],
  data: patientRecordRows.map((item) => [item.patientId, item.fullName, item.gender, item.phone, item.primaryDepartment, item.recordStatus, '']),
};

const issuedRequestRows = [
  {
    orderId: 'ORD-501',
    visitId: 'VIS-2401',
    patientName: 'Alice Wanjiku',
    requestedBy: 'Dr. Mercy Naliaka',
    medication: 'Paracetamol 500mg',
    quantity: '2 boxes',
    status: 'Issued',
    requestedOn: '19 Apr 2026, 08:40',
    note: 'Urgent analgesic request raised from outpatient consultation.',
  },
  {
    orderId: 'ORD-502',
    visitId: 'VIS-2402',
    patientName: 'Daniel Ouma',
    requestedBy: 'Dr. Kevin Muli',
    medication: 'Amoxicillin 250mg',
    quantity: '1 bottle',
    status: 'Pending',
    requestedOn: '19 Apr 2026, 09:10',
    note: 'Awaiting pharmacist verification before issue.',
  },
  {
    orderId: 'ORD-503',
    visitId: 'VIS-2403',
    patientName: 'Faith Jepchirchir',
    requestedBy: 'Dr. Mercy Naliaka',
    medication: 'Insulin Vials',
    quantity: '3 vials',
    status: 'Issued',
    requestedOn: '19 Apr 2026, 09:35',
    note: 'Cold-chain handling confirmed at dispensing point.',
  },
  {
    orderId: 'ORD-504',
    visitId: 'VIS-2404',
    patientName: 'Joan Njeri',
    requestedBy: 'Dr. Kevin Muli',
    medication: 'Latex Gloves',
    quantity: '4 boxes',
    status: 'Awaiting Approval',
    requestedOn: '19 Apr 2026, 10:05',
    note: 'Supply request flagged for supervisor approval due to stock threshold.',
  },
  {
    orderId: 'ORD-505',
    visitId: 'VIS-2405',
    patientName: 'Mark Mwangi',
    requestedBy: 'Dr. Mercy Naliaka',
    medication: 'IV Cannula 18G',
    quantity: '12 pieces',
    status: 'Issued',
    requestedOn: '19 Apr 2026, 10:40',
    note: 'Issued for ward procedure tray restock.',
  },
];

const issuedRequestsColumns = [
  { name: 'Order ID', options: { filter: false } },
  { name: 'Visit ID', options: { filter: false } },
  { name: 'Patient Name', options: { filter: true } },
  { name: 'Requested By', options: { filter: true } },
];

function renderIssuedRequestExpandableRow(_rowData, rowMeta) {
  const item = issuedRequestRows[rowMeta.dataIndex];

  return (
    <TableRow>
      <TableCell colSpan={issuedRequestsColumns.length + 1} sx={{ backgroundColor: '#FAFAFA', py: 2.5 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 2 }}>
          <Box>
            <Typography variant="caption" color="text.secondary">Medication</Typography>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>{item.medication}</Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">Quantity</Typography>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>{item.quantity}</Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">Requested On</Typography>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>{item.requestedOn}</Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">Status</Typography>
            <Box sx={{ mt: 0.5 }}>{renderStatusChip(item.status)}</Box>
          </Box>
        </Box>
        <Box sx={{ mt: 2 }}>
          <Typography variant="caption" color="text.secondary">Notes</Typography>
          <Typography variant="body2">{item.note}</Typography>
        </Box>
      </TableCell>
    </TableRow>
  );
}

const issuedRequestsConfig = {
  title: 'Issued Requests',
  columns: issuedRequestsColumns,
  data: issuedRequestRows.map((item) => [item.orderId, item.visitId, item.patientName, item.requestedBy]),
  options: {
    expandableRows: true,
    expandableRowsHeader: false,
    expandableRowsOnClick: true,
    rowsExpanded: [0],
    renderExpandableRow: renderIssuedRequestExpandableRow,
  },
};

const transactionRows = [
  {
    txnId: 'TXN-9001',
    description: 'Consultation Fee',
    channel: 'Cash',
    amount: 25,
    collectedBy: 'Cashier Joy Mumbi',
    status: 'Posted',
    patientName: 'Diana Nyambura',
    invoiceNumber: 'INV-9001',
    billTo: 'Neurology Clinic\nWestlands Branch',
    lineItems: [
      { id: '1', item: 'Consultation Fee', desc: 'General consultation charge', price: 25, qty: 1 },
    ],
  },
  {
    txnId: 'TXN-9002',
    description: 'Laboratory Panel',
    channel: 'Card',
    amount: 75,
    collectedBy: 'Cashier Tom Oloo',
    status: 'Posted',
    patientName: 'Samuel Kiptoo',
    invoiceNumber: 'INV-9002',
    billTo: 'Laboratory Services\nMain Hospital Wing',
    lineItems: [
      { id: '1', item: 'Laboratory Panel', desc: 'Comprehensive lab request settlement', price: 75, qty: 1 },
    ],
  },
  {
    txnId: 'TXN-9003',
    description: 'Pharmacy Dispense',
    channel: 'Insurance',
    amount: 44,
    collectedBy: 'Cashier Joy Mumbi',
    status: 'Pending',
    patientName: 'Ruth Achieng',
    invoiceNumber: 'INV-9003',
    billTo: 'Oncology Pharmacy\nInsurance Desk',
    lineItems: [
      { id: '1', item: 'Pharmacy Dispense', desc: 'Medication issue settlement', price: 44, qty: 1 },
    ],
  },
  {
    txnId: 'TXN-9004',
    description: 'Ward Deposit',
    channel: 'Bank Transfer',
    amount: 300,
    collectedBy: 'Cashier Tom Oloo',
    status: 'Posted',
    patientName: 'Kennedy Kariuki',
    invoiceNumber: 'INV-9004',
    billTo: 'Cardiology Ward\nAdmission Accounts',
    lineItems: [
      { id: '1', item: 'Ward Deposit', desc: 'Advance inpatient deposit', price: 300, qty: 1 },
    ],
  },
  {
    txnId: 'TXN-9005',
    description: 'Refund Adjustment',
    channel: 'Cash',
    amount: 18,
    collectedBy: 'Cashier Joy Mumbi',
    status: 'Flagged',
    patientName: 'Mark Mwangi',
    invoiceNumber: 'INV-9005',
    billTo: 'Cash Office\nAdjustments Desk',
    lineItems: [
      { id: '1', item: 'Refund Adjustment', desc: 'Billing correction and refund adjustment', price: 18, qty: 1 },
    ],
  },
];

const transactionsConfig = {
  title: 'Transactions',
  columns: [
    { name: 'Txn ID', options: { filter: false } },
    { name: 'Description', options: { filter: true } },
    { name: 'Channel', options: { filter: true } },
    { name: 'Amount', options: { filter: false, customBodyRender: renderCurrency } },
    { name: 'Collected By', options: { filter: true } },
    { name: 'Status', options: { filter: true, customBodyRender: renderStatusChip } },
    {
      name: 'Action',
      options: {
        filter: false,
        sort: false,
        searchable: false,
        download: false,
        print: false,
        setCellProps: () => ({ style: { minWidth: 110, whiteSpace: 'nowrap' } }),
        customBodyRender: renderTransactionInvoiceAction,
      },
    },
  ],
  data: transactionRows.map((item) => [item.txnId, item.description, item.channel, item.amount, item.collectedBy, item.status, '']),
};

const employeeAccountRows = [
  {
    employeeNo: 'EMP-1201',
    name: 'Nurse Grace Wanjiru',
    role: 'Senior Nurse',
    department: 'Inpatient Department',
    status: 'Active',
    email: 'grace.wanjiru@his.local',
    phone: '+254 711 120001',
    gender: 'Female',
    employeeType: 'Full Time',
    licenseNo: 'NCK-33451',
    joinedOn: '05 Jan 2022',
    address: 'Kilimani, Nairobi',
  },
  {
    employeeNo: 'EMP-1202',
    name: 'Dr. Miriam Njoroge',
    role: 'Consultant',
    department: 'Operating Room',
    status: 'Active',
    email: 'miriam.njoroge@his.local',
    phone: '+254 711 120002',
    gender: 'Female',
    employeeType: 'Full Time',
    licenseNo: 'KMPDC-22041',
    joinedOn: '18 Mar 2020',
    address: 'Lavington, Nairobi',
  },
  {
    employeeNo: 'EMP-1203',
    name: 'Brian Kiptoo',
    role: 'Lab Technician',
    department: 'Laboratory',
    status: 'Pending',
    email: 'brian.kiptoo@his.local',
    phone: '+254 711 120003',
    gender: 'Male',
    employeeType: 'Contract',
    licenseNo: 'KMLTTB-55102',
    joinedOn: '11 Aug 2024',
    address: 'Eldoret, Uasin Gishu',
  },
  {
    employeeNo: 'EMP-1204',
    name: 'Jane Atieno',
    role: 'Cleaner',
    department: 'General Services',
    status: 'Active',
    email: 'jane.atieno@his.local',
    phone: '+254 711 120004',
    gender: 'Female',
    employeeType: 'Full Time',
    licenseNo: 'N/A',
    joinedOn: '27 Nov 2021',
    address: 'Kisumu Central',
  },
  {
    employeeNo: 'EMP-1205',
    name: 'Kevin Mwangi',
    role: 'IT Officer',
    department: 'Administration',
    status: 'Suspended',
    email: 'kevin.mwangi@his.local',
    phone: '+254 711 120005',
    gender: 'Male',
    employeeType: 'Full Time',
    licenseNo: 'N/A',
    joinedOn: '09 Feb 2023',
    address: 'Ruiru, Kiambu',
  },
];

const employeeAccountsConfig = {
  title: 'Employee Accounts',
  columns: [
    { name: 'Employee No.', options: { filter: false } },
    { name: 'Name', options: { filter: true } },
    { name: 'Role', options: { filter: true } },
    { name: 'Department', options: { filter: true } },
    { name: 'Status', options: { filter: true, customBodyRender: renderStatusChip } },
    {
      name: 'Action',
      options: {
        filter: false,
        sort: false,
        searchable: false,
        download: false,
        print: false,
        setCellProps: () => ({ style: { minWidth: 110, whiteSpace: 'nowrap' } }),
        customBodyRender: renderEmployeeAccountViewAction,
      },
    },
  ],
  data: employeeAccountRows.map((item) => [item.employeeNo, item.name, item.role, item.department, item.status, '']),
};

const usersConfig = {
  title: 'System Users',
  columns: [
    { name: 'Username', options: { filter: true } },
    { name: 'Full Name', options: { filter: true } },
    { name: 'Email', options: { filter: false } },
    { name: 'Last Sign-In', options: { filter: false } },
    { name: 'Role', options: { filter: true } },
    { name: 'Status', options: { filter: true, customBodyRender: renderStatusChip } },
  ],
  data: [
    ['gwanjiru', 'Grace Wanjiru', 'grace.wanjiru@his.local', 'Today, 08:05', 'Nurse', 'Active'],
    ['mnjoroge', 'Miriam Njoroge', 'miriam.njoroge@his.local', 'Today, 07:40', 'Doctor', 'Active'],
    ['bkiptoo', 'Brian Kiptoo', 'brian.kiptoo@his.local', 'Yesterday, 19:10', 'Lab Technician', 'Active'],
    ['kmwangi', 'Kevin Mwangi', 'kevin.mwangi@his.local', 'Yesterday, 16:50', 'IT Officer', 'Suspended'],
    ['mkariuki', 'Moses Kariuki', 'moses.kariuki@his.local', 'Today, 06:55', 'Security Officer', 'Pending'],
  ],
};

const accessControlConfig = {
  title: 'Access Control Rules',
  columns: [
    { name: 'Rule Name', options: { filter: true } },
    { name: 'Module', options: { filter: true } },
    { name: 'Scope', options: { filter: true } },
    { name: 'Assigned Role', options: { filter: true } },
    { name: 'Review Status', options: { filter: true, customBodyRender: renderStatusChip } },
    { name: 'Coverage', options: { filter: false, customBodyRender: renderProgress } },
  ],
  data: [
    ['Visit Queue Edit', 'Visits', 'Create / Update', 'Receptionist', 'Approved', 88],
    ['Medication Issue Approval', 'Pharmacy', 'Approve', 'Pharmacist', 'Approved', 93],
    ['Payroll Export', 'Payroll', 'Export', 'HR Manager', 'Pending', 61],
    ['User Suspension', 'Auth Management', 'Update', 'System Admin', 'Approved', 97],
    ['Transaction Refund Override', 'Cash Register', 'Approve', 'Finance Lead', 'Rejected', 43],
  ],
};

export const tableConfigs = {
  accessControl: accessControlConfig,
  employeeAccounts: employeeAccountsConfig,
  issuedRequests: issuedRequestsConfig,
  patientRecords: patientRecordsConfig,
  transactions: transactionsConfig,
  users: usersConfig,
  visit: visitConfig,
};

export { visitTabConfigs };
export { buildPatientVisitSummaryPath, employeeAccountRows, patientRecordRows, transactionRows };
