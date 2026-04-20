import React, { useEffect, useMemo, useState } from 'react';
import Alert from '@mui/material/Alert';
import Autocomplete from '@mui/material/Autocomplete';
import CircularProgress from '@mui/material/CircularProgress';
import TextField from '@mui/material/TextField';
import BlankPage from '../BlankPage';
import RequestDtoFormikForm from '../../shared/forms/RequestDtoFormikForm';
import request from '../../../../utils/request';

function NewVisit() {
  const [issuedRequestOptions, setIssuedRequestOptions] = useState([]);
  const [issuedRequestReference, setIssuedRequestReference] = useState(null);
  const [isLoadingRequests, setIsLoadingRequests] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let isActive = true;

    async function loadIssuedRequests() {
      setIsLoadingRequests(true);
      setLoadError('');

      try {
        const response = await request('/api/orders?OrderStatus=issued&Page=1&PageSize=100');

        if (!isActive) {
          return;
        }

        const options = (response?.items || []).map((order) => ({
          label: `${order.orderNumber} · ${order.orderType}`,
          value: order.id,
          reference: order.orderNumber,
        }));

        setIssuedRequestOptions(options);
      } catch {
        if (!isActive) {
          return;
        }

        setLoadError('Unable to load issued request references right now.');
        setIssuedRequestOptions([]);
      } finally {
        if (isActive) {
          setIsLoadingRequests(false);
        }
      }
    }

    void loadIssuedRequests();

    return () => {
      isActive = false;
    };
  }, []);

  const headerActionsContent = useMemo(() => (
    <>
      <Autocomplete
        options={issuedRequestOptions}
        value={issuedRequestReference}
        loading={isLoadingRequests}
        sx={{ minWidth: 320, width: '100%', maxWidth: 420 }}
        getOptionLabel={(option) => option?.label || ''}
        isOptionEqualToValue={(option, value) => option.value === value.value}
        onChange={(_, option) => setIssuedRequestReference(option)}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Issued Request Reference"
            variant="standard"
            helperText="Select the issued request before filling the visit form"
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <>
                  {isLoadingRequests ? <CircularProgress color="inherit" size={16} /> : null}
                  {params.InputProps.endAdornment}
                </>
              ),
            }}
          />
        )}
      />
      {loadError && (
        <Alert severity="warning" sx={{ width: '100%', maxWidth: 420 }}>
          {loadError}
        </Alert>
      )}
    </>
  ), [isLoadingRequests, issuedRequestOptions, issuedRequestReference, loadError]);

  return (
    <BlankPage
      title="New Visit"
      entity="visit"
      showNewButton={false}
      showDepartmentFilter={false}
      showSearchBox={false}
      headerActionsContent={headerActionsContent}
    >
      <RequestDtoFormikForm
        formKey="createVisitGenericForm"
        disabled={!issuedRequestReference}
        disabledMessage="Select an issued request reference in the title card to enable this form."
        externalValues={{ issuedRequestReference: issuedRequestReference?.reference || '' }}
      />
    </BlankPage>
  );
}

export default NewVisit;