import React from 'react';
import PropTypes from 'prop-types';
import { useFormik } from 'formik';
import * as yup from 'yup';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import useStyles from './taskBoard-jss';

const validationSchema = yup.object({
  title: yup.string().required('Task title is required'),
  employeeId: yup.string().required('Assigned employee is required'),
  expiryDateTime: yup.string().required('Expiry date and time is required'),
});

const tagOptions = [
  'Urgent',
  'Medium Priority',
  'High Priority',
  'Clinical',
  'Non Clinical',
];

function TaskFormDialog({ open, initialValues, employeeOptions, onClose, onSubmit }) {
  const { classes } = useStyles();
  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values, helpers) => {
      onSubmit(values);
      helpers.resetForm({ values: initialValues });
    },
  });

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Add New Task</DialogTitle>
      <form onSubmit={formik.handleSubmit}>
        <DialogContent>
          <TextField
            id="title"
            name="title"
            variant="standard"
            label="Task Title"
            value={formik.values.title}
            onChange={formik.handleChange}
            error={formik.touched.title && Boolean(formik.errors.title)}
            helperText={formik.touched.title && formik.errors.title}
            className={classes.field}
            fullWidth
          />
          <FormControl fullWidth variant="standard" className={classes.field}>
            <InputLabel id="employeeId-label">Assign To</InputLabel>
            <Select
              labelId="employeeId-label"
              id="employeeId"
              name="employeeId"
              value={formik.values.employeeId}
              onChange={formik.handleChange}
              error={formik.touched.employeeId && Boolean(formik.errors.employeeId)}
            >
              {employeeOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            id="expiryDateTime"
            name="expiryDateTime"
            variant="standard"
            label="Expiry Date & Time"
            type="datetime-local"
            value={formik.values.expiryDateTime}
            onChange={formik.handleChange}
            error={formik.touched.expiryDateTime && Boolean(formik.errors.expiryDateTime)}
            helperText={formik.touched.expiryDateTime && formik.errors.expiryDateTime}
            className={classes.field}
            InputLabelProps={{ shrink: true }}
            fullWidth
          />
          <FormControl fullWidth variant="standard" className={classes.field}>
            <InputLabel id="tags-label">Tags</InputLabel>
            <Select
              labelId="tags-label"
              id="tags"
              name="tags"
              multiple
              value={formik.values.tags}
              onChange={formik.handleChange}
              renderValue={(selected) => selected.join(', ')}
            >
              {tagOptions.map((tag) => (
                <MenuItem key={tag} value={tag}>
                  <Checkbox checked={formik.values.tags.includes(tag)} />
                  {tag}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            id="description"
            name="description"
            variant="standard"
            label="Description"
            value={formik.values.description}
            onChange={formik.handleChange}
            multiline
            minRows={3}
            className={classes.field}
            fullWidth
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" color="secondary">Add Task</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

TaskFormDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  initialValues: PropTypes.shape({
    title: PropTypes.string,
    expiryDateTime: PropTypes.string,
    description: PropTypes.string,
    tags: PropTypes.arrayOf(PropTypes.string),
    employeeId: PropTypes.string,
  }).isRequired,
  employeeOptions: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  })).isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

export default TaskFormDialog;