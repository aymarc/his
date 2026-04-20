import { makeStyles } from 'tss-react/mui';
import { lighten } from '@mui/material/styles';

const useStyles = makeStyles()((theme, _params, classes) => ({
  root: {
    paddingTop: theme.spacing(3),
    paddingBottom: theme.spacing(3),
    boxShadow: theme.shade.light,
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.mode === 'dark' ? theme.palette.primary.dark : '#edf8ef',
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
    [theme.breakpoints.up('sm')]: {
      paddingLeft: theme.spacing(3),
      paddingRight: theme.spacing(3),
    },
    [`&.${classes.noMargin}`]: {
      margin: 0,
    },
  },
  contentCard: {
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(3),
    boxShadow: theme.shade.light,
    borderRadius: theme.rounded.medium,
    backgroundColor: theme.palette.background.paper,
  },
  backRow: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    marginBottom: theme.spacing(2),
    flexWrap: 'wrap',
    [theme.breakpoints.down('sm')]: {
      marginBottom: theme.spacing(1.5),
    },
  },
  backButton: {
    minWidth: 0,
    padding: 0,
    textTransform: 'none',
    fontWeight: 600,
    color: theme.palette.primary.dark,
    justifyContent: 'flex-start',
  },
  backButtonIcon: {
    fontSize: 18,
    marginRight: theme.spacing(1),
  },
  backTrail: {
    fontWeight: 600,
  },
  descBlock: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    [theme.breakpoints.down('md')]: {
      alignItems: 'flex-start',
      flexWrap: 'wrap',
    }
  },
  titleText: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    position: 'relative',
    textTransform: 'capitalize',
    fontSize: 24,
    fontWeight: 400,
    color: theme.palette.mode === 'dark' ? theme.palette.primary.main : theme.palette.primary.dark,
    [theme.breakpoints.down('sm')]: {
      textAlign: 'center',
      fontWeight: 600,
      marginBottom: theme.spacing(1)
    }
  },
  description: {
    maxWidth: 960,
    paddingTop: theme.spacing(0.5),
    [theme.breakpoints.down('sm')]: {
      textAlign: 'center'
    }
  },
  content: {
    padding: theme.spacing(2),
    borderRadius: theme.rounded.medium,
    backgroundColor: theme.palette.background.default,
    [theme.breakpoints.up('lg')]: {
      padding: theme.spacing(3)
    }
  },
  whiteBg: {
    backgroundColor: 'transparent',
    margin: 0,
    padding: 0,
    boxShadow: 'none',
    [`& .${classes.content}`]: {
      backgroundColor: 'transparent',
      padding: 0,
    },
  },
  noMargin: {},
  colorMode: {
    backgroundColor: theme.palette.mode === 'dark' ? theme.palette.primary.dark : theme.palette.primary.main,
    [`& .${classes.title}`]: {
      color: theme.palette.grey[100],
      '&:after': {
        borderBottom: `5px solid ${theme.palette.primary.light}`
      }
    },
    [`& .${classes.description}`]: {
      color: theme.palette.grey[100],
    }
  },
  overflowX: {
    width: '100%',
    overflowX: 'auto',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
    gap: theme.spacing(1.5),
    marginLeft: 'auto',
    [theme.breakpoints.down('md')]: {
      width: '100%',
      marginLeft: 0,
      justifyContent: 'flex-start',
    },
  },
  departmentControl: {
    minWidth: 180,
  },
  searchField: {
    minWidth: 220,
    '& .MuiInputBase-root': {
      alignItems: 'center',
    },
    [theme.breakpoints.down('sm')]: {
      width: '100%',
      minWidth: 0,
    },
  },
  searchInput: {
    alignItems: 'center',
  },
  searchAdornment: {
    height: '100%',
    maxHeight: 'none',
    display: 'flex',
    alignItems: 'center',
    '& .MuiSvgIcon-root': {
      display: 'block',
    },
  },
  newButton: {
    whiteSpace: 'nowrap',
  },
  iconTitle: {
    borderRadius: theme.rounded.small,
    border: theme.palette.mode === 'dark' ? 'none' : `1px solid ${lighten(theme.palette.primary.dark, 0.9)}`,
    boxShadow: `0 2px 15px -5px ${theme.palette.primary.main}`,
    background: theme.palette.mode === 'dark' ? theme.palette.primary.main : lighten(theme.palette.primary.light, 0.5),
    width: 48,
    height: 48,
    textAlign: 'center',
    lineHeight: '44px',
    verticalAlign: 'middle',
    marginRight: theme.spacing(3),
    [theme.breakpoints.down('sm')]: {
      display: 'none'
    },
    '& i': {
      fontSize: 28,
      verticalAlign: 'baseline',
      color: theme.palette.mode === 'dark' ? theme.palette.common.white : theme.palette.primary.main
    }
  }
}));

// TODO jss-to-tss-react codemod: usages of this hook outside of this file will not be converted.
export default useStyles;
