import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import * as yup from 'yup';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import ArrowForward from '@mui/icons-material/ArrowForward';
import Alert from '@mui/material/Alert';
import { Helmet } from 'react-helmet';
import brand from 'dan-api/dummy/brand';
import useStyles from 'dan-components/Forms/user-jss';
import { loginSuccessAction } from '../../../../redux/modules/auth';
import { demoCredentials, isDemoAccountValid } from '../../shared/auth';

const validationSchema = yup.object({
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().required('Password is required'),
});

function Login() {
  const { classes, cx } = useStyles();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const deco = useSelector((state) => state.ui.decoration);

  const formik = useFormik({
    initialValues: {
      email: demoCredentials.email,
      password: demoCredentials.password,
    },
    validationSchema,
    onSubmit: async (values, helpers) => {
      helpers.setSubmitting(true);
      setSubmitError('');

      const isValid = isDemoAccountValid(values.email, values.password);

      if (!isValid) {
        setSubmitError('Use the demo account credentials shown in the form.');
        helpers.setSubmitting(false);
        return;
      }

      dispatch(loginSuccessAction());
      navigate('/', { replace: true });
    },
  });

  const handleClickShowPassword = () => {
    setShowPassword((currentValue) => !currentValue);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const title = `${brand.name} - Login`;
  const description = brand.desc;

  return (
    <div
      className={classes.root}
      style={{
        minHeight: '100vh',
        backgroundColor: '#dcefe1',
        backgroundImage: 'linear-gradient(135deg, rgba(209, 234, 216, 0.62) 0%, rgba(229, 244, 233, 0.52) 48%, rgba(255, 255, 255, 0.68) 100%), url(/images/screen/medical-white-bg.svg)',
        backgroundSize: 'cover, cover',
        backgroundPosition: 'center, center',
        backgroundRepeat: 'no-repeat, no-repeat',
      }}
    >
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="twitter:title" content={title} />
        <meta property="twitter:description" content={description} />
      </Helmet>
      <div className={classes.container} style={{ minHeight: '100vh', padding: 5 }}>
        <div className={classes.userFormWrap} style={{ width: '100%', maxWidth: 500 }}>
          <Paper
            className={cx(classes.paperWrap, deco && classes.petal)}
            sx={{
              width: '100%',
              maxWidth: 500,
              p: '5px',
              backgroundColor: 'rgba(255,255,255,0.94)',
              backdropFilter: 'blur(6px)',
            }}
          >
            <div className={classes.topBar}>
              <NavLink to="/login" className={classes.brand}>
                <img src="/images/logo/eleos-clinique.png" alt={brand.name} />
                <span>Eleos Clinique</span>
              </NavLink>
            </div>
            <Typography variant="h4" className={classes.title} gutterBottom>
              Sign In
            </Typography>
            <Typography variant="caption" className={classes.subtitle} gutterBottom align="center">
              Sign in with the demo account to access the root application.
            </Typography>
            <section className={classes.formWrap} style={{ width: '100%', padding: 5 }}>
              <form onSubmit={formik.handleSubmit} style={{ width: '100%' }}>
                {submitError && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {submitError}
                  </Alert>
                )}
                <div>
                  <FormControl variant="standard" className={classes.formControl}>
                    <TextField
                      id="email"
                      name="email"
                      label="Your Email"
                      variant="standard"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      error={formik.touched.email && Boolean(formik.errors.email)}
                      helperText={formik.touched.email && formik.errors.email}
                      className={classes.field}
                    />
                  </FormControl>
                </div>
                <div>
                  <FormControl variant="standard" className={classes.formControl}>
                    <TextField
                      id="password"
                      name="password"
                      label="Your Password"
                      type={showPassword ? 'text' : 'password'}
                      variant="standard"
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      error={formik.touched.password && Boolean(formik.errors.password)}
                      helperText={formik.touched.password && formik.errors.password}
                      className={classes.field}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label="Toggle password visibility"
                              onClick={handleClickShowPassword}
                              onMouseDown={handleMouseDownPassword}
                              size="large"
                            >
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                  </FormControl>
                </div>
                <div className={classes.optArea}>
                  <span />
                  <Button size="small" component={NavLink} to="/forgot-password" className={classes.buttonLink}>
                    Forgot Password
                  </Button>
                </div>
                <div className={classes.btnArea}>
                  <Button variant="contained" color="primary" size="large" type="submit" disabled={formik.isSubmitting} sx={{ width: '100%' }}>
                    Continue
                    <ArrowForward className={cx(classes.rightIcon, classes.iconSmall)} />
                  </Button>
                </div>
              </form>
            </section>
          </Paper>
        </div>
      </div>
    </div>
  );
}

export default Login;