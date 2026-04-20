import React from 'react';
import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import BlankPage from '../BlankPage';
import VisitNote from './VisitNote';
import VisitSummary from './VisitSummary';

function CurrentVisit({ patientVisitProfile, encounterType, vitalThresholds }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const patientName = searchParams.get('patient') || 'Unknown Patient';
  const visitNumber = searchParams.get('visitNumber') || 'N/A';
  const patientAge = searchParams.get('patientAge') || 'N/A';
  const patientGender = searchParams.get('patientGender') || 'Unknown';
  const mode = searchParams.get('mode') || 'start';
  const visitIsActive = searchParams.get('visitActive') !== 'false';
  const resolvedPatientVisitProfile = patientVisitProfile || searchParams.get('patientVisitProfile') || 'OUT_PATIENT';
  const resolvedEncounterType = encounterType || searchParams.get('encounterType') || 'consultation';
  const visitNoteSummary = location.state?.visitNoteSummary;
  const shouldShowVisitNote = mode === 'start';

  const headerActionsContent = visitIsActive ? (
    <Button variant="contained" color="error" onClick={() => navigate('/app/visit')}>
      End Visit
    </Button>
  ) : null;

  return (
    <BlankPage
      title="Visit"
      description={`Patient: ${patientName}`}
      entity="visit"
      showBackBreadcrumb
      backLabel="Visit"
      onBackClick={() => navigate('/app/visit')}
      showNewButton={false}
      showDepartmentFilter={false}
      showSearchBox={false}
      headerActionsContent={headerActionsContent}
    >
      {shouldShowVisitNote ? (
        <VisitNote patientVisitProfile={resolvedPatientVisitProfile} encounterType={resolvedEncounterType} />
      ) : (
        <VisitSummary
          patientName={patientName}
          patientAge={patientAge}
          patientGender={patientGender}
          patientVisitProfile={resolvedPatientVisitProfile}
          visitNumber={visitNumber}
          vitalThresholds={vitalThresholds}
          visitNoteSummary={visitNoteSummary}
          visitIsActive={visitIsActive}
        />
      )}
    </BlankPage>
  );
}

CurrentVisit.propTypes = {
  encounterType: PropTypes.string,
  patientVisitProfile: PropTypes.string,
  vitalThresholds: PropTypes.object,
};

CurrentVisit.defaultProps = {
  encounterType: undefined,
  patientVisitProfile: undefined,
  vitalThresholds: undefined,
};

export default CurrentVisit;