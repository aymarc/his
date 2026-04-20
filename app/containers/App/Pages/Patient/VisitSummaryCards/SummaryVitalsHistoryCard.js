import React from 'react';
import PropTypes from 'prop-types';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';
import Box from '@mui/material/Box';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

function SummaryVitalsHistoryCard({
  classes,
  visibleVitalsHistory,
  vitalThresholds,
  getVitalSeverity,
  getSeverityClass,
  vitalsPage,
  vitalsTotalPages,
  onPageChange,
}) {
  return (
    <Paper className={classes.section}>
      <Typography variant="h5" className={classes.sectionTitle}>
        <HistoryOutlinedIcon fontSize="small" />
        Vitals History
      </Typography>
      <Box className={classes.historyHeader}>
        <span>Date and time</span>
        <span>Temp</span>
        <span>BP</span>
        <span>Pulse</span>
        <span>R. Rate</span>
        <span>SpO2</span>
      </Box>
      <Box className={classes.scrollPanel}>
        {visibleVitalsHistory.map((row) => (
          <Box key={row.dateTime} className={classes.historyRow}>
            <Typography variant="body2">{row.dateTime}</Typography>
            <Box className={`${classes.historyCell} ${getSeverityClass(classes, getVitalSeverity('Temp', row.temp, vitalThresholds), classes.historyWarning, classes.historyDanger) || ''}`}>
              <Typography variant="body2">{row.temp}</Typography>
            </Box>
            <Box className={`${classes.historyCell} ${getSeverityClass(classes, getVitalSeverity('BP', row.bp, vitalThresholds), classes.historyWarning, classes.historyDanger) || ''}`}>
              <Typography variant="body2">{row.bp}</Typography>
            </Box>
            <Box className={`${classes.historyCell} ${getSeverityClass(classes, getVitalSeverity('Pulse', row.pulse, vitalThresholds), classes.historyWarning, classes.historyDanger) || ''}`}>
              <Typography variant="body2">{row.pulse}</Typography>
            </Box>
            <Box className={`${classes.historyCell} ${getSeverityClass(classes, getVitalSeverity('R. Rate', row.rate, vitalThresholds), classes.historyWarning, classes.historyDanger) || ''}`}>
              <Typography variant="body2">{row.rate}</Typography>
            </Box>
            <Box className={`${classes.historyCell} ${getSeverityClass(classes, getVitalSeverity('SpO2', row.spo2, vitalThresholds), classes.historyWarning, classes.historyDanger) || ''}`}>
              <Typography variant="body2">{row.spo2}</Typography>
            </Box>
          </Box>
        ))}
      </Box>
      <Box className={classes.paginationBar}>
        <Pagination count={vitalsTotalPages} page={Math.min(vitalsPage, vitalsTotalPages)} onChange={onPageChange} size="small" />
      </Box>
    </Paper>
  );
}

SummaryVitalsHistoryCard.propTypes = {
  classes: PropTypes.object.isRequired,
  getSeverityClass: PropTypes.func.isRequired,
  getVitalSeverity: PropTypes.func.isRequired,
  onPageChange: PropTypes.func.isRequired,
  vitalThresholds: PropTypes.object.isRequired,
  vitalsPage: PropTypes.number.isRequired,
  vitalsTotalPages: PropTypes.number.isRequired,
  visibleVitalsHistory: PropTypes.arrayOf(PropTypes.shape({
    bp: PropTypes.string.isRequired,
    dateTime: PropTypes.string.isRequired,
    pulse: PropTypes.string.isRequired,
    rate: PropTypes.string.isRequired,
    spo2: PropTypes.string.isRequired,
    temp: PropTypes.string.isRequired,
  })).isRequired,
};

export default SummaryVitalsHistoryCard;