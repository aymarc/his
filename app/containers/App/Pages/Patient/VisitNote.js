import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { makeStyles } from 'tss-react/mui';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import HealingOutlinedIcon from '@mui/icons-material/HealingOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import LocalHospitalOutlinedIcon from '@mui/icons-material/LocalHospitalOutlined';
import MedicationOutlinedIcon from '@mui/icons-material/MedicationOutlined';
import NotesOutlinedIcon from '@mui/icons-material/NotesOutlined';
import Paper from '@mui/material/Paper';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

const useStyles = makeStyles()((theme) => ({
  section: {
    padding: theme.spacing(3),
    borderRadius: theme.rounded.medium,
    marginBottom: theme.spacing(3),
    boxShadow: theme.shade.light,
  },
  suggested: {
    padding: theme.spacing(3),
    borderRadius: theme.rounded.medium,
    marginBottom: theme.spacing(3),
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
  },
  suggestedLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    marginBottom: theme.spacing(3),
    cursor: 'pointer',
    userSelect: 'none',
    width: '100%',
    padding: theme.spacing(1.5, 2),
    borderRadius: theme.rounded.medium,
    backgroundColor: '#E8F1FF',
    color: '#175CD3',
  },
  suggestedLabelTitle: {
    marginBottom: 0,
    flex: 1,
    color: 'inherit',
    fontWeight: theme.typography.fontWeightLight,
  },
  suggestedLabelHint: {
    color: 'inherit',
    fontWeight: theme.typography.fontWeightRegular,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  sectionTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    marginBottom: theme.spacing(3),
    fontWeight: theme.typography.fontWeightBold,
  },
  helperText: {
    marginTop: theme.spacing(2),
    color: theme.palette.text.secondary,
  },
  selectedBox: {
    marginTop: theme.spacing(2),
    padding: theme.spacing(2),
    borderRadius: theme.rounded.medium,
    backgroundColor: theme.palette.background.default,
    border: `1px solid ${theme.palette.divider}`,
  },
  suggestionChip: {
    fontWeight: theme.typography.fontWeightRegular,
  },
  actionCards: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: theme.spacing(3),
    marginBottom: theme.spacing(3),
  },
  actionCard: {
    padding: theme.spacing(3.5, 3.25),
    borderRadius: theme.rounded.large,
    boxShadow: theme.shade.light,
    border: `1px solid ${theme.palette.divider}`,
    display: 'flex',
    flexDirection: 'column',
    minHeight: 272,
  },
  actionIconWrap: {
    width: 56,
    height: 56,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing(3),
  },
  actionTitle: {
    marginBottom: theme.spacing(2),
    fontWeight: theme.typography.fontWeightBold,
  },
  actionDescription: {
    color: theme.palette.text.primary,
    lineHeight: 1.55,
    marginBottom: theme.spacing(3),
  },
  actionButton: {
    marginTop: 'auto',
    borderRadius: theme.rounded.medium,
    padding: theme.spacing(1.25, 2),
    fontWeight: theme.typography.fontWeightBold,
    textTransform: 'none',
  },
}));

const symptomOptions = [
  'Headache',
  'Fever',
  'Wheezing',
  'Chest Pain',
  'Shortness of Breath',
  'Dehydration',
  'Fatigue',
  'Abdominal Pain',
  'Dizziness',
];

const diagnosisOptions = [
  'Migraine (G43.9)',
  'Tension Headache (G44.2)',
  'Viral Fever (A49.9)',
  'Acute Bronchospasm (J98.01)',
  'Dehydration (E86.0)',
  'Essential Hypertension (I10)',
  'Generalized Weakness (R53.1)',
];

const symptomDiagnosisMap = {
  'Abdominal Pain': ['Generalized Weakness (R53.1)'],
  'Chest Pain': ['Essential Hypertension (I10)', 'Acute Bronchospasm (J98.01)'],
  Dehydration: ['Dehydration (E86.0)', 'Viral Fever (A49.9)'],
  Dizziness: ['Generalized Weakness (R53.1)', 'Dehydration (E86.0)'],
  Fatigue: ['Viral Fever (A49.9)', 'Generalized Weakness (R53.1)'],
  Fever: ['Viral Fever (A49.9)', 'Dehydration (E86.0)'],
  Headache: ['Migraine (G43.9)', 'Tension Headache (G44.2)', 'Viral Fever (A49.9)'],
  'Shortness of Breath': ['Acute Bronchospasm (J98.01)'],
  Wheezing: ['Acute Bronchospasm (J98.01)'],
};

const visitActions = [
  {
    title: 'Prescribe Medication / Treatment plan',
    description: 'Prescribe medication to patient or  period treatment plan',
    buttonLabel: 'Create Prescription',
    buttonColor: '#1E63E9',
    icon: MedicationOutlinedIcon,
    iconColor: '#1E63E9',
    iconBackground: '#E9F1FF',
  },
  {
    title: 'Request Lab / Scan / Radio',
    description: 'Request laboratory tests, scans, or radiology services for the patient.',
    buttonLabel: 'Request Lab Tests',
    buttonColor: '#28A22C',
    icon: ScienceOutlinedIcon,
    iconColor: '#1F8F3B',
    iconBackground: '#E6F8EA',
  },
  {
    title: 'Admit to Hospital',
    description: 'Admit patient for several days treatment on hospital premise',
    buttonLabel: 'Admit to Hospital',
    buttonColor: '#F45A00',
    icon: LocalHospitalOutlinedIcon,
    iconColor: '#F0711B',
    iconBackground: '#FFF0E2',
  },
];

function VisitNote({ patientVisitProfile, encounterType }) {
  const { classes } = useStyles();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [narration, setNarration] = useState('Patient reports intermittent headache since yesterday with mild fatigue. No loss of consciousness or recent trauma.');
  const [selectedSymptoms, setSelectedSymptoms] = useState(['Headache']);
  const [selectedUnconfirmedDiagnoses, setSelectedUnconfirmedDiagnoses] = useState(['Migraine (G43.9)']);
  const [confirmedLabReference, setConfirmedLabReference] = useState('');
  const [selectedDiagnoses, setSelectedDiagnoses] = useState([]);
  const [showSuggestedDiagnoses, setShowSuggestedDiagnoses] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  const suggestedDiagnoses = useMemo(() => {
    const allSuggestions = selectedSymptoms.flatMap((symptom) => symptomDiagnosisMap[symptom] || []);
    return [...new Set(allSuggestions)];
  }, [selectedSymptoms]);

  const visibleVisitActions = useMemo(
    () => visitActions.filter((action) => !(patientVisitProfile === 'IN_PATIENT' && action.title === 'Admit to Hospital')),
    [patientVisitProfile]
  );

  const addSuggestedDiagnosis = (diagnosis) => {
    setSelectedDiagnoses((current) => (current.includes(diagnosis) ? current : current.concat(diagnosis)));
  };

  const canEditConfirmedDiagnoses = confirmedLabReference.trim().length > 0;
  const showConsultationSections = encounterType === 'consultation';

  const executeContinue = () => {
    const nextSearchParams = new URLSearchParams(searchParams);
    nextSearchParams.set('mode', 'view');
    navigate(`/app/current-visit?${nextSearchParams.toString()}`, {
      state: {
        visitNoteSummary: {
          noteDateTime: new Date().toISOString(),
          encounterType,
          narrationObservation: narration,
          symptoms: selectedSymptoms,
          firstDiagnosis: selectedUnconfirmedDiagnoses,
          secondDiagnosis: selectedDiagnoses,
          prescriptionId: null,
          treatmentId: null,
        },
      },
    });
  };

  const executeCancel = () => {
    if (location.state?.returnToSummary) {
      const nextSearchParams = new URLSearchParams(searchParams);
      nextSearchParams.set('mode', 'view');
      navigate(`/app/current-visit?${nextSearchParams.toString()}`, {
        state: {
          visitNoteSummary: location.state?.visitNoteSummary,
        },
      });
      return;
    }

    navigate('/app/visit');
  };

  const handleContinue = () => {
    setPendingAction('continue');
  };

  const handleCancel = () => {
    setPendingAction('cancel');
  };

  const handleCloseDialog = () => {
    setPendingAction(null);
  };

  const handleConfirmAction = () => {
    if (pendingAction === 'continue') {
      executeContinue();
    }

    if (pendingAction === 'cancel') {
      executeCancel();
    }

    setPendingAction(null);
  };

  return (
    <>
      <Paper className={classes.section}>
        <Typography variant="h5" className={classes.sectionTitle}>
          <NotesOutlinedIcon fontSize="small" />
          Narration / Observation
        </Typography>
        <Typography variant="subtitle2" gutterBottom>Document the patient story and clinical notes</Typography>
        <TextField
          fullWidth
          multiline
          minRows={5}
          value={narration}
          onChange={(event) => setNarration(event.target.value)}
          placeholder="Write the visit narration"
        />
        <Typography variant="body2" className={classes.helperText}>
          Capture the history of presenting complaint, relevant findings, and any immediate clinical context.
        </Typography>
      </Paper>

      <Paper className={classes.section}>
        <Typography variant="h5" className={classes.sectionTitle}>
          <HealingOutlinedIcon fontSize="small" />
          Symptoms
        </Typography>
        <Typography variant="subtitle2" gutterBottom>Enter patient symptoms</Typography>
        <Autocomplete
          multiple
          freeSolo
          options={symptomOptions}
          value={selectedSymptoms}
          onChange={(_event, value) => setSelectedSymptoms(value)}
          renderInput={(params) => <TextField {...params} placeholder="Type symptoms" />}
        />
        <Typography variant="body2" className={classes.helperText}>
          Type and select from the dropdown. Press Enter to add or click on suggestions.
        </Typography>
        <Box className={classes.selectedBox}>
          <Typography variant="body2"><strong>Selected symptoms:</strong> {selectedSymptoms.join(', ') || 'None'}</Typography>
        </Box>
      </Paper>

      {showConsultationSections && (
      <>
        <Box
          className={classes.suggestedLabel}
          onClick={() => setShowSuggestedDiagnoses((current) => !current)}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              setShowSuggestedDiagnoses((current) => !current);
            }
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
            <InfoOutlinedIcon fontSize="small" sx={{ color: 'inherit' }} />
            <Typography variant="h5" className={`${classes.sectionTitle} ${classes.suggestedLabelTitle}`}>Suggested Diagnoses</Typography>
          </Box>
          <Typography variant="caption" className={classes.suggestedLabelHint}>Click to view</Typography>
        </Box>

        {showSuggestedDiagnoses && (
        <Paper className={classes.suggested}>
          <Typography variant="body1" sx={{ mb: 2, fontWeight: (theme) => theme.typography.fontWeightLight }}>
            Based on the symptoms, these diagnoses are commonly associated:
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {suggestedDiagnoses.map((diagnosis) => (
              <Chip
                key={diagnosis}
                label={`+ ${diagnosis}`}
                clickable
                onClick={() => addSuggestedDiagnosis(diagnosis)}
                className={classes.suggestionChip}
              />
            ))}
          </Stack>
        </Paper>
        )}
      </>
      )}

      <Paper className={classes.section}>
        <Typography variant="h5" className={classes.sectionTitle}>
          <ErrorOutlineIcon fontSize="small" />
          Unconfirmed Diagnoses
        </Typography>
        <Typography variant="subtitle2" gutterBottom>Enter unconfirmed diagnoses (with ICD-10 code)</Typography>
        <Autocomplete
          multiple
          freeSolo
          options={diagnosisOptions}
          value={selectedUnconfirmedDiagnoses}
          onChange={(_event, value) => setSelectedUnconfirmedDiagnoses(value)}
          renderInput={(params) => <TextField {...params} placeholder="Search diagnosis or ICD-10" />}
        />
        <Typography variant="body2" className={classes.helperText}>
          Capture preliminary diagnoses here before confirming the final diagnoses.
        </Typography>
        <Box className={classes.selectedBox}>
          <Typography variant="body2"><strong>Unconfirmed diagnoses:</strong> {selectedUnconfirmedDiagnoses.join(', ') || 'None selected'}</Typography>
        </Box>
      </Paper>

      <Box className={classes.actionCards}>
        {visibleVisitActions.map((action) => {
          const ActionIcon = action.icon;

          return (
            <Paper key={action.title} className={classes.actionCard}>
              <Box
                className={classes.actionIconWrap}
                sx={{
                  backgroundColor: action.iconBackground,
                  color: action.iconColor,
                }}
              >
                <ActionIcon fontSize="large" />
              </Box>
              <Typography variant="h6" className={classes.actionTitle}>{action.title}</Typography>
              <Typography variant="body1" className={classes.actionDescription}>{action.description}</Typography>
              <Button
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                className={classes.actionButton}
                sx={{
                  backgroundColor: action.buttonColor,
                  '&:hover': {
                    backgroundColor: action.buttonColor,
                    opacity: 0.92,
                  },
                }}
              >
                {action.buttonLabel}
              </Button>
            </Paper>
          );
        })}
      </Box>

      <Paper className={classes.section}>
        <Typography variant="h5" className={classes.sectionTitle}>
          <CheckCircleOutlineIcon fontSize="small" />
          Confirmed Diagnoses
        </Typography>
        <Typography variant="subtitle2" gutterBottom>Add a lab reference before entering confirmed diagnoses</Typography>
        <TextField
          fullWidth
          label="Lab Reference"
          value={confirmedLabReference}
          onChange={(event) => setConfirmedLabReference(event.target.value)}
          placeholder="Enter lab reference"
          sx={{ mb: 2 }}
        />
        <Autocomplete
          multiple
          freeSolo
          options={diagnosisOptions}
          value={selectedDiagnoses}
          onChange={(_event, value) => setSelectedDiagnoses(value)}
          disabled={!canEditConfirmedDiagnoses}
          renderInput={(params) => <TextField {...params} placeholder="Search diagnosis or ICD-10" />}
        />
        <Typography variant="body2" className={classes.helperText}>
          {canEditConfirmedDiagnoses
            ? 'Select from suggested diagnoses or search by condition name or ICD-10 code.'
            : 'Enter a lab reference to unlock confirmed diagnoses.'}
        </Typography>
        <Box className={classes.selectedBox} sx={{ opacity: canEditConfirmedDiagnoses ? 1 : 0.65 }}>
          <Typography variant="body2"><strong>Confirmed diagnoses:</strong> {selectedDiagnoses.join(', ') || 'None selected'}</Typography>
        </Box>
      </Paper>

      {selectedDiagnoses.length > 0 && (
      <Box className={classes.actionCards}>
        {visibleVisitActions.map((action) => {
          const ActionIcon = action.icon;

          return (
            <Paper key={`${action.title}-confirmed`} className={classes.actionCard}>
              <Box
                className={classes.actionIconWrap}
                sx={{
                  backgroundColor: action.iconBackground,
                  color: action.iconColor,
                }}
              >
                <ActionIcon fontSize="large" />
              </Box>
              <Typography variant="h6" className={classes.actionTitle}>{action.title}</Typography>
              <Typography variant="body1" className={classes.actionDescription}>{action.description}</Typography>
              <Button
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                className={classes.actionButton}
                sx={{
                  backgroundColor: action.buttonColor,
                  '&:hover': {
                    backgroundColor: action.buttonColor,
                    opacity: 0.92,
                  },
                }}
              >
                {action.buttonLabel}
              </Button>
            </Paper>
          );
        })}
      </Box>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mb: 3 }}>
        <Button variant="outlined" color="inherit" onClick={handleCancel}>
          Cancel
        </Button>
        <Button variant="contained" endIcon={<ArrowForwardIcon />} onClick={handleContinue}>
          Continue
        </Button>
      </Box>

      <Dialog open={Boolean(pendingAction)} onClose={handleCloseDialog}>
        <DialogTitle>{pendingAction === 'cancel' ? 'Cancel Visit Note' : 'Continue To Summary'}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {pendingAction === 'cancel'
              ? 'Are you sure you want to cancel this note? Unsaved changes on this form will be lost.'
              : 'Are you sure you want to continue? This will open the visit summary with the current note details.'}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Back</Button>
          <Button variant="contained" color={pendingAction === 'cancel' ? 'error' : 'primary'} onClick={handleConfirmAction}>
            {pendingAction === 'cancel' ? 'Cancel Note' : 'Continue'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

VisitNote.propTypes = {
  encounterType: PropTypes.string,
  patientVisitProfile: PropTypes.string,
};

VisitNote.defaultProps = {
  encounterType: 'consultation',
  patientVisitProfile: 'OUT_PATIENT',
};

export default VisitNote;