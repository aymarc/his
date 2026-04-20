import React from 'react';
import PropTypes from 'prop-types';
import { useFormik } from 'formik';
import * as yup from 'yup';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import { MobileDatePicker } from '@mui/x-date-pickers/MobileDatePicker';
import useStyles from './calendar-jss';

const validationSchema = yup.object({
  shiftType: yup.string().required('Shift type is required'),
  employeeName: yup.string().required('Employee is required'),
});

function DatePickerField({ label, value, onChange }) {
  return (
    <LocalizationProvider dateAdapter={AdapterMoment}>
      <MobileDatePicker
        label={label}
        inputFormat="DD/MM/YYYY"
        value={value || new Date()}
        onChange={onChange}
        renderInput={(params) => <TextField {...params} variant="standard" fullWidth />}
      />
    </LocalizationProvider>
  );
}

DatePickerField.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.any.isRequired,
  onChange: PropTypes.func.isRequired,
};

function EventFormDialog({ open, initialValues, employeeOptions, shiftTypeOptions, onClose, onSubmit }) {
  const { classes } = useStyles();
  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      onSubmit(values);
      formik.resetForm({ values: initialValues });
    },
  });

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Add New Event</DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent>
          <FormControl fullWidth variant="standard" className={classes.field}>
            <InputLabel id="shiftType-label">Shift Type</InputLabel>
            <Select
              labelId="shiftType-label"
              id="shiftType"
              name="shiftType"
              value={formik.values.shiftType}
              onChange={formik.handleChange}
              error={formik.touched.shiftType && Boolean(formik.errors.shiftType)}
            >
              {shiftTypeOptions.map((shiftType) => (
                <MenuItem key={shiftType} value={shiftType}>{shiftType}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth variant="standard" className={classes.field}>
            <InputLabel id="employeeName-label">Employee</InputLabel>
            <Select
              labelId="employeeName-label"
              id="employeeName"
              name="employeeName"
              value={formik.values.employeeName}
              onChange={formik.handleChange}
              error={formik.touched.employeeName && Boolean(formik.errors.employeeName)}
            >
              {employeeOptions.map((employee) => (
                <MenuItem key={employee} value={employee}>{employee}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <DatePickerField
            label="Start Date"
            value={formik.values.startDate}
            onChange={(value) => formik.setFieldValue('startDate', value ? value.toDate() : new Date())}
          />
          <div className={classes.field} />
          <DatePickerField
            label="End Date"
            value={formik.values.endDate}
            onChange={(value) => formik.setFieldValue('endDate', value ? value.toDate() : new Date())}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" color="secondary">Submit</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

EventFormDialog.propTypes = {
  employeeOptions: PropTypes.arrayOf(PropTypes.string).isRequired,
  open: PropTypes.bool.isRequired,
  initialValues: PropTypes.object.isRequired,
  shiftTypeOptions: PropTypes.arrayOf(PropTypes.string).isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

export default EventFormDialog;