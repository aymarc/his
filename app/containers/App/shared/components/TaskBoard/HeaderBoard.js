import React, { useState } from 'react';
import PropTypes from 'prop-types';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import useStyles from './taskBoard-jss';

function HeaderBoard({ title, color, label, id, removeBoard }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const { classes } = useStyles();

  return (
    <div className={classes.headerBoard}>
      <span className={classes.deco} style={{ background: color }} />
      <Typography variant="h5" className={classes.mainTitle}>{title}</Typography>
      <Typography variant="caption" className={classes.labelCaption}>{label}</Typography>
      <div className={classes.headerOpt}>
        <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} size="large">
          <MoreVertIcon />
        </IconButton>
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)} PaperProps={{ style: { width: 200 } }}>
          <MenuItem onClick={() => { removeBoard(id); setAnchorEl(null); }}>Remove</MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>Close</MenuItem>
        </Menu>
      </div>
    </div>
  );
}

HeaderBoard.propTypes = {
  id: PropTypes.string.isRequired,
  removeBoard: PropTypes.func.isRequired,
  title: PropTypes.string,
  label: PropTypes.string,
  color: PropTypes.string,
};

HeaderBoard.defaultProps = {
  title: '',
  label: '',
  color: '#FF5722',
};

export default HeaderBoard;