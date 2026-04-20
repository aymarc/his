import React, { useState, useEffect } from 'react';
import PropTypes from "prop-types";
import { useSelector, useDispatch } from 'react-redux';
import { GuideSlider } from 'dan-components';
import { toggleAction, openAction } from "dan-redux/modules/ui";
import { useLocation } from 'react-router-dom';
import LeftSidebarLayout from './LeftSidebarLayout';
import useStyles from '../appStyles-jss';

function Dashboard(props) {
  const { classes, cx } = useStyles();
  const [openGuide, setOpenGuide] = useState(false);
  const [appHeight, setAppHeight] = useState(0);

  const dispatch = useDispatch();
  const sidebarOpen = useSelector((state) => state.ui.sidebarOpen);
  const mode = useSelector((state) => state.ui.type);
  const gradient = useSelector((state) => state.ui.gradient);
  const deco = useSelector((state) => state.ui.decoration);
  const bgPosition = useSelector((state) => state.ui.bgPosition);

  const location = useLocation();
  const history = { location };

  useEffect(() => {
    setAppHeight(window.innerHeight + 112);

    const currentPath = location.pathname;
    dispatch(openAction({ initialLocation: currentPath }));

    window.scrollTo(0, 0);
  }, [location]);

  const handleOpenGuide = () => {
    setOpenGuide(true);
  };

  const handleCloseGuide = () => {
    setOpenGuide(false);
  };

  const { changeMode, children, dataMenu, homeLink, pageTitle } = props;
  const titleException = [homeLink, location.pathname];
  const parts = location.pathname.split('/');
  const place = pageTitle || parts[parts.length - 1].replace('-', ' ');

  return (
    <div style={{ minHeight: appHeight }} className={cx(classes.appFrameInner, classes.sideNav, mode === "dark" ? "dark-mode" : "light-mode")}>
      <GuideSlider openGuide={openGuide} closeGuide={handleCloseGuide} />
      <LeftSidebarLayout
        history={history}
        toggleDrawer={() => dispatch(toggleAction())}
        loadTransition={() => {}}
        changeMode={changeMode}
        sidebarOpen={sidebarOpen}
        mode={mode}
        gradient={gradient}
        deco={deco}
        bgPosition={bgPosition}
        place={place}
        titleException={titleException}
        dataMenu={dataMenu}
        homeLink={homeLink}
        handleOpenGuide={handleOpenGuide}
      >
        {children}
      </LeftSidebarLayout>
    </div>
  );
}

Dashboard.propTypes = {
  children: PropTypes.node.isRequired,
  changeMode: PropTypes.func.isRequired,
  dataMenu: PropTypes.array.isRequired,
  homeLink: PropTypes.string.isRequired,
  pageTitle: PropTypes.string,
};

Dashboard.defaultProps = {
  pageTitle: '',
};

export default Dashboard;