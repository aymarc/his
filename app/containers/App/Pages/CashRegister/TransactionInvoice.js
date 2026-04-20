import React, { useMemo, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { makeStyles } from 'tss-react/mui';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import PrintIcon from '@mui/icons-material/Print';
import ReactToPrint from 'react-to-print';
import { useNavigate, useParams } from 'react-router-dom';
import brand from 'dan-api/dummy/brand';
import BlankPage from '../BlankPage';
import CommercialInvoiceLocal from '../../shared/components/Invoice/CommercialInvoiceLocal';
import { transactionRows } from '../../shared/components/AdvancedDataTable/tableConfigs';

const useStyles = makeStyles()((theme) => ({
  button: {
    margin: theme.spacing(1),
    marginBottom: theme.spacing(3),
  },
  extendedIcon: {
    marginRight: theme.spacing(1),
  },
  btnArea: {
    textAlign: 'center'
  },
  wrapper: {
    width: '100%',
    overflow: 'auto'
  }
}));

function TransactionInvoice() {
  const { classes } = useStyles();
  const componentRef = useRef(null);
  const navigate = useNavigate();
  const { transactionId } = useParams();
  const invoice = useMemo(
    () => transactionRows.find((item) => item.txnId === transactionId),
    [transactionId]
  );

  const title = `${brand.name} - Transaction Invoice`;
  const description = brand.desc;

  if (!invoice) {
    return (
      <BlankPage
        title="Invoice"
        entity="invoice"
        showBackBreadcrumb
        backLabel="Transactions"
        onBackClick={() => navigate('/app/transactions')}
        showNewButton={false}
        showDepartmentFilter={false}
        showSearchBox={false}
      >
        <Paper sx={{ p: 3 }}>
          <strong>Invoice not found.</strong>
        </Paper>
      </BlankPage>
    );
  }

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
      <BlankPage
        title="Invoice"
        description={`${invoice.txnId} · ${invoice.patientName}`}
        entity="invoice"
        showBackBreadcrumb
        backLabel="Transactions"
        onBackClick={() => navigate('/app/transactions')}
        showNewButton={false}
        showDepartmentFilter={false}
        showSearchBox={false}
      >
        <div className={classes.btnArea}>
          <ReactToPrint
            trigger={() => (
              <Button className={classes.button} size="small" variant="contained" color="secondary">
                <PrintIcon className={classes.extendedIcon} />
                Print this out!
              </Button>
            )}
            content={() => componentRef.current}
          />
        </div>
        <section className={classes.wrapper}>
          <CommercialInvoiceLocal invoice={invoice} ref={(element) => { componentRef.current = element; }} />
        </section>
      </BlankPage>
    </div>
  );
}

export default TransactionInvoice;