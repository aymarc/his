import React from 'react';
import PropTypes from 'prop-types';
import { useSelector, useDispatch } from 'react-redux';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import Collapse from '@mui/material/Collapse';
import Chip from '@mui/material/Chip';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import { openAction } from 'dan-redux/modules/ui';
import { logoutAction } from '../../../../../redux/modules/auth';
import useStyles from './sidebar-jss';

function MainMenu(props) {
  const { classes, cx } = useStyles();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const open = useSelector((state) => state.ui.subMenuOpen);
  const location = useLocation();

  const hasActiveChild = (item) => {
    if (!Array.isArray(item.child) || item.child.length === 0) {
      return false;
    }

    return item.child.some((child) => {
      if (child.link === location.pathname) {
        return true;
      }

      return hasActiveChild(child);
    });
  };

  const handleTransition = () => {
    const { toggleDrawerOpen, loadTransition } = props;
    toggleDrawerOpen();
    loadTransition(false);
  };

  const handleOpenMenu = (key, keyParent) => {
    dispatch(openAction({ key, keyParent }));
  };

  const handleMenuAction = (item) => {
    if (item.action === 'logout') {
      dispatch(logoutAction());
      navigate('/login');
      return;
    }

    handleTransition();
  };

  const { dataMenu } = props;

  const renderMenuTitle = (item, itemKey) => (
    <ListSubheader disableSticky key={itemKey} component="div" className={classes.title}>
      {item.name}
    </ListSubheader>
  );

  const renderLeafMenuItem = (item, itemKey, paddingLevel) => (
    <ListItem
      key={itemKey}
      button
      sx={{ pl: !paddingLevel && item.icon ? 0 : paddingLevel }}
      className={cx(classes.nested, item.link === '/app' && location.pathname !== '/app' ? 'rootPath' : '')}
      component={item.link ? NavLink : 'li'}
      to={item.link}
      end={item.link === '/' || item.link === '/app'}
      onClick={() => handleMenuAction(item)}
    >
      {!paddingLevel && item.icon && (
        <ListItemIcon className={classes.icon}>
          <i className={item.icon} />
        </ListItemIcon>
      )}
      <Box
        sx={{
          flex: 1,
          pl: paddingLevel,
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <ListItemText classes={{ primary: classes.primary }} inset primary={item.name} />
        {item.badge && <Chip color="primary" label={item.badge} className={classes.badge} />}
      </Box>
    </ListItem>
  );

  const renderHeadMenuItem = (item, itemKey, paddingLevel, isExpanded, isRouteActive, hasChildren) => (
    <div key={itemKey}>
      <ListItem
        button
        component={item.link ? NavLink : 'li'}
        to={item.link}
        end={item.link === '/' || item.link === '/app'}
        sx={{ marginLeft: item.icon ? 0 : paddingLevel }}
        className={cx(
          classes.head,
          item.icon ? classes.iconed : '',
          (isExpanded || isRouteActive) ? classes.opened : '',
          item.link === '/app' && location.pathname !== '/app' ? 'rootPath' : ''
        )}
        onClick={() => {
          if (hasChildren || item.linkParent) {
            handleOpenMenu(item.key, item.keyParent);
            return;
          }

          handleMenuAction(item);
        }}
      >
        {item.icon && (
          <ListItemIcon className={classes.icon}>
            <i className={item.icon} />
          </ListItemIcon>
        )}
        <ListItemText classes={{ primary: classes.primary }} variant="inset" primary={item.name} />
        {hasChildren && !item.linkParent && <span>{isExpanded ? <ExpandLess /> : <ExpandMore />}</span>}
      </ListItem>
      {hasChildren && !item.linkParent && (
        <Collapse component="div" className={classes.nolist} in={isExpanded} timeout="auto" unmountOnExit>
          <List className={classes.dense} component="nav">
            {getMenus(item.child, typeof paddingLevel === 'number' ? paddingLevel + 1 : 3)}
          </List>
        </Collapse>
      )}
    </div>
  );

  const getMenus = (menuArray, paddingLevel) => menuArray.map((item) => {
    const itemKey = item.key || item.link || item.name;
    const isOpen = open.includes(item.key);
    const hasChildArray = Array.isArray(item.child);
    const hasChildren = hasChildArray && item.child.length > 0;
    const isExpanded = isOpen;
    const isRouteActive = hasActiveChild(item) || item.link === location.pathname;
    const useHeadStyle = item.linkParent || hasChildArray || (!paddingLevel && item.icon);

    if (item.title) {
      return renderMenuTitle(item, itemKey);
    }

    if (useHeadStyle) {
      return renderHeadMenuItem(item, itemKey, paddingLevel, isExpanded, isRouteActive, hasChildren);
    }

    return renderLeafMenuItem(item, itemKey, paddingLevel);
  });

  return <div>{getMenus(dataMenu)}</div>;
}

MainMenu.propTypes = {
  toggleDrawerOpen: PropTypes.func.isRequired,
  loadTransition: PropTypes.func.isRequired,
  dataMenu: PropTypes.array.isRequired,
};

export default MainMenu;