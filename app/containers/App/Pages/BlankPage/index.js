import React from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import { useLocation, useNavigate } from "react-router-dom";
import brand from 'dan-api/dummy/brand';
import { PapperBlock } from 'dan-components';
import { getMenuItemByPath, hospitalDepartmentOptions } from '../../shared/menuItems';

function BlankPage(props) {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    children,
    title: pageTitle,
    icon,
    entity,
    description: pageDescription,
    showNewButton,
    showDepartmentFilter,
    showSearchBox,
    departmentOptions,
    selectedDepartment,
    onDepartmentChange,
    searchValue,
    onSearchChange,
    onNewClick,
    headerActionsContent,
    showBackBreadcrumb,
    backLabel,
    onBackClick,
  } = props;

  const currentMenuItem = getMenuItemByPath(location.pathname);
  const isCreatePage = currentMenuItem?.createLink === location.pathname;
  const pageIcon = icon || currentMenuItem?.icon;
  const resolvedEntity = entity || currentMenuItem?.entity || '';
  const resolvedDescription = pageDescription || currentMenuItem?.description || '';
  const resolvedShowNewButton = isCreatePage ? false : showNewButton ?? currentMenuItem?.showNewButton ?? true;
  const resolvedShowDepartmentFilter = showDepartmentFilter ?? currentMenuItem?.showDepartmentFilter ?? true;
  const resolvedShowSearchBox = showSearchBox ?? currentMenuItem?.showSearchBox ?? true;
  const resolvedDepartmentOptions = departmentOptions || currentMenuItem?.departmentOptions || hospitalDepartmentOptions;
  const resolvedBackLabel = backLabel || currentMenuItem?.name || "Back";
  let resolvedOnNewClick = onNewClick;
  let resolvedOnBackClick = onBackClick;
  const resolvedShowBackBreadcrumb = showBackBreadcrumb ?? isCreatePage;

  if (!resolvedOnNewClick && currentMenuItem?.createLink && !isCreatePage) {
    resolvedOnNewClick = () => navigate(currentMenuItem.createLink);
  }

  if (!resolvedOnBackClick && isCreatePage && currentMenuItem?.link) {
    resolvedOnBackClick = () => navigate(currentMenuItem.link);
  }

  if (isCreatePage) {
    resolvedOnNewClick = undefined;
  }
  const title = `${brand.name} - ${pageTitle}`;
  const description = brand.desc;

  return (
    <div>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="twitter:title" content={title} />
        <meta property="twitter:description" content={description} />
      </Helmet>
      <PapperBlock
        title={pageTitle}
        icon={pageIcon}
        desc={resolvedDescription}
        entity={resolvedEntity}
        showNewButton={resolvedShowNewButton}
        showDepartmentFilter={resolvedShowDepartmentFilter}
        showSearchBox={resolvedShowSearchBox}
        departmentOptions={resolvedDepartmentOptions}
        selectedDepartment={selectedDepartment}
        showBackBreadcrumb={resolvedShowBackBreadcrumb}
        backLabel={resolvedBackLabel}
        onBackClick={resolvedOnBackClick}
        onDepartmentChange={onDepartmentChange}
        searchValue={searchValue}
        onSearchChange={onSearchChange}
        onNewClick={resolvedOnNewClick}
        headerActionsContent={headerActionsContent}
      >
        {children || "Content"}
      </PapperBlock>
    </div>
  );
}

BlankPage.propTypes = {
  children: PropTypes.node,
  departmentOptions: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    }),
  ),
  description: PropTypes.string,
  entity: PropTypes.string,
  headerActionsContent: PropTypes.node,
  icon: PropTypes.string,
  backLabel: PropTypes.string,
  onDepartmentChange: PropTypes.func,
  onBackClick: PropTypes.func,
  onNewClick: PropTypes.func,
  onSearchChange: PropTypes.func,
  searchValue: PropTypes.string,
  selectedDepartment: PropTypes.string,
  showBackBreadcrumb: PropTypes.bool,
  showDepartmentFilter: PropTypes.bool,
  showNewButton: PropTypes.bool,
  showSearchBox: PropTypes.bool,
  title: PropTypes.string,
};

BlankPage.defaultProps = {
  children: null,
  departmentOptions: undefined,
  description: "",
  entity: "",
  headerActionsContent: null,
  icon: "",
  backLabel: undefined,
  onDepartmentChange: () => {},
  onBackClick: undefined,
  onNewClick: undefined,
  onSearchChange: () => {},
  searchValue: "",
  selectedDepartment: "all",
  showBackBreadcrumb: undefined,
  showDepartmentFilter: undefined,
  showNewButton: undefined,
  showSearchBox: undefined,
  title: "Blank Page",
};

export default BlankPage;