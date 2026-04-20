import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

import { NavLink } from 'react-router-dom';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Avatar from '@mui/material/Avatar';
import brand from 'dan-api/dummy/brand';
import dummy from 'dan-api/dummy/dummyContents';
import logo from 'dan-images/logo.svg';
import MainMenu from './MainMenu';
import useStyles from './sidebar-jss';

function SidebarContent(props) {
  const { classes, cx } = useStyles();
  const [transform, setTransform] = useState(0);

  const handleScroll = (event) => {
    const scroll = event.target.scrollTop;
    setTransform(scroll);
  };

  useEffect(() => {
    const mainContent = document.getElementById('sidebar');
    mainContent.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const {
    turnDarker,
    drawerPaper,
    toggleDrawerOpen,
    loadTransition,
    leftSidebar,
    dataMenu,
    homeLink,
    status,
    anchorEl,
    openMenuStatus,
    closeMenuStatus,
    changeStatus,
    isLogin,
    logoSrc,
    hideBrandText,
  } = props;
  const brandLogo = logoSrc || logo;
  const drawerPaperClass = drawerPaper ? '' : classes.drawerPaperClose;
  const sidebarGradient = 'linear-gradient(180deg, #eaf9ec 0%, #f6fdf7 38%, #ffffff 100%)';

  const setStatus = (statusValue) => {
    switch (statusValue) {
      case 'online':
        return classes.online;
      case 'idle':
        return classes.idle;
      case 'bussy':
        return classes.bussy;
      default:
        return classes.offline;
    }
  };

  return (
    <div
      className={cx(classes.drawerInner, drawerPaperClass)}
      style={{
        background: sidebarGradient,
        backgroundAttachment: 'fixed',
      }}
    >
      <div className={classes.drawerHeader}>
        <NavLink to={homeLink} className={cx(classes.brand, classes.brandBar, hideBrandText && classes.brandLogoOnly, turnDarker && classes.darker)}>
          <img src={brandLogo} alt={brand.name} />
          {!hideBrandText && brand.name}
        </NavLink>
        {isLogin && (
          <div className={cx(classes.profile, classes.user)} style={{ opacity: 1 - transform / 100, marginTop: transform * -0.3 }}>
            <Avatar alt={dummy.user.name} src={dummy.user.avatar} className={cx(classes.avatar, classes.bigAvatar)} />
            <div>
              <h4>{dummy.user.name}</h4>
              <Button size="small" onClick={openMenuStatus}>
                <i className={cx(classes.dotStatus, setStatus(status))} />
                {status}
              </Button>
              <Menu id="status-menu" anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={closeMenuStatus} className={classes.statusMenu}>
                <MenuItem onClick={() => changeStatus('online')}>
                  <i className={cx(classes.dotStatus, classes.online)} />{' '}
                  Online
                </MenuItem>
                <MenuItem onClick={() => changeStatus('idle')}>
                  <i className={cx(classes.dotStatus, classes.idle)} />{' '}
                  Idle
                </MenuItem>
                <MenuItem onClick={() => changeStatus('bussy')}>
                  <i className={cx(classes.dotStatus, classes.bussy)} />{' '}
                  Bussy
                </MenuItem>
                <MenuItem onClick={() => changeStatus('offline')}>
                  <i className={cx(classes.dotStatus, classes.offline)} />{' '}
                  Offline
                </MenuItem>
              </Menu>
            </div>
          </div>
        )}
      </div>
      <div id="sidebar" className={cx(classes.menuContainer, leftSidebar && classes.rounded, isLogin && classes.withProfile)}>
        <MainMenu loadTransition={loadTransition} dataMenu={dataMenu} toggleDrawerOpen={toggleDrawerOpen} />
      </div>
    </div>
  );
}

SidebarContent.propTypes = {
  drawerPaper: PropTypes.bool.isRequired,
  turnDarker: PropTypes.bool,
  toggleDrawerOpen: PropTypes.func,
  loadTransition: PropTypes.func,
  leftSidebar: PropTypes.bool.isRequired,
  dataMenu: PropTypes.array.isRequired,
  homeLink: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  anchorEl: PropTypes.object,
  openMenuStatus: PropTypes.func.isRequired,
  closeMenuStatus: PropTypes.func.isRequired,
  changeStatus: PropTypes.func.isRequired,
  isLogin: PropTypes.bool,
  logoSrc: PropTypes.string,
  hideBrandText: PropTypes.bool,
};

SidebarContent.defaultProps = {
  turnDarker: false,
  toggleDrawerOpen: () => {},
  loadTransition: () => {},
  anchorEl: null,
  isLogin: true,
  logoSrc: '',
  hideBrandText: false,
};

export default SidebarContent;