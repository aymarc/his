import React from 'react';
import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Rating from '@mui/material/Rating';
import Typography from '@mui/material/Typography';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import useStyles from './inventoryGrid-jss';

function getStockState(quantity, reorderLevel) {
  if (quantity <= reorderLevel) {
    return {
      label: 'Low Stock',
      color: 'warning',
    };
  }

  return {
    label: 'Available',
    color: 'success',
  };
}

function InventoryGrid({ items }) {
  const { classes } = useStyles();

  if (items.length === 0) {
    return (
      <div className={classes.emptyState}>
        <Typography variant="h6" gutterBottom>No products match the current filter.</Typography>
        <Typography variant="body2">Try a different search term or category.</Typography>
      </div>
    );
  }

  return (
    <Grid container spacing={3} className={classes.gridRoot}>
      {items.map((item) => {
        const stockState = getStockState(item.quantity, item.reorderLevel);

        return (
          <Grid item md={4} sm={6} xs={12} key={item.id}>
            <Card className={classes.card}>
              <CardMedia image={item.image} title={item.name} className={classes.media} />
              <CardContent className={classes.content}>
                <div className={classes.topRow}>
                  <Typography variant="h6" className={classes.title}>{item.name}</Typography>
                  <Chip label={item.category} size="small" />
                </div>
                <Rating value={item.rating} precision={0.5} readOnly size="small" />
                <div className={classes.priceRow}>
                  <Typography variant="h6" className={classes.price}>${item.price.toFixed(2)}</Typography>
                  <Typography variant="body2" className={classes.previousPrice}>${item.previousPrice.toFixed(2)}</Typography>
                </div>
                <Typography variant="body2" className={classes.description}>{item.description}</Typography>
                <div className={classes.metaGrid}>
                  <div className={classes.metaCard}>
                    <Typography variant="caption" className={classes.metaLabel}>Unit</Typography>
                    <Typography variant="body2">{item.unit}</Typography>
                  </div>
                  <div className={classes.metaCard}>
                    <Typography variant="caption" className={classes.metaLabel}>On Hand</Typography>
                    <Typography variant="body2">{item.quantity} units</Typography>
                  </div>
                </div>
                <Chip label={stockState.label} color={stockState.color} className={classes.stockChip} />
              </CardContent>
              <CardActions className={classes.actions}>
                <Button variant="outlined" startIcon={<Inventory2OutlinedIcon />}>View Item</Button>
                <Button variant="contained" color="primary" startIcon={<LocalShippingOutlinedIcon />}>Reorder</Button>
              </CardActions>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}

InventoryGrid.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    previousPrice: PropTypes.number.isRequired,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
    rating: PropTypes.number.isRequired,
    reorderLevel: PropTypes.number.isRequired,
    unit: PropTypes.string.isRequired,
  })).isRequired,
};

export default InventoryGrid;
