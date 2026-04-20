import React from 'react';
import PropTypes from 'prop-types';
import AssignmentTurnedInOutlinedIcon from '@mui/icons-material/AssignmentTurnedInOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

function SummaryTreatmentPlanCard({
  classes,
  visibleTreatmentItems,
  treatmentPage,
  treatmentTotalPages,
  handleTreatmentCheck,
  handleOpenStartTreatmentDialog,
  renderStatusChip,
  onPageChange,
}) {
  return (
    <Paper className={classes.section}>
      <Typography variant="h5" className={classes.sectionTitle}>
        <AssignmentTurnedInOutlinedIcon fontSize="small" />
        Treatment Plan Checklist
      </Typography>
      <Box className={classes.planHeader}>
        <Box className={`${classes.planHeaderCell} ${classes.planCheckboxHeader}`}><span>Done</span></Box>
        <Box className={classes.planHeaderCell}><span>Treatment Name</span></Box>
        <Box className={classes.planHeaderCell}><span>Dosage</span></Box>
        <Box className={classes.planHeaderCell}><span>Target Time</span></Box>
        <Box className={classes.planHeaderCell}><span>Recorded Time</span></Box>
        <Box className={classes.planHeaderCell}><span>Status</span></Box>
        <Box className={classes.planHeaderCell}><span>Action</span></Box>
      </Box>
      <Box className={classes.scrollPanel}>
        {visibleTreatmentItems.map((item) => (
          <Box key={item.id} className={classes.planRow}>
            <Box className={classes.planCheckboxCell}>
              <Checkbox className={classes.planCheckbox} checked={item.status === 'done'} disabled={item.status === 'todo'} onChange={(event) => handleTreatmentCheck(item, event.target.checked)} />
            </Box>
            <Box className={classes.planCell}><Typography variant="body2">{item.treatmentName}</Typography></Box>
            <Box className={classes.planCell}><Typography variant="body2">{item.dosage}</Typography></Box>
            <Box className={classes.planCell}><Typography variant="body2">{item.targetTime}</Typography></Box>
            <Box className={classes.planCell}><Typography variant="body2">{item.recordedTime}</Typography></Box>
            <Box className={classes.planCell}>{renderStatusChip(item.status)}</Box>
            <Box className={classes.planActionCell}>
              <Button variant="outlined" size="small" onClick={() => handleOpenStartTreatmentDialog(item)} disabled={item.status !== 'todo'}>
                Start
              </Button>
            </Box>
          </Box>
        ))}
      </Box>
      <Box className={classes.paginationBar}>
        <Pagination count={treatmentTotalPages} page={Math.min(treatmentPage, treatmentTotalPages)} onChange={onPageChange} size="small" />
      </Box>
    </Paper>
  );
}

SummaryTreatmentPlanCard.propTypes = {
  classes: PropTypes.object.isRequired,
  handleOpenStartTreatmentDialog: PropTypes.func.isRequired,
  handleTreatmentCheck: PropTypes.func.isRequired,
  onPageChange: PropTypes.func.isRequired,
  renderStatusChip: PropTypes.func.isRequired,
  treatmentPage: PropTypes.number.isRequired,
  treatmentTotalPages: PropTypes.number.isRequired,
  visibleTreatmentItems: PropTypes.arrayOf(PropTypes.shape({
    dosage: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    recordedTime: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    targetTime: PropTypes.string.isRequired,
    treatmentName: PropTypes.string.isRequired,
  })).isRequired,
};

export default SummaryTreatmentPlanCard;