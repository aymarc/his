import React, { Fragment } from 'react';
import PropTypes from "prop-types";

import Typography from '@mui/material/Typography';

import { Header, BreadCrumb } from "dan-components";
import Sidebar from '../components/Sidebar';
import Decoration from '../Decoration';
import useStyles from '../appStyles-jss';

function LeftSidebarLayout(props) {
  const { classes, cx } = useStyles();
  const {
    children,
    toggleDrawer,
    sidebarOpen,
    loadTransition,
    mode,
    gradient,
    deco,
    history,
    bgPosition,
    changeMode,
    place,
    titleException,
    handleOpenGuide,
    dataMenu,
    homeLink,
  } = props;
  const contentPaddingClass = sidebarOpen ? "" : classes.contentPaddingLeft;
  const showPageTitle = !titleException.includes(history.location.pathname);
  const useGradient = false;
  const useHeaderGradient = gradient;

  return (
    <Fragment>
      <Header
        toggleDrawerOpen={toggleDrawer}
        margin={sidebarOpen}
        gradient={useHeaderGradient}
        position="left-sidebar"
        changeMode={changeMode}
        mode={mode}
        title={place}
        history={history}
        dataMenu={dataMenu}
        openGuide={handleOpenGuide}
        showGuideButton={false}
        showSearch={false}
      />
      <Sidebar
        open={sidebarOpen}
        toggleDrawerOpen={toggleDrawer}
        loadTransition={loadTransition}
        dataMenu={dataMenu}
        homeLink={homeLink}
        isLogin={false}
        logoSrc="/images/logo/eleos-clinique.png"
        hideBrandText
        leftSidebar
      />
      <main className={cx(classes.content, contentPaddingClass)} id="mainContent">
        <Decoration mode={mode} gradient={useGradient} decoration={deco} bgPosition={bgPosition} horizontalMenu={false} />
        <section className={cx(classes.mainWrap, classes.sidebarLayout)}>
          {showPageTitle && (
            <div className={classes.pageTitle}>
              <Typography component="h4" className={bgPosition === "header" ? classes.darkTitle : classes.lightTitle} variant="h4">
                {place}
              </Typography>
              <BreadCrumb separator=" / " theme={bgPosition === "header" ? "dark" : "light"} location={history.location} />
            </div>
          )}
          <div>{children}</div>
        </section>
      </main>
    </Fragment>
  );
}

LeftSidebarLayout.propTypes = {
  children: PropTypes.node.isRequired,
  history: PropTypes.object.isRequired,
  toggleDrawer: PropTypes.func.isRequired,
  loadTransition: PropTypes.func.isRequired,
  changeMode: PropTypes.func.isRequired,
  sidebarOpen: PropTypes.bool.isRequired,
  mode: PropTypes.string.isRequired,
  gradient: PropTypes.bool.isRequired,
  deco: PropTypes.bool.isRequired,
  bgPosition: PropTypes.string.isRequired,
  place: PropTypes.string.isRequired,
  titleException: PropTypes.array.isRequired,
  handleOpenGuide: PropTypes.func.isRequired,
  dataMenu: PropTypes.array.isRequired,
  homeLink: PropTypes.string.isRequired,
};

export default LeftSidebarLayout;