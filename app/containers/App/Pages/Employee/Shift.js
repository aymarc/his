import React, { useMemo, useState } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Snackbar from '@mui/material/Snackbar';
import BlankPage from '../BlankPage';
import EventCalendar from '../../shared/components/ShiftCalendar/EventCalendar';
import EventDetailsPopover from '../../shared/components/ShiftCalendar/EventDetailsPopover';
import EventFormDialog from '../../shared/components/ShiftCalendar/EventFormDialog';
import eventData, {
  shiftEmployeeOptions,
  shiftTypeColorMap,
  shiftTypeOptions,
} from '../../shared/components/ShiftCalendar/eventData';
import 'dan-styles/vendors/react-big-calendar/react-big-calendar.css';

const initialFormValues = {
  shiftType: shiftTypeOptions[0],
  employeeName: shiftEmployeeOptions[0],
  startDate: new Date(),
  endDate: new Date(),
};

function Shift() {
  const [events, setEvents] = useState(eventData);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [anchorPos, setAnchorPos] = useState({ top: 0, left: 0 });
  const [message, setMessage] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState(shiftEmployeeOptions[0]);

  const nextEventId = useMemo(() => Math.max(...events.map((event) => event.id), 0) + 1, [events]);
  const filteredEvents = useMemo(
    () => events.filter((event) => event.employeeName === selectedEmployee),
    [events, selectedEmployee]
  );

  const handleEventClick = (event) => {
    setTimeout(() => {
      const target = document.getElementsByClassName('rbc-selected')[0];
      const bounds = target?.getBoundingClientRect();
      setSelectedEvent(event);
      setDetailsOpen(true);
      setAnchorPos({ top: bounds?.top || 160, left: bounds?.left || 240 });
    }, 200);
  };

  const handleSubmit = (values) => {
    setEvents((current) => current.concat({
      id: nextEventId,
      title: values.shiftType,
      shiftType: values.shiftType,
      employeeName: values.employeeName,
      start: values.startDate,
      end: values.endDate,
      hexColor: shiftTypeColorMap[values.shiftType],
    }));
    setFormOpen(false);
    setMessage('Shift event added.');
  };

  const handleDelete = (event) => {
    setEvents((current) => current.filter((item) => item.id !== event.id));
    setMessage('Shift event removed.');
  };

  const headerActionsContent = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 380 }}>
      <FormControl fullWidth size="small">
        <InputLabel id="shift-employee-filter-label">Employee</InputLabel>
        <Select
          labelId="shift-employee-filter-label"
          id="shift-employee-filter"
          value={selectedEmployee}
          label="Employee"
          onChange={(event) => setSelectedEmployee(event.target.value)}
        >
          {shiftEmployeeOptions.map((employee) => (
            <MenuItem key={employee} value={employee}>{employee}</MenuItem>
          ))}
        </Select>
      </FormControl>
      <Button variant="contained" color="primary" onClick={() => setFormOpen(true)}>
        Add Shift
      </Button>
    </Box>
  );

  return (
    <BlankPage title="Shift" entity="shift" showNewButton={false} showDepartmentFilter={false} showSearchBox={false} headerActionsContent={headerActionsContent}>
      <EventCalendar events={filteredEvents} handleEventClick={handleEventClick} />
      <EventDetailsPopover
        event={selectedEvent}
        anchorEl={detailsOpen}
        anchorPos={anchorPos}
        close={() => setDetailsOpen(false)}
        remove={handleDelete}
      />
      <EventFormDialog
        open={formOpen}
        initialValues={initialFormValues}
        employeeOptions={shiftEmployeeOptions}
        shiftTypeOptions={shiftTypeOptions}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
      />
      <Snackbar open={Boolean(message)} autoHideDuration={3000} onClose={() => setMessage('')}>
        <Alert severity="success" onClose={() => setMessage('')} variant="filled">{message}</Alert>
      </Snackbar>
    </BlankPage>
  );
}

export default Shift;