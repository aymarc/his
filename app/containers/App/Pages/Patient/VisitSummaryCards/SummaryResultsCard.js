import React, { useState } from 'react';
import PropTypes from 'prop-types';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

function getResultCellSx(severity) {
  if (severity === 'critical') {
    return {
      backgroundColor: '#FDE2E4',
      color: '#7A0916',
      fontWeight: 700,
    };
  }

  if (severity === 'warning') {
    return {
      backgroundColor: '#FDF0E1',
      color: '#8A4B08',
      fontWeight: 700,
    };
  }

  if (severity === 'pending') {
    return {
      backgroundColor: '#E5E7EB',
      color: '#374151',
      fontWeight: 700,
    };
  }

  return {
    backgroundColor: 'transparent',
    color: 'text.primary',
    fontWeight: 500,
  };
}

function SummaryResultsCard({ results, renderStatusChip }) {
  const [expandedPanel, setExpandedPanel] = useState(false);

  const handleAccordionChange = (panel) => (_event, isExpanded) => {
    setExpandedPanel(isExpanded ? panel : false);
  };

  return (
    <Paper sx={{ p: 3, borderRadius: 2, mb: 3, boxShadow: 1 }}>
      <Typography variant="h5" sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3, fontWeight: 700 }}>
        <ScienceOutlinedIcon fontSize="small" />
        Lab | Scan | Ultrasound Results
      </Typography>

      {results.map((item) => (
        <Accordion
          key={`${item.requestName}-${item.reportedAt}`}
          expanded={expandedPanel === `${item.requestName}-${item.reportedAt}`}
          onChange={handleAccordionChange(`${item.requestName}-${item.reportedAt}`)}
          sx={{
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
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            sx={{
              bgcolor: '#FAFAFA',
              borderLeft: '4px solid #16A34A',
              minHeight: 68,
              '& .MuiAccordionSummary-content': {
                margin: '12px 0',
              },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, width: '100%' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{item.requestName}</Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}>{item.reportedAt}</Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails sx={{ backgroundColor: '#FAFAFA' }}>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: '1.1fr 2fr',
                gap: 2,
                mb: 3,
              }}
            >
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 700 }}>Request</Typography>
              <Typography variant="body2">{item.requestName}</Typography>

              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 700 }}>Type</Typography>
              <Typography variant="body2">{item.requestType}</Typography>

              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 700 }}>Result</Typography>
              <Typography variant="body2">{item.resultSummary}</Typography>

              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 700 }}>Status</Typography>
              <Box>{renderStatusChip(item.status)}</Box>

              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 700 }}>Reported</Typography>
              <Typography variant="body2">{item.reportedAt}</Typography>

              {item.attachmentUrl ? (
                <>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 700 }}>Attachment</Typography>
                  <Box>
                    <Button
                      variant="outlined"
                      size="small"
                      href={item.attachmentUrl}
                      target="_blank"
                      rel="noreferrer"
                      sx={{ borderColor: '#16A34A', color: '#166534' }}
                    >
                      View Attachment
                    </Button>
                    {item.attachmentLabel ? (
                      <Typography variant="caption" sx={{ display: 'block', mt: 0.75, color: 'text.secondary' }}>
                        {item.attachmentLabel}
                      </Typography>
                    ) : null}
                  </Box>
                </>
              ) : null}
            </Box>

            {item.resultRows?.length ? (
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 700, color: 'text.primary' }}>
                  View test results
                </Typography>
                <TableContainer
                  sx={{
                    border: '1px solid #D1D5DB',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  <Table size="small">
                    <TableHead>
                      <TableRow sx={{ backgroundColor: '#E5E7EB' }}>
                        <TableCell sx={{ fontWeight: 700, color: '#374151', width: '48%' }}>Test Order</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#374151', width: '24%' }}>Result</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#374151', width: '28%' }}>Reference range</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {item.resultRows.map((row) => (
                        <TableRow key={`${item.requestName}-${row.testOrder}`}>
                          <TableCell sx={{ verticalAlign: 'top' }}>{row.testOrder}</TableCell>
                          <TableCell sx={{ verticalAlign: 'top', ...getResultCellSx(row.severity) }}>{row.result}</TableCell>
                          <TableCell sx={{ verticalAlign: 'top', color: 'text.secondary' }}>{row.referenceRange}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            ) : null}
          </AccordionDetails>
        </Accordion>
      ))}
    </Paper>
  );
}

SummaryResultsCard.propTypes = {
  renderStatusChip: PropTypes.func.isRequired,
  results: PropTypes.arrayOf(PropTypes.shape({
    attachmentLabel: PropTypes.string,
    attachmentUrl: PropTypes.string,
    reportedAt: PropTypes.string.isRequired,
    requestName: PropTypes.string.isRequired,
    requestType: PropTypes.string.isRequired,
    resultSummary: PropTypes.string.isRequired,
    resultRows: PropTypes.arrayOf(PropTypes.shape({
      referenceRange: PropTypes.string.isRequired,
      result: PropTypes.string.isRequired,
      severity: PropTypes.oneOf(['critical', 'warning', 'normal', 'pending']).isRequired,
      testOrder: PropTypes.string.isRequired,
    })),
    status: PropTypes.string.isRequired,
  })).isRequired,
};

export default SummaryResultsCard;