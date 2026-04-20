import React, { createContext, useContext, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import Paper from '@mui/material/Paper';
import { Calendar, Views, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import useStyles from './calendar-jss';

const localizer = momentLocalizer(moment);
const CalendarToolbarContext = createContext({
  activeNavigation: 'TODAY',
  setActiveNavigation: () => {},
});

function Event({ title }) {
  return <span className="eventBlock">{title}</span>;
}

Event.propTypes = {
  title: PropTypes.string.isRequired,
};

function ToolbarButton({ active, children, onClick }) {
  return (
    <button type="button" className={active ? 'rbc-active' : ''} onClick={onClick}>
      {children}
    </button>
  );
}

ToolbarButton.propTypes = {
  active: PropTypes.bool,
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func.isRequired,
};

ToolbarButton.defaultProps = {
  active: false,
};

function CalendarToolbar({ activeNavigation, label, onNavigate, onView, setActiveNavigation, view }) {
  return (
    <div className="rbc-toolbar">
      <span className="rbc-btn-group">
        <ToolbarButton
          active={activeNavigation === 'TODAY'}
          onClick={() => {
            setActiveNavigation('TODAY');
            onNavigate('TODAY');
          }}
        >
          Today
        </ToolbarButton>
        <ToolbarButton
          active={activeNavigation === 'PREV'}
          onClick={() => {
            setActiveNavigation('PREV');
            onNavigate('PREV');
          }}
        >
          Back
        </ToolbarButton>
        <ToolbarButton
          active={activeNavigation === 'NEXT'}
          onClick={() => {
            setActiveNavigation('NEXT');
            onNavigate('NEXT');
          }}
        >
          Next
        </ToolbarButton>
      </span>
      <span className="rbc-toolbar-label">{label}</span>
      <span className="rbc-btn-group">
        <ToolbarButton active={view === Views.MONTH} onClick={() => onView(Views.MONTH)}>Month</ToolbarButton>
        <ToolbarButton active={view === Views.WEEK} onClick={() => onView(Views.WEEK)}>Week</ToolbarButton>
        <ToolbarButton active={view === Views.DAY} onClick={() => onView(Views.DAY)}>Day</ToolbarButton>
        <ToolbarButton active={view === Views.AGENDA} onClick={() => onView(Views.AGENDA)}>Agenda</ToolbarButton>
      </span>
    </div>
  );
}

CalendarToolbar.propTypes = {
  activeNavigation: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
  onView: PropTypes.func.isRequired,
  setActiveNavigation: PropTypes.func.isRequired,
  view: PropTypes.string.isRequired,
};

function CalendarToolbarRenderer(props) {
  const { activeNavigation, setActiveNavigation } = useContext(CalendarToolbarContext);

  return <CalendarToolbar {...props} activeNavigation={activeNavigation} setActiveNavigation={setActiveNavigation} />;
}

CalendarToolbarRenderer.propTypes = {
  label: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
  onView: PropTypes.func.isRequired,
  view: PropTypes.string.isRequired,
};

function EventCalendar({ events, handleEventClick }) {
  const { classes } = useStyles();
  const allViews = [Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA];
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentView, setCurrentView] = useState(Views.MONTH);
  const [activeNavigation, setActiveNavigation] = useState('TODAY');
  const toolbarContextValue = useMemo(
    () => ({ activeNavigation, setActiveNavigation }),
    [activeNavigation]
  );

  const eventStyleGetter = (event) => ({
    style: { backgroundColor: `#${event.hexColor}` }
  });

  return (
    <Paper className={classes.root}>
      <CalendarToolbarContext.Provider value={toolbarContextValue}>
        <Calendar
          localizer={localizer}
          className={classes.calendarWrap}
          selectable
          events={events}
          date={currentDate}
          view={currentView}
          views={allViews}
          step={60}
          showMultiDayTimes
          scrollToTime={new Date(1970, 1, 1, 6)}
          onNavigate={setCurrentDate}
          onView={setCurrentView}
          onSelectEvent={handleEventClick}
          eventPropGetter={eventStyleGetter}
          components={{
            event: Event,
            toolbar: CalendarToolbarRenderer,
          }}
        />
      </CalendarToolbarContext.Provider>
    </Paper>
  );
}

EventCalendar.propTypes = {
  events: PropTypes.arrayOf(PropTypes.object).isRequired,
  handleEventClick: PropTypes.func.isRequired,
};

export default EventCalendar;