import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { makeStyles } from 'tss-react/mui';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
import { useNavigate, useSearchParams } from 'react-router-dom';
import SummaryNotesCard from './VisitSummaryCards/SummaryNotesCard';
import SummaryResultsCard from './VisitSummaryCards/SummaryResultsCard';
import SummaryTreatmentPlanCard from './VisitSummaryCards/SummaryTreatmentPlanCard';
import SummaryVitalsCard from './VisitSummaryCards/SummaryVitalsCard';
import SummaryVitalsHistoryCard from './VisitSummaryCards/SummaryVitalsHistoryCard';

const useStyles = makeStyles()((theme) => ({
  section: {
    padding: theme.spacing(3),
    borderRadius: theme.rounded.medium,
    marginBottom: theme.spacing(3),
    boxShadow: theme.shade.light,
  },
  sectionTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    marginBottom: theme.spacing(3),
    fontWeight: theme.typography.fontWeightBold,
  },
  vitalsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: theme.spacing(2),
  },
  vitalCard: {
    padding: theme.spacing(2),
    borderRadius: theme.rounded.medium,
    backgroundColor: theme.palette.background.default,
    border: `1px solid ${theme.palette.divider}`,
  },
  vitalWarning: {
    backgroundColor: '#FFF7D6',
    borderColor: '#F4D35E',
  },
  vitalDanger: {
    backgroundColor: '#FDE7E9',
    borderColor: '#F0A1A8',
  },
  vitalLabel: {
    color: theme.palette.text.secondary,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  vitalValue: {
    marginTop: theme.spacing(1),
    fontWeight: theme.typography.fontWeightBold,
  },
  historyHeader: {
    display: 'grid',
    gridTemplateColumns: '1.4fr repeat(5, 1fr)',
    gap: theme.spacing(2),
    padding: theme.spacing(1.5, 2),
    backgroundColor: theme.palette.background.default,
    borderRadius: theme.rounded.medium,
    color: theme.palette.text.secondary,
    fontSize: 12,
    fontWeight: theme.typography.fontWeightBold,
    textTransform: 'uppercase',
  },
  historyRow: {
    display: 'grid',
    gridTemplateColumns: '1.4fr repeat(5, 1fr)',
    gap: theme.spacing(2),
    padding: theme.spacing(1.75, 2),
    alignItems: 'center',
  },
  historyCell: {
    padding: theme.spacing(1, 1.25),
    borderRadius: theme.rounded.medium,
  },
  historyWarning: {
    backgroundColor: '#FFF7D6',
  },
  historyDanger: {
    backgroundColor: '#FDE7E9',
  },
  scrollPanel: {
    maxHeight: 320,
    overflowY: 'auto',
    paddingRight: theme.spacing(1),
  },
  paginationBar: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: theme.spacing(2),
  },
  noteRow: {
    paddingTop: theme.spacing(1),
  },
  noteAccordion: {
    border: '1px solid #16A34A',
    borderRadius: `${theme.rounded.medium}px !important`,
    boxShadow: 'none',
    backgroundColor: '#F3F4F6',
    overflow: 'hidden',
    marginBottom: theme.spacing(1.5),
    '&.MuiAccordion-root': {
      borderRadius: `${theme.rounded.medium}px !important`,
    },
    '&.Mui-expanded': {
      borderRadius: `${theme.rounded.medium}px !important`,
      margin: `0 0 ${theme.spacing(1.5)} 0`,
    },
    '&::before': {
      display: 'none',
    },
  },
  noteSummary: {
    padding: theme.spacing(0.5, 0.5, 0.5, 0),
    backgroundColor: '#F3F4F6',
    borderLeft: '4px solid #16A34A',
    minHeight: 68,
    borderRadius: `${theme.rounded.medium}px !important`,
    '&.MuiAccordionSummary-root': {
      borderRadius: `${theme.rounded.medium}px !important`,
    },
    '&.Mui-expanded': {
      minHeight: 68,
      borderRadius: `${theme.rounded.medium}px ${theme.rounded.medium}px 0 0 !important`,
    },
    '& .MuiAccordionSummary-content': {
      margin: theme.spacing(1.5, 0),
    },
  },
  noteSummaryContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    width: '100%',
  },
  noteSummaryTitle: {
    fontWeight: theme.typography.fontWeightBold,
    textTransform: 'capitalize',
  },
  noteSummaryDate: {
    color: theme.palette.text.secondary,
    whiteSpace: 'nowrap',
  },
  noteGrid: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 2fr',
    gap: theme.spacing(1.5, 3),
  },
  noteLabel: {
    color: theme.palette.text.secondary,
    fontWeight: theme.typography.fontWeightBold,
  },
  planHeader: {
    display: 'grid',
    gridTemplateColumns: '56px 2fr 1fr 1fr 1fr 0.9fr 110px',
    gap: theme.spacing(2),
    padding: theme.spacing(1.5, 2),
    backgroundColor: theme.palette.background.default,
    borderRadius: theme.rounded.medium,
    color: theme.palette.text.secondary,
    fontSize: 12,
    fontWeight: theme.typography.fontWeightBold,
    textTransform: 'uppercase',
  },
  planRow: {
    display: 'grid',
    gridTemplateColumns: '56px 2fr 1fr 1fr 1fr 0.9fr 110px',
    gap: theme.spacing(2),
    padding: theme.spacing(2),
    alignItems: 'center',
    borderRadius: theme.rounded.medium,
    backgroundColor: theme.palette.background.default,
    border: `1px solid ${theme.palette.divider}`,
    marginTop: theme.spacing(1.5),
  },
  planCell: {
    minWidth: 0,
    display: 'flex',
    alignItems: 'center',
  },
  planHeaderCell: {
    minWidth: 0,
    display: 'flex',
    alignItems: 'center',
  },
  planCheckboxCell: {
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  planCheckboxHeader: {
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  planActionCell: {
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  planCheckbox: {
    padding: 0,
  },
}));

const NOTES_PAGE_SIZE = 6;
const TREATMENT_PAGE_SIZE = 6;
const VITALS_HISTORY_PAGE_SIZE = 6;

const initialVitalsSnapshot = [
  { label: 'BP', value: '105 / 49 mmHg' },
  { label: 'Heart Rate', value: '53 beats/min' },
  { label: 'R. Rate', value: '14 breaths/min' },
  { label: 'SpO2', value: '93.1 %' },
  { label: 'Temp', value: '36.2 DEG C' },
  { label: 'Weight', value: '92 kg' },
];

const initialVitalsHistory = [
  { dateTime: '17 Apr 2026, 03:19 AM', temp: '36.2', bp: '105 / 49', pulse: '53', rate: '14', spo2: '93.1' },
  { dateTime: '26 Jul 2025, 11:08 PM', temp: '38.5', bp: '145 / 54', pulse: '84', rate: '20', spo2: '92.2' },
  { dateTime: '07 Jan 2025, 02:44 AM', temp: '38.0', bp: '99 / 56', pulse: '113', rate: '21', spo2: '93.4' },
];

const initialVitalFormValues = {
  systolic: '',
  diastolic: '',
  heartRate: '',
  respiratoryRate: '',
  spo2: '',
  temp: '',
  weight: '',
};

const initialTreatmentPlan = [
  {
    id: 'treat-1',
    treatmentName: 'IV Normal Saline',
    dosage: '500 ml',
    targetTime: '08:30 AM',
    recordedTime: '08:28 AM',
    status: 'done'
  },
  {
    id: 'treat-2',
    treatmentName: 'Paracetamol',
    dosage: '1 tablet',
    targetTime: '09:00 AM',
    recordedTime: '08:52 AM',
    status: 'in progress'
  },
  {
    id: 'treat-3',
    treatmentName: 'Clinical Review',
    dosage: '1 session',
    targetTime: '10:15 AM',
    recordedTime: '--',
    status: 'todo'
  },
  {
    id: 'treat-4',
    treatmentName: 'Hydration Review',
    dosage: '1 review',
    targetTime: '11:00 AM',
    recordedTime: '--',
    status: 'todo'
  },
  {
    id: 'treat-5',
    treatmentName: 'Repeat Vital Signs',
    dosage: '1 set',
    targetTime: '11:30 AM',
    recordedTime: '--',
    status: 'todo'
  },
];

const defaultVitalThresholds = {
  bp: {
    danger: { systolicHigh: 140, systolicLow: 90, diastolicHigh: 90, diastolicLow: 60 },
    warning: { systolicHigh: 130, diastolicHigh: 85 },
  },
  pulse: {
    danger: { low: 50, high: 120 },
    warning: { low: 60, high: 100 },
  },
  rate: {
    danger: { low: 10, high: 24 },
    warning: { high: 20 },
  },
  spo2: {
    danger: { low: 92 },
    warning: { low: 95 },
  },
  temp: {
    danger: { high: 38 },
    warning: { high: 37.5 },
  },
};

const defaultVisitNoteSummary = {
  noteDateTime: '2026-04-19T08:10:00.000Z',
  encounterType: 'consultation',
  narrationObservation: 'Patient reviewed after triage. Fatigue persists but hydration status is improving. Awaiting additional clinical observations before confirming next intervention.',
  symptoms: ['Headache', 'Fatigue'],
  firstDiagnosis: ['Migraine (G43.9)'],
  secondDiagnosis: ['Viral Fever (A49.9)'],
  prescriptionId: null,
  treatmentId: null,
};

const defaultVisitNoteHistory = [
  defaultVisitNoteSummary,
  {
    noteDateTime: '2026-04-19T07:35:00.000Z',
    encounterType: 'follow_up',
    narrationObservation: 'Review completed after initial treatment. Patient reports reduced dizziness and improved oral intake with no new complaints overnight.',
    symptoms: ['Fatigue', 'Dizziness'],
    firstDiagnosis: ['Generalized Weakness (R53.1)'],
    secondDiagnosis: ['Dehydration (E86.0)'],
    prescriptionId: 'RX-20418',
    treatmentId: 'TR-88301',
  },
  {
    noteDateTime: '2026-04-18T22:15:00.000Z',
    encounterType: 'follow_up',
    narrationObservation: 'Evening assessment documented persistent fever and headache. Labs requested to rule out infectious causes before confirming final diagnosis.',
    symptoms: ['Fever', 'Headache'],
    firstDiagnosis: ['Viral Fever (A49.9)'],
    secondDiagnosis: [],
    prescriptionId: null,
    treatmentId: 'TR-88274',
  },
];

const defaultDischargeVisitNote = {
  noteDateTime: '2026-04-19T10:20:00.000Z',
  encounterType: 'discharge',
  narrationObservation: 'Patient reviewed for discharge. Final advice shared, medication instructions explained, and return precautions documented before closing the visit.',
  symptoms: ['Fatigue'],
  firstDiagnosis: ['Generalized Weakness (R53.1)'],
  secondDiagnosis: ['Dehydration (E86.0)'],
  prescriptionId: 'RX-20418',
  treatmentId: 'TR-88301',
};

const labScanRadioResults = [
  {
    requestName: 'Full Blood Count',
    requestType: 'Lab',
    resultSummary: 'Mild neutrophilia noted',
    status: 'completed',
    reportedAt: '19 Apr 2026, 09:10',
    resultRows: [
      { testOrder: 'Hematocrit', result: '1 % ↓↓', referenceRange: '32.3 – 51.9 %', severity: 'critical' },
      { testOrder: 'Haemoglobin', result: '1 g/dL ↓↓', referenceRange: '12 – 14 g/dL', severity: 'critical' },
      { testOrder: 'Mean cell hemoglobin concentration', result: '1 g/dL ↓', referenceRange: '33 – 37 g/dL', severity: 'warning' },
      { testOrder: 'Mean corpuscular hemoglobin', result: '1 pg ↓', referenceRange: '26 – 34 pg', severity: 'warning' },
      { testOrder: 'Mean corpuscular volume', result: '1 fL ↓', referenceRange: '80 – 100 fL', severity: 'warning' },
      { testOrder: 'Platelets', result: '1 10^3/mL ↓↓', referenceRange: '134 – 419 10^3/mL', severity: 'critical' },
      { testOrder: 'Red blood cells', result: '1 10^6/uL ↓↓', referenceRange: '4 – 6.1 10^6/uL', severity: 'critical' },
      { testOrder: 'Red cell distribution width', result: '1 % ↓', referenceRange: '10 – 20 %', severity: 'warning' },
      { testOrder: 'White blood cells', result: '1 10^3/uL ↓↓', referenceRange: '4 – 11 10^3/uL', severity: 'critical' },
      { testOrder: 'Neutrophils (%) - microscopic exam', result: '1 %', referenceRange: 'N/A', severity: 'normal' },
      { testOrder: 'Lymphocytes (%) - microscopic exam', result: '1 %', referenceRange: 'N/A', severity: 'normal' },
      { testOrder: 'Combined % of monocytes, eosinophils and basophils', result: '1 %', referenceRange: '1 – 10 %', severity: 'normal' },
    ],
  },
  {
    requestName: 'Chest X-Ray',
    requestType: 'Scan',
    resultSummary: 'No acute cardiopulmonary finding',
    status: 'completed',
    reportedAt: '19 Apr 2026, 08:35',
    attachmentLabel: 'Chest X-Ray Image',
    attachmentUrl: '/images/random.jpg',
    resultRows: [
      { testOrder: 'PA View', result: 'Clear lung fields', referenceRange: 'No focal opacity', severity: 'normal' },
      { testOrder: 'Cardiomediastinal silhouette', result: 'Normal size', referenceRange: 'Within expected limits', severity: 'normal' },
      { testOrder: 'Pleural spaces', result: 'No effusion', referenceRange: 'No pleural effusion', severity: 'normal' },
    ],
  },
  {
    requestName: 'Abdominal Ultrasound',
    requestType: 'Radio',
    resultSummary: 'Awaiting radiologist review',
    status: 'pending',
    reportedAt: '19 Apr 2026, 11:20',
    attachmentLabel: 'Ultrasound Attachment',
    attachmentUrl: '/images/random.jpg',
    resultRows: [
      { testOrder: 'Radiologist review', result: 'Pending', referenceRange: 'Expected within routine turnaround', severity: 'pending' },
    ],
  },
];

function renderStatusChip(status) {
  if (status === 'done') {
    return <Chip label="Done" color="success" size="small" />;
  }

  if (status === 'in progress') {
    return <Chip label="In Progress" color="warning" size="small" />;
  }

  return <Chip label="To Do" size="small" />;
}

function getNumericValue(value) {
  const parsed = Number.parseFloat(String(value).replaceAll(/[^\d.-]/g, ''));
  return Number.isNaN(parsed) ? null : parsed;
}

function getBpValues(value) {
  const parts = String(value).split('/').map((item) => Number.parseFloat(item.trim()));
  if (parts.length !== 2 || parts.some((item) => Number.isNaN(item))) {
    return null;
  }

  return { systolic: parts[0], diastolic: parts[1] };
}

function getTempSeverity(value, thresholds) {
  const numericValue = getNumericValue(value);
  if (numericValue === null) return 'normal';
  if (numericValue >= thresholds.danger.high) return 'danger';
  if (numericValue >= thresholds.warning.high) return 'warning';
  return 'normal';
}

function getBpSeverity(value, thresholds) {
  const bp = getBpValues(value);
  if (!bp) return 'normal';
  if (
    bp.systolic >= thresholds.danger.systolicHigh
    || bp.systolic < thresholds.danger.systolicLow
    || bp.diastolic >= thresholds.danger.diastolicHigh
    || bp.diastolic < thresholds.danger.diastolicLow
  ) return 'danger';
  if (bp.systolic >= thresholds.warning.systolicHigh || bp.diastolic >= thresholds.warning.diastolicHigh) return 'warning';
  return 'normal';
}

function getPulseSeverity(value, thresholds) {
  const numericValue = getNumericValue(value);
  if (numericValue === null) return 'normal';
  if (numericValue < thresholds.danger.low || numericValue > thresholds.danger.high) return 'danger';
  if (numericValue < thresholds.warning.low || numericValue > thresholds.warning.high) return 'warning';
  return 'normal';
}

function getRateSeverity(value, thresholds) {
  const numericValue = getNumericValue(value);
  if (numericValue === null) return 'normal';
  if (numericValue < thresholds.danger.low || numericValue > thresholds.danger.high) return 'danger';
  if (numericValue > thresholds.warning.high) return 'warning';
  return 'normal';
}

function getSpo2Severity(value, thresholds) {
  const numericValue = getNumericValue(value);
  if (numericValue === null) return 'normal';
  if (numericValue < thresholds.danger.low) return 'danger';
  if (numericValue < thresholds.warning.low) return 'warning';
  return 'normal';
}

function getVitalSeverity(label, value, vitalThresholds) {
  const severityResolvers = {
    BP: () => getBpSeverity(value, vitalThresholds.bp),
    'Heart Rate': () => getPulseSeverity(value, vitalThresholds.pulse),
    Pulse: () => getPulseSeverity(value, vitalThresholds.pulse),
    'R. Rate': () => getRateSeverity(value, vitalThresholds.rate),
    SpO2: () => getSpo2Severity(value, vitalThresholds.spo2),
    Temp: () => getTempSeverity(value, vitalThresholds.temp),
  };

  const resolver = severityResolvers[label];
  return resolver ? resolver() : 'normal';
}

function getSeverityClass(classes, severity, warningClass, dangerClass) {
  if (severity === 'danger') {
    return dangerClass;
  }

  if (severity === 'warning') {
    return warningClass;
  }

  return undefined;
}

function formatSummaryValue(value, fallback = 'Not recorded') {
  if (Array.isArray(value)) {
    return value.length > 0 ? value.join(', ') : fallback;
  }

  if (value === null || value === undefined || value === '') {
    return fallback;
  }

  return value;
}

function formatEncounterLabel(encounterType) {
  const value = formatSummaryValue(encounterType, 'General Visit');
  return String(value).replaceAll('_', ' ');
}

function normalizeEncounterType(encounterType) {
  const normalized = String(encounterType || '').toLowerCase().replaceAll('-', '_');

  if (normalized === 'discharge') {
    return 'discharge';
  }

  if (normalized === 'consultation') {
    return 'consultation';
  }

  return 'follow_up';
}

function formatNoteDateTime(value) {
  if (!value) {
    return 'Date not recorded';
  }

  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    return 'Date not recorded';
  }

  return parsedDate.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatRecordedTime(value) {
  return new Date(value).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function buildVitalsSnapshotFromForm(formValues) {
  return [
    { label: 'BP', value: `${formValues.systolic} / ${formValues.diastolic} mmHg` },
    { label: 'Heart Rate', value: `${formValues.heartRate} beats/min` },
    { label: 'R. Rate', value: `${formValues.respiratoryRate} breaths/min` },
    { label: 'SpO2', value: `${formValues.spo2} %` },
    { label: 'Temp', value: `${formValues.temp} DEG C` },
    { label: 'Weight', value: `${formValues.weight} kg` },
  ];
}

function buildVitalsHistoryEntry(formValues, timestamp) {
  return {
    dateTime: formatNoteDateTime(timestamp),
    temp: formValues.temp,
    bp: `${formValues.systolic} / ${formValues.diastolic}`,
    pulse: formValues.heartRate,
    rate: formValues.respiratoryRate,
    spo2: formValues.spo2,
  };
}

function paginateItems(items, page, pageSize) {
  const startIndex = (page - 1) * pageSize;
  return items.slice(startIndex, startIndex + pageSize);
}

function renderConfirmationDialog({
  open,
  title,
  message,
  confirmLabel,
  confirmColor,
  onClose,
  onConfirm,
}) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{message}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" color={confirmColor} onClick={onConfirm}>{confirmLabel}</Button>
      </DialogActions>
    </Dialog>
  );
}

function buildVisitNoteItems(visitNoteSummary, visitIsActive) {
  const baseHistory = visitIsActive
    ? defaultVisitNoteHistory
    : [...defaultVisitNoteHistory, defaultDischargeVisitNote];
  const combinedItems = visitNoteSummary ? [visitNoteSummary, ...baseHistory] : baseHistory;
  const seenEncounterTypes = new Set();

  return combinedItems
    .map((item) => ({
      ...item,
      encounterType: normalizeEncounterType(item.encounterType),
    }))
    .filter((item) => !visitIsActive || item.encounterType !== 'discharge')
    .sort((left, right) => new Date(right.noteDateTime).getTime() - new Date(left.noteDateTime).getTime())
    .filter((item) => {
      if (item.encounterType === 'follow_up') {
        return true;
      }

      if (seenEncounterTypes.has(item.encounterType)) {
        return false;
      }

      seenEncounterTypes.add(item.encounterType);
      return true;
    });
}

function VisitSummary({
  patientName,
  patientAge,
  patientGender,
  patientVisitProfile,
  visitNumber,
  vitalThresholds,
  visitNoteSummary,
  visitIsActive,
}) {
  const { classes } = useStyles();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const noteItems = buildVisitNoteItems(visitNoteSummary, visitIsActive);
  const [vitalsSnapshot, setVitalsSnapshot] = useState(initialVitalsSnapshot);
  const [vitalsHistory, setVitalsHistory] = useState(initialVitalsHistory);
  const [vitalFormValues, setVitalFormValues] = useState(initialVitalFormValues);
  const [isRecordVitalsOpen, setIsRecordVitalsOpen] = useState(false);
  const [treatmentPlan, setTreatmentPlan] = useState(initialTreatmentPlan);
  const [noteMenuAnchorEl, setNoteMenuAnchorEl] = useState(null);
  const [notePage, setNotePage] = useState(1);
  const [treatmentPage, setTreatmentPage] = useState(1);
  const [vitalsPage, setVitalsPage] = useState(1);
  const [pendingTreatmentItem, setPendingTreatmentItem] = useState(null);
  const [pendingStartTreatmentItem, setPendingStartTreatmentItem] = useState(null);
  const hasConsultationNote = noteItems.some((item) => item.encounterType === 'consultation');
  const hasDischargeNote = noteItems.some((item) => item.encounterType === 'discharge');
  const isNoteMenuOpen = Boolean(noteMenuAnchorEl);
  const noteTotalPages = Math.max(1, Math.ceil(noteItems.length / NOTES_PAGE_SIZE));
  const treatmentTotalPages = Math.max(1, Math.ceil(treatmentPlan.length / TREATMENT_PAGE_SIZE));
  const vitalsTotalPages = Math.max(1, Math.ceil(vitalsHistory.length / VITALS_HISTORY_PAGE_SIZE));
  const visibleNoteItems = paginateItems(noteItems, Math.min(notePage, noteTotalPages), NOTES_PAGE_SIZE);
  const visibleTreatmentItems = paginateItems(treatmentPlan, Math.min(treatmentPage, treatmentTotalPages), TREATMENT_PAGE_SIZE);
  const visibleVitalsHistory = paginateItems(vitalsHistory, Math.min(vitalsPage, vitalsTotalPages), VITALS_HISTORY_PAGE_SIZE);

  const handleOpenNoteMenu = (event) => {
    setNoteMenuAnchorEl(event.currentTarget);
  };

  const handleOpenRecordVitals = () => {
    setVitalFormValues(initialVitalFormValues);
    setIsRecordVitalsOpen(true);
  };

  const handleCloseRecordVitals = () => {
    setVitalFormValues(initialVitalFormValues);
    setIsRecordVitalsOpen(false);
  };

  const handleVitalFormChange = (field) => (event) => {
    setVitalFormValues((current) => ({
      ...current,
      [field]: event.target.value,
    }));
  };

  const handleSaveVitals = () => {
    const recordedAt = new Date().toISOString();
    setVitalsSnapshot(buildVitalsSnapshotFromForm(vitalFormValues));
    setVitalsHistory((current) => [buildVitalsHistoryEntry(vitalFormValues, recordedAt), ...current]);
    setVitalsPage(1);
    setVitalFormValues(initialVitalFormValues);
    setIsRecordVitalsOpen(false);
  };

  const handleCloseNoteMenu = () => {
    setNoteMenuAnchorEl(null);
  };

  const handleCreateNote = (encounterType) => {
    const nextSearchParams = new URLSearchParams(searchParams);
    nextSearchParams.set('mode', 'start');
    nextSearchParams.set('encounterType', encounterType);
    handleCloseNoteMenu();
    navigate(`/app/current-visit?${nextSearchParams.toString()}`, {
      state: {
        returnToSummary: true,
        visitNoteSummary,
      },
    });
  };

  const handleTreatmentCheck = (item, checked) => {
    if (!checked || item.status === 'done') {
      return;
    }

    setPendingTreatmentItem(item);
  };

  const handleCloseTreatmentDialog = () => {
    setPendingTreatmentItem(null);
  };

  const handleConfirmTreatmentDone = () => {
    if (!pendingTreatmentItem) {
      return;
    }

    setTreatmentPlan((current) => current.map((item) => (
      item.id === pendingTreatmentItem.id
        ? { ...item, status: 'done', recordedTime: formatRecordedTime(new Date()) }
        : item
    )));
    setPendingTreatmentItem(null);
  };

  const handleOpenStartTreatmentDialog = (item) => {
    if (item.status === 'done') {
      return;
    }

    setPendingStartTreatmentItem(item);
  };

  const handleCloseStartTreatmentDialog = () => {
    setPendingStartTreatmentItem(null);
  };

  const handleConfirmStartTreatment = () => {
    if (!pendingStartTreatmentItem) {
      return;
    }

    setTreatmentPlan((current) => current.map((item) => (
      item.id === pendingStartTreatmentItem.id
        ? { ...item, status: 'in progress', recordedTime: formatRecordedTime(new Date()) }
        : item
    )));
    setPendingStartTreatmentItem(null);
  };

  return (
    <>
      <SummaryVitalsCard
        classes={classes}
        patientName={patientName}
        patientAge={patientAge}
        patientGender={patientGender}
        patientVisitProfile={patientVisitProfile}
        visitNumber={visitNumber}
        visitIsActive={visitIsActive}
        vitalsSnapshot={vitalsSnapshot}
        vitalThresholds={vitalThresholds}
        getVitalSeverity={getVitalSeverity}
        getSeverityClass={getSeverityClass}
        onOpenRecordVitals={handleOpenRecordVitals}
      />

      <SummaryVitalsHistoryCard
        classes={classes}
        visibleVitalsHistory={visibleVitalsHistory}
        vitalThresholds={vitalThresholds}
        getVitalSeverity={getVitalSeverity}
        getSeverityClass={getSeverityClass}
        vitalsPage={vitalsPage}
        vitalsTotalPages={vitalsTotalPages}
        onPageChange={(_event, page) => setVitalsPage(page)}
      />

      <SummaryNotesCard
        classes={classes}
        hasConsultationNote={hasConsultationNote}
        hasDischargeNote={hasDischargeNote}
        isNoteMenuOpen={isNoteMenuOpen}
        noteMenuAnchorEl={noteMenuAnchorEl}
        notePage={notePage}
        noteTotalPages={noteTotalPages}
        visibleNoteItems={visibleNoteItems}
        handleOpenNoteMenu={handleOpenNoteMenu}
        handleCloseNoteMenu={handleCloseNoteMenu}
        handleCreateNote={handleCreateNote}
        formatEncounterLabel={formatEncounterLabel}
        formatNoteDateTime={formatNoteDateTime}
        formatSummaryValue={formatSummaryValue}
        onPageChange={(_event, page) => setNotePage(page)}
      />

      <SummaryResultsCard
        results={labScanRadioResults}
        renderStatusChip={renderStatusChip}
      />

      <SummaryTreatmentPlanCard
        classes={classes}
        visibleTreatmentItems={visibleTreatmentItems}
        treatmentPage={treatmentPage}
        treatmentTotalPages={treatmentTotalPages}
        handleTreatmentCheck={handleTreatmentCheck}
        handleOpenStartTreatmentDialog={handleOpenStartTreatmentDialog}
        renderStatusChip={renderStatusChip}
        onPageChange={(_event, page) => setTreatmentPage(page)}
      />

      {renderConfirmationDialog({
        open: Boolean(pendingTreatmentItem),
        title: 'Mark Treatment As Done',
        message: pendingTreatmentItem
          ? `Mark ${pendingTreatmentItem.treatmentName} as done and record the completion time?`
          : 'Confirm treatment completion.',
        confirmLabel: 'Confirm',
        confirmColor: 'error',
        onClose: handleCloseTreatmentDialog,
        onConfirm: handleConfirmTreatmentDone,
      })}

      {renderConfirmationDialog({
        open: Boolean(pendingStartTreatmentItem),
        title: 'Start Treatment',
        message: pendingStartTreatmentItem
          ? `Start ${pendingStartTreatmentItem.treatmentName} now and mark it as in progress?`
          : 'Confirm treatment start.',
        confirmLabel: 'Start',
        confirmColor: 'primary',
        onClose: handleCloseStartTreatmentDialog,
        onConfirm: handleConfirmStartTreatment,
      })}

      <Dialog open={isRecordVitalsOpen} onClose={handleCloseRecordVitals} maxWidth="sm" fullWidth>
        <DialogTitle>Record New Vitals</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2, pt: 1 }}>
            <TextField label="Systolic BP" value={vitalFormValues.systolic} onChange={handleVitalFormChange('systolic')} />
            <TextField label="Diastolic BP" value={vitalFormValues.diastolic} onChange={handleVitalFormChange('diastolic')} />
            <TextField label="Heart Rate" value={vitalFormValues.heartRate} onChange={handleVitalFormChange('heartRate')} />
            <TextField label="Respiratory Rate" value={vitalFormValues.respiratoryRate} onChange={handleVitalFormChange('respiratoryRate')} />
            <TextField label="SpO2" value={vitalFormValues.spo2} onChange={handleVitalFormChange('spo2')} />
            <TextField label="Temperature" value={vitalFormValues.temp} onChange={handleVitalFormChange('temp')} />
            <TextField label="Weight" value={vitalFormValues.weight} onChange={handleVitalFormChange('weight')} />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseRecordVitals}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveVitals}>Save Vitals</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

VisitSummary.propTypes = {
  patientAge: PropTypes.string,
  patientGender: PropTypes.string,
  patientName: PropTypes.string,
  patientVisitProfile: PropTypes.string,
  vitalThresholds: PropTypes.shape({
    bp: PropTypes.shape({
      danger: PropTypes.shape({
        systolicHigh: PropTypes.number,
        systolicLow: PropTypes.number,
        diastolicHigh: PropTypes.number,
        diastolicLow: PropTypes.number,
      }),
      warning: PropTypes.shape({
        systolicHigh: PropTypes.number,
        diastolicHigh: PropTypes.number,
      }),
    }),
    pulse: PropTypes.shape({
      danger: PropTypes.shape({ low: PropTypes.number, high: PropTypes.number }),
      warning: PropTypes.shape({ low: PropTypes.number, high: PropTypes.number }),
    }),
    rate: PropTypes.shape({
      danger: PropTypes.shape({ low: PropTypes.number, high: PropTypes.number }),
      warning: PropTypes.shape({ high: PropTypes.number }),
    }),
    spo2: PropTypes.shape({
      danger: PropTypes.shape({ low: PropTypes.number }),
      warning: PropTypes.shape({ low: PropTypes.number }),
    }),
    temp: PropTypes.shape({
      danger: PropTypes.shape({ high: PropTypes.number }),
      warning: PropTypes.shape({ high: PropTypes.number }),
    }),
  }),
  visitNumber: PropTypes.string,
  visitNoteSummary: PropTypes.shape({
    noteDateTime: PropTypes.string,
    encounterType: PropTypes.string,
    narrationObservation: PropTypes.string,
    symptoms: PropTypes.arrayOf(PropTypes.string),
    firstDiagnosis: PropTypes.arrayOf(PropTypes.string),
    secondDiagnosis: PropTypes.arrayOf(PropTypes.string),
    prescriptionId: PropTypes.string,
    treatmentId: PropTypes.string,
  }),
  visitIsActive: PropTypes.bool,
};

VisitSummary.defaultProps = {
  patientAge: 'N/A',
  patientGender: 'Unknown',
  patientName: 'Unknown Patient',
  patientVisitProfile: 'OUT_PATIENT',
  vitalThresholds: defaultVitalThresholds,
  visitNumber: 'N/A',
  visitNoteSummary: defaultVisitNoteSummary,
  visitIsActive: true,
};

export default VisitSummary;