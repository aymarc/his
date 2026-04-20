import React, { useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import Alert from '@mui/material/Alert';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Select from '@mui/material/Select';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useFormik } from 'formik';
import { mapCreateRequestDtoToFormikConfig } from './createRequestDtoFormConfig';

function RequestDtoFormikForm({ formKey, disabled, disabledMessage, externalValues }) {
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const config = useMemo(() => mapCreateRequestDtoToFormikConfig(formKey), [formKey]);
  const [autocompleteOptions, setAutocompleteOptions] = useState({});
  const [autocompleteInputValues, setAutocompleteInputValues] = useState({});
  const [autocompleteLoading, setAutocompleteLoading] = useState({});

  const setAutocompleteFieldOptions = (fieldName, options) => {
    setAutocompleteOptions((current) => ({
      ...current,
      [fieldName]: options,
    }));
  };

  const setAutocompleteFieldLoading = (fieldName, isLoading) => {
    setAutocompleteLoading((current) => ({
      ...current,
      [fieldName]: isLoading,
    }));
  };

  const loadAutocompleteFieldOptions = async (field, inputValue, activeState) => {
    try {
      const options = await field.loadOptions(inputValue);

      if (!activeState.current) {
        return;
      }

      setAutocompleteFieldOptions(field.name, options);
    } catch {
      if (!activeState.current) {
        return;
      }

      setAutocompleteFieldOptions(field.name, []);
    } finally {
      if (activeState.current) {
        setAutocompleteFieldLoading(field.name, false);
      }
    }
  };

  const scheduleAutocompleteFieldLoad = (field, inputValue, activeState) => setTimeout(() => {
    void loadAutocompleteFieldOptions(field, inputValue, activeState);
  }, 250);

  useEffect(() => {
    setAutocompleteOptions({});
    setAutocompleteInputValues({});
    setAutocompleteLoading({});
  }, [formKey]);

  useEffect(() => {
    const autocompleteFields = config.fields.filter((field) => field.type === 'autocomplete');

    if (autocompleteFields.length === 0) {
      return undefined;
    }

    const timeouts = [];
    const activeState = { current: true };

    autocompleteFields.forEach((field) => {
      if (!field.loadOptions) {
        setAutocompleteFieldOptions(field.name, field.options || []);
        return;
      }

      const rawInputValue = autocompleteInputValues[field.name] ?? '';
      const inputValue = rawInputValue.trim();
      const minSearchLength = field.minSearchLength ?? 0;

      if (inputValue.length < minSearchLength) {
        setAutocompleteFieldLoading(field.name, false);
        setAutocompleteFieldOptions(field.name, field.options || []);
        return;
      }

      setAutocompleteFieldLoading(field.name, true);

      const timeoutId = scheduleAutocompleteFieldLoad(field, inputValue, activeState);

      timeouts.push(timeoutId);
    });

    return () => {
      activeState.current = false;
      timeouts.forEach((timeoutId) => clearTimeout(timeoutId));
    };
  }, [autocompleteInputValues, config.fields]);

  const formik = useFormik({
    initialValues: config.initialValues,
    validationSchema: config.validationSchema,
    enableReinitialize: true,
    onSubmit: async (values, helpers) => {
      const payload = {
        ...externalValues,
        ...config.transformValues(values),
      };
      setSubmittedPayload(payload);
      helpers.setSubmitting(false);
    },
  });

  const renderField = (field) => {
    const commonProps = {
      key: field.name,
      fullWidth: true,
      variant: 'standard',
      id: field.name,
      name: field.name,
      label: field.label,
      value: formik.values[field.name],
      onChange: formik.handleChange,
      onBlur: formik.handleBlur,
      disabled,
      error: formik.touched[field.name] && Boolean(formik.errors[field.name]),
      helperText: formik.touched[field.name] && formik.errors[field.name],
    };

    if (field.type === 'select') {
      return (
        <FormControl key={field.name} fullWidth variant="standard">
          <InputLabel id={`${field.name}-label`}>{field.label}</InputLabel>
          <Select
            labelId={`${field.name}-label`}
            id={field.name}
            name={field.name}
            value={formik.values[field.name]}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            disabled={disabled}
            error={formik.touched[field.name] && Boolean(formik.errors[field.name])}
          >
            {field.options.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      );
    }

    if (field.type === 'autocomplete') {
      const fieldOptions = autocompleteOptions[field.name] || field.options || [];
      const selectedValue = formik.values[field.name];
      const selectedOption = fieldOptions.find((option) => option.value === selectedValue)
        || (selectedValue ? { label: selectedValue, value: selectedValue } : null);
      const minSearchLength = field.minSearchLength ?? 0;
      const inputValue = autocompleteInputValues[field.name] ?? selectedOption?.label ?? '';

      return (
        <Autocomplete
          key={field.name}
          options={fieldOptions}
          disabled={disabled}
          loading={Boolean(autocompleteLoading[field.name])}
          value={selectedOption}
          inputValue={inputValue}
          getOptionLabel={(option) => option?.label || ''}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          onChange={(_, option) => {
            formik.setFieldValue(field.name, option?.value || '');
            setAutocompleteInputValues((current) => ({
              ...current,
              [field.name]: option?.label || '',
            }));
          }}
          onInputChange={(_, newInputValue, reason) => {
            setAutocompleteInputValues((current) => ({
              ...current,
              [field.name]: reason === 'reset' ? selectedOption?.label || '' : newInputValue,
            }));

            if (reason === 'clear') {
              formik.setFieldValue(field.name, '');
            }
          }}
          onBlur={() => formik.setFieldTouched(field.name, true)}
          noOptionsText={inputValue.trim().length < minSearchLength ? `Type at least ${minSearchLength} characters` : 'No matching patients'}
          renderInput={(params) => (
            <TextField
              {...params}
              variant="standard"
              id={field.name}
              name={field.name}
              label={field.label}
              error={formik.touched[field.name] && Boolean(formik.errors[field.name])}
              helperText={formik.touched[field.name] && formik.errors[field.name]}
            />
          )}
        />
      );
    }

    if (field.type === 'boolean') {
      return (
        <FormGroup key={field.name}>
          <FormControlLabel
            control={(
              <Switch
                id={field.name}
                name={field.name}
                checked={formik.values[field.name]}
                onChange={formik.handleChange}
                disabled={disabled}
              />
            )}
            label={field.label}
          />
        </FormGroup>
      );
    }

    if (field.type === 'permission') {
      return (
        <FormControlLabel
          key={field.name}
          control={(
            <Checkbox
              id={field.name}
              name={field.name}
              checked={formik.values[field.name] === 1}
              disabled={disabled}
              onChange={(event) => formik.setFieldValue(field.name, event.target.checked ? 1 : 0)}
            />
          )}
          label={field.label}
        />
      );
    }

    const typeMap = {
      email: 'email',
      password: 'password',
      integer: 'number',
      decimal: 'number',
      date: 'date',
      datetime: 'datetime-local',
    };

    return (
      <TextField
        {...commonProps}
        multiline={field.type === 'textarea' || field.type === 'json'}
        rows={field.rows}
        type={typeMap[field.type] || 'text'}
        InputLabelProps={field.type === 'date' || field.type === 'datetime' ? { shrink: true } : undefined}
      />
    );
  };

  const permissionFields = config.fields.filter((field) => field.type === 'permission');
  const standardFields = config.fields.filter((field) => field.type !== 'permission');

  return (
    <Box>
      {disabled && disabledMessage && (
        <Alert severity="info" sx={{ mb: 2 }}>
          {disabledMessage}
        </Alert>
      )}
      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={3}>
          {standardFields.map((field) => (
            <Grid item xs={12} md={field.type === 'textarea' || field.type === 'json' ? 12 : 6} key={field.name}>
              {renderField(field)}
            </Grid>
          ))}
          {permissionFields.length > 0 && (
            <Grid item xs={12}>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="subtitle1" sx={{ mb: 1.5 }}>
                  Permissions
                </Typography>
                <FormGroup row>
                  {permissionFields.map((field) => renderField(field))}
                </FormGroup>
              </Paper>
            </Grid>
          )}
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button type="submit" variant="contained" color="primary" disabled={disabled || formik.isSubmitting}>
                {config.submitLabel}
              </Button>
              <Button type="button" onClick={() => formik.resetForm()} disabled={disabled}>
                Reset
              </Button>
            </Box>
          </Grid>
          {submittedPayload && (
            <Grid item xs={12}>
              <Alert severity="success" sx={{ mb: 2 }}>
                Form payload generated from {config.dtoName}.
              </Alert>
              <Paper variant="outlined" sx={{ p: 2, overflowX: 'auto', backgroundColor: '#f8fbf8' }}>
                <pre style={{ margin: 0 }}>{JSON.stringify(submittedPayload, null, 2)}</pre>
              </Paper>
            </Grid>
          )}
        </Grid>
      </form>
    </Box>
  );
}

RequestDtoFormikForm.propTypes = {
  disabled: PropTypes.bool,
  disabledMessage: PropTypes.string,
  externalValues: PropTypes.object,
  formKey: PropTypes.string.isRequired,
};

RequestDtoFormikForm.defaultProps = {
  disabled: false,
  disabledMessage: '',
  externalValues: {},
};

export default RequestDtoFormikForm;