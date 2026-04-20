import React from 'react';
import PropTypes from 'prop-types';
import Chip from '@mui/material/Chip';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

function formatVisitProfile(profile) {
  if (profile === 'IN_PATIENT') {
    return 'In-Patient';
  }

  if (profile === 'OUT_PATIENT') {
    return 'Out-Patient';
  }

  return profile || 'Out-Patient';
}

function SummaryVitalsCard({
  classes,
  patientName,
  patientAge,
  patientGender,
  patientVisitProfile,
  visitNumber,
  visitIsActive,
  vitalsSnapshot,
  vitalThresholds,
  getVitalSeverity,
  getSeverityClass,
  onOpenRecordVitals,
}) {
  const infoItems = [
    { label: 'Visit number', value: visitNumber },
    { label: 'Patient age', value: patientAge === 'N/A' ? patientAge : `${patientAge} yrs` },
    { label: 'Patient gender', value: patientGender },
    { label: 'Patient Profile', value: formatVisitProfile(patientVisitProfile) },
    { label: 'Visit status', value: visitIsActive ? 'Active' : 'Ended', isStatus: true },
  ];

  return (
    <Paper className={classes.section}>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2, mb: 3 }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h5" className={classes.sectionTitle} sx={{ mb: 1 }}>
            <FavoriteBorderOutlinedIcon fontSize="small" />
            {patientName}
          </Typography>
          <Typography variant="subtitle2" color="text.secondary">
            Latest captured vitals and biometrics for this visit
          </Typography>
        </Box>
        <Button variant="outlined" size="small" onClick={onOpenRecordVitals}>Record New</Button>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 1.5,
          mb: 3,
        }}
      >
        {infoItems.map((item) => (
          <Box
            key={item.label}
            sx={{
              p: 1.5,
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'divider',
              backgroundColor: '#FAFAFA',
            }}
          >
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.75 }}>
              {item.label}
            </Typography>
            {item.isStatus ? (
              <Stack direction="row">
                <Chip
                  label={item.value}
                  size="small"
                  color={visitIsActive ? 'success' : 'default'}
                  sx={visitIsActive ? undefined : { backgroundColor: '#E5E7EB', color: '#374151' }}
                />
              </Stack>
            ) : (
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                {item.value}
              </Typography>
            )}
          </Box>
        ))}
      </Box>

      <Box className={classes.vitalsGrid}>
        {vitalsSnapshot.map((item) => {
          const severity = getVitalSeverity(item.label, item.value, vitalThresholds);

          return (
            <Box key={item.label} className={`${classes.vitalCard} ${getSeverityClass(classes, severity, classes.vitalWarning, classes.vitalDanger) || ''}`}>
              <Typography className={classes.vitalLabel}>{item.label}</Typography>
              <Typography variant="h6" className={classes.vitalValue}>{item.value}</Typography>
            </Box>
          );
        })}
      </Box>
    </Paper>
  );
}

SummaryVitalsCard.propTypes = {
  classes: PropTypes.object.isRequired,
  getSeverityClass: PropTypes.func.isRequired,
  getVitalSeverity: PropTypes.func.isRequired,
  onOpenRecordVitals: PropTypes.func.isRequired,
  patientAge: PropTypes.string,
  patientGender: PropTypes.string,
  patientName: PropTypes.string.isRequired,
  patientVisitProfile: PropTypes.string,
  vitalThresholds: PropTypes.object.isRequired,
  visitIsActive: PropTypes.bool,
  visitNumber: PropTypes.string,
  vitalsSnapshot: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
  })).isRequired,
};

SummaryVitalsCard.defaultProps = {
  patientAge: 'N/A',
  patientGender: 'Unknown',
  patientVisitProfile: 'OUT_PATIENT',
  visitIsActive: true,
  visitNumber: 'N/A',
};

export default SummaryVitalsCard;