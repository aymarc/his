import React, { useState } from 'react';
import PropTypes from 'prop-types';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import NotesOutlinedIcon from '@mui/icons-material/NotesOutlined';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

function SummaryNotesCard({
  classes,
  hasConsultationNote,
  hasDischargeNote,
  isNoteMenuOpen,
  noteMenuAnchorEl,
  notePage,
  noteTotalPages,
  visibleNoteItems,
  handleOpenNoteMenu,
  handleCloseNoteMenu,
  handleCreateNote,
  formatEncounterLabel,
  formatNoteDateTime,
  formatSummaryValue,
  onPageChange,
}) {
  const [expandedPanel, setExpandedPanel] = useState(false);

  const handleAccordionChange = (panel) => (_event, isExpanded) => {
    setExpandedPanel(isExpanded ? panel : false);
  };

  const accordionSx = {
    mt: 1.5,
    border: 1,
    borderColor: '#16A34A',
    borderRadius: '12px !important',
    boxShadow: 'none',
    overflow: 'hidden',
    backgroundColor: '#FAFAFA',
    '&::before': {
      display: 'none',
    },
  };

  const accordionSummarySx = {
    bgcolor: '#FAFAFA',
    borderLeft: '4px solid #16A34A',
    minHeight: 68,
    '& .MuiAccordionSummary-content': {
      margin: '12px 0',
    },
  };

  const accordionDetailsSx = {
    backgroundColor: '#FAFAFA',
  };

  return (
    <Paper className={classes.section}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 3 }}>
        <Typography variant="h5" className={classes.sectionTitle} sx={{ mb: 0 }}>
          <NotesOutlinedIcon fontSize="small" />
          Notes
        </Typography>
        <>
          <Button variant="outlined" size="small" onClick={handleOpenNoteMenu} disabled={hasDischargeNote}>Add New Note</Button>
          <Menu anchorEl={noteMenuAnchorEl} open={isNoteMenuOpen} onClose={handleCloseNoteMenu}>
            <MenuItem onClick={() => handleCreateNote('consultation')} disabled={hasConsultationNote || hasDischargeNote}>Consultation</MenuItem>
            <MenuItem onClick={() => handleCreateNote('follow_up')} disabled={hasDischargeNote}>Follow Up</MenuItem>
            <MenuItem onClick={() => handleCreateNote('discharge')} disabled={hasDischargeNote}>Discharge</MenuItem>
          </Menu>
        </>
      </Box>
      <Box className={`${classes.noteRow} ${classes.scrollPanel}`}>
        {visibleNoteItems.map((item) => (
          <Accordion
            key={`${item.noteDateTime || 'unknown'}-${item.encounterType || 'visit'}`}
            expanded={expandedPanel === `${item.noteDateTime || 'unknown'}-${item.encounterType || 'visit'}`}
            onChange={handleAccordionChange(`${item.noteDateTime || 'unknown'}-${item.encounterType || 'visit'}`)}
            sx={accordionSx}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={accordionSummarySx}>
              <Box className={classes.noteSummaryContent}>
                <Typography variant="subtitle1" className={classes.noteSummaryTitle}>
                  {formatEncounterLabel(item.encounterType)}
                </Typography>
                <Typography variant="body2" className={classes.noteSummaryDate}>
                  {formatNoteDateTime(item.noteDateTime)}
                </Typography>
              </Box>
            </AccordionSummary>
            <AccordionDetails sx={accordionDetailsSx}>
              <Box className={classes.noteGrid}>
                <Typography variant="body2" className={classes.noteLabel}>Encounter Type</Typography>
                <Typography variant="body2">{formatEncounterLabel(item.encounterType)}</Typography>

                <Typography variant="body2" className={classes.noteLabel}>Date & Time</Typography>
                <Typography variant="body2">{formatNoteDateTime(item.noteDateTime)}</Typography>

                <Typography variant="body2" className={classes.noteLabel}>Narration / Observation</Typography>
                <Typography variant="body2">{formatSummaryValue(item.narrationObservation)}</Typography>

                <Typography variant="body2" className={classes.noteLabel}>Symptoms</Typography>
                <Typography variant="body2">{formatSummaryValue(item.symptoms)}</Typography>

                <Typography variant="body2" className={classes.noteLabel}>First Diagnosis</Typography>
                <Typography variant="body2">{formatSummaryValue(item.firstDiagnosis)}</Typography>

                <Typography variant="body2" className={classes.noteLabel}>Second Diagnosis</Typography>
                <Typography variant="body2">{formatSummaryValue(item.secondDiagnosis)}</Typography>

                <Typography variant="body2" className={classes.noteLabel}>Prescription ID</Typography>
                <Typography variant="body2">{formatSummaryValue(item.prescriptionId)}</Typography>

                <Typography variant="body2" className={classes.noteLabel}>Treatment ID</Typography>
                <Typography variant="body2">{formatSummaryValue(item.treatmentId)}</Typography>
              </Box>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
      <Box className={classes.paginationBar}>
        <Pagination count={noteTotalPages} page={Math.min(notePage, noteTotalPages)} onChange={onPageChange} size="small" />
      </Box>
    </Paper>
  );
}

SummaryNotesCard.propTypes = {
  classes: PropTypes.object.isRequired,
  formatEncounterLabel: PropTypes.func.isRequired,
  formatNoteDateTime: PropTypes.func.isRequired,
  formatSummaryValue: PropTypes.func.isRequired,
  handleCloseNoteMenu: PropTypes.func.isRequired,
  handleCreateNote: PropTypes.func.isRequired,
  handleOpenNoteMenu: PropTypes.func.isRequired,
  hasConsultationNote: PropTypes.bool.isRequired,
  hasDischargeNote: PropTypes.bool.isRequired,
  isNoteMenuOpen: PropTypes.bool.isRequired,
  noteMenuAnchorEl: PropTypes.any,
  notePage: PropTypes.number.isRequired,
  noteTotalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  visibleNoteItems: PropTypes.arrayOf(PropTypes.shape({
    encounterType: PropTypes.string.isRequired,
    firstDiagnosis: PropTypes.array,
    narrationObservation: PropTypes.string,
    noteDateTime: PropTypes.string,
    prescriptionId: PropTypes.string,
    secondDiagnosis: PropTypes.array,
    symptoms: PropTypes.array,
    treatmentId: PropTypes.string,
  })).isRequired,
};

SummaryNotesCard.defaultProps = {
  noteMenuAnchorEl: null,
};

export default SummaryNotesCard;