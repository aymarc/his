import { makeStyles } from 'tss-react/mui';

const useStyles = makeStyles()((theme) => ({
  table: {
    '& > div': {
      overflow: 'auto',
      borderRadius: theme.rounded.medium,
      boxShadow: theme.shade.light,
      background: theme.palette.background.paper,
    },
    '& table': {
      '& td': {
        wordBreak: 'keep-all',
      },
      [theme.breakpoints.down('lg')]: {
        '& td': {
          height: 60,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        },
      },
    },
  },
}));

export default useStyles;
