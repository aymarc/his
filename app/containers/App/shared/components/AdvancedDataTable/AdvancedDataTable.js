import React from 'react';
import PropTypes from 'prop-types';
import MUIDataTable from 'mui-datatables';
import useStyles from './advancedDataTable-jss';

function AdvancedDataTable({ title, columns, data, options }) {
  const { classes } = useStyles();

  const mergedOptions = {
    filterType: 'dropdown',
    responsive: 'vertical',
    print: true,
    rowsPerPage: 10,
    page: 0,
    selectableRows: 'none',
    downloadOptions: {
      filename: `${title.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}.csv`,
      separator: ',',
    },
    ...options,
  };

  return (
    <div className={classes.table}>
      <MUIDataTable
        title={title}
        data={data}
        columns={columns}
        options={mergedOptions}
      />
    </div>
  );
}

AdvancedDataTable.propTypes = {
  columns: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string.isRequired,
    options: PropTypes.object,
  })).isRequired,
  data: PropTypes.arrayOf(PropTypes.oneOfType([
    PropTypes.array,
    PropTypes.object,
  ])).isRequired,
  options: PropTypes.object,
  title: PropTypes.string.isRequired,
};

AdvancedDataTable.defaultProps = {
  options: {},
};

export default AdvancedDataTable;
