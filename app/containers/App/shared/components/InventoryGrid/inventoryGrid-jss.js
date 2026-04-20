import { makeStyles } from 'tss-react/mui';
import { alpha } from '@mui/material/styles';

const useStyles = makeStyles()((theme) => ({
  gridRoot: {
    marginTop: theme.spacing(1),
  },
  card: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    borderRadius: theme.rounded.medium,
    overflow: 'hidden',
    background: alpha(theme.palette.background.paper, 0.9),
    backdropFilter: 'saturate(180%) blur(18px)',
    boxShadow: theme.shade.light,
  },
  media: {
    height: 200,
    backgroundSize: 'cover',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1.25),
    flexGrow: 1,
  },
  topRow: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: theme.spacing(1),
  },
  title: {
    fontWeight: theme.typography.fontWeightBold,
    lineHeight: 1.25,
  },
  priceRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: theme.spacing(1),
  },
  price: {
    fontWeight: theme.typography.fontWeightBold,
  },
  previousPrice: {
    textDecoration: 'line-through',
    color: theme.palette.text.secondary,
  },
  description: {
    color: theme.palette.text.secondary,
    minHeight: 60,
  },
  metaGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: theme.spacing(1),
  },
  metaCard: {
    borderRadius: theme.rounded.medium,
    background: alpha(theme.palette.primary.main, 0.05),
    padding: theme.spacing(1.25),
  },
  metaLabel: {
    color: theme.palette.text.secondary,
    display: 'block',
    marginBottom: theme.spacing(0.5),
  },
  stockChip: {
    fontWeight: theme.typography.fontWeightBold,
  },
  actions: {
    padding: theme.spacing(0, 2, 2),
    display: 'flex',
    justifyContent: 'space-between',
    gap: theme.spacing(1),
  },
  emptyState: {
    padding: theme.spacing(6, 2),
    textAlign: 'center',
    borderRadius: theme.rounded.medium,
    background: alpha(theme.palette.background.paper, 0.8),
    color: theme.palette.text.secondary,
  },
}));

export default useStyles;
