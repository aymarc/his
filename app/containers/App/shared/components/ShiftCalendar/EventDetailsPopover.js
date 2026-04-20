import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import TodayIcon from '@mui/icons-material/Today';
import useStyles from './calendar-jss';

const ITEM_HEIGHT = 48;

function formatDate(date) {
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
  });
}

function formatTime(date) {
  return date.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function EventDetailsPopover({ anchorEl, anchorPos, event, close, remove }) {
  const { classes } = useStyles();
  const [menuAnchor, setMenuAnchor] = useState(null);

  const handleDelete = () => {
    setMenuAnchor(null);
    remove(event);
    close();
  };

  return (
    <Popover
      open={anchorEl}
      anchorReference="anchorPosition"
      anchorPosition={anchorPos}
      className={classes.eventDetail}
      onClose={close}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      transformOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <IconButton className={classes.moreOpt} onClick={(e) => setMenuAnchor(e.currentTarget)} size="large">
        <MoreVertIcon />
      </IconButton>
      {event && (
        <>
          <Menu
            anchorEl={menuAnchor}
            open={Boolean(menuAnchor)}
            onClose={() => setMenuAnchor(null)}
            PaperProps={{ style: { maxHeight: ITEM_HEIGHT * 4.5, width: 200 } }}
          >
            <MenuItem onClick={handleDelete}>Delete Event</MenuItem>
          </Menu>
          <Typography variant="h5" noWrap style={{ background: `#${event.hexColor}` }} className={classes.eventName}>
            <TodayIcon />
            {event.title}
          </Typography>
          <div className={classes.time}>
            {event.employeeName && (
              <Typography>
                Employee: {event.employeeName}
              </Typography>
            )}
            {event.shiftType && (
              <Typography>
                Shift Type: {event.shiftType}
              </Typography>
            )}
            {(event.employeeName || event.shiftType) && <Divider className={classes.divider} />}
            <Typography>
              Start: {formatDate(event.start)} - {formatTime(event.start)}
            </Typography>
            <Divider className={classes.divider} />
            <Typography>
              End: {formatDate(event.end)} - {formatTime(event.end)}
            </Typography>
          </div>
        </>
      )}
    </Popover>
  );
}

EventDetailsPopover.propTypes = {
  anchorEl: PropTypes.bool.isRequired,
  anchorPos: PropTypes.shape({ top: PropTypes.number, left: PropTypes.number }).isRequired,
  event: PropTypes.object,
  close: PropTypes.func.isRequired,
  remove: PropTypes.func.isRequired,
};

EventDetailsPopover.defaultProps = {
  event: null,
};

export default EventDetailsPopover;