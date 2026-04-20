import React from 'react';
import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import useStyles from './papperStyle-jss';

function PapperBlock(props) {
  const { classes, cx } = useStyles();
  const {
    title,
    desc,
    children,
    whiteBg,
    noMargin,
    colorMode,
    overflowX,
    icon,
    entity,
    showNewButton,
    showDepartmentFilter,
    showSearchBox,
    departmentOptions,
    selectedDepartment,
    onDepartmentChange,
    searchValue,
    onSearchChange,
    onNewClick,
    newButtonText,
    searchPlaceholder,
    showBackBreadcrumb,
    backLabel,
    onBackClick,
    headerActionsContent,
  } = props;

  const resolvedEntity = entity || title;
  const resolvedNewButtonText = newButtonText || `Add New ${resolvedEntity}`;
  const resolvedSearchPlaceholder = searchPlaceholder || `Search ${resolvedEntity}`;

  return (
    <div>
      <Paper className={cx(classes.root, noMargin && classes.noMargin, colorMode && classes.colorMode)} elevation={0}>
        {showBackBreadcrumb && (
          <div className={classes.backRow}>
            <Button color="inherit" onClick={onBackClick} className={classes.backButton}>
              <i className={cx('ion-ios-arrow-back', classes.backButtonIcon)} />
              Back to {backLabel}
            </Button>
            <Typography color="text.secondary" className={classes.backTrail}>
              / {title}
            </Typography>
          </div>
        )}
        <div className={classes.descBlock}>
          <span className={classes.iconTitle}>
            <i className={icon} />
          </span>
          <div className={classes.titleText}>
            <Typography variant="h6" component="h2" className={classes.title}>
              {title}
            </Typography>
            <Typography component="p" className={classes.description}>
              {desc}
            </Typography>
          </div>
          {(headerActionsContent || showNewButton || showDepartmentFilter || showSearchBox) && (
            <div className={classes.actions}>
              {headerActionsContent}
              {showDepartmentFilter && (
                <FormControl size="small" className={classes.departmentControl}>
                  <Select
                    displayEmpty
                    value={selectedDepartment}
                    onChange={onDepartmentChange}
                    inputProps={{ 'aria-label': 'Filter by department' }}
                  >
                    {departmentOptions.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}
              {showSearchBox && (
                <TextField
                  size="small"
                  value={searchValue}
                  onChange={onSearchChange}
                  placeholder={resolvedSearchPlaceholder}
                  className={classes.searchField}
                  InputProps={{
                    classes: {
                      adornedStart: classes.searchInput,
                    },
                    startAdornment: (
                      <InputAdornment position="start" className={classes.searchAdornment}>
                        <SearchIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                />
              )}
              {showNewButton && (
                <Button
                  variant="contained"
                  color="primary"
                  onClick={onNewClick}
                  className={classes.newButton}
                  startIcon={<AddIcon />}
                >
                  {resolvedNewButtonText}
                </Button>
              )}
            </div>
          )}
        </div>
      </Paper>
      <Paper className={cx(classes.contentCard, whiteBg && classes.whiteBg, overflowX && classes.overflowX)} elevation={0}>
        <section className={classes.content}>
          {children}
        </section>
      </Paper>
    </div>
  );
}

PapperBlock.propTypes = {

  title: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired,
  icon: PropTypes.string,
  children: PropTypes.node.isRequired,
  whiteBg: PropTypes.bool,
  colorMode: PropTypes.bool,
  noMargin: PropTypes.bool,
  overflowX: PropTypes.bool,
  entity: PropTypes.string,
  showNewButton: PropTypes.bool,
  showDepartmentFilter: PropTypes.bool,
  showSearchBox: PropTypes.bool,
  departmentOptions: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
  })),
  selectedDepartment: PropTypes.string,
  onDepartmentChange: PropTypes.func,
  searchValue: PropTypes.string,
  onSearchChange: PropTypes.func,
  onNewClick: PropTypes.func,
  onBackClick: PropTypes.func,
  backLabel: PropTypes.string,
  headerActionsContent: PropTypes.node,
  newButtonText: PropTypes.string,
  searchPlaceholder: PropTypes.string,
  showBackBreadcrumb: PropTypes.bool,
};

PapperBlock.defaultProps = {
  whiteBg: false,
  noMargin: false,
  colorMode: false,
  overflowX: false,
  icon: 'ion-ios-bookmark-outline',
  entity: '',
  showNewButton: false,
  showDepartmentFilter: false,
  showSearchBox: false,
  departmentOptions: [
    { label: 'All Departments', value: 'all' },
    { label: 'Outpatient', value: 'outpatient' },
    { label: 'Inpatient', value: 'inpatient' },
    { label: 'Laboratory', value: 'laboratory' },
  ],
  selectedDepartment: 'all',
  onDepartmentChange: () => {},
  searchValue: '',
  onSearchChange: () => {},
  onNewClick: () => {},
  onBackClick: () => {},
  backLabel: '',
  headerActionsContent: null,
  newButtonText: '',
  searchPlaceholder: '',
  showBackBreadcrumb: false,
};

export default PapperBlock;
