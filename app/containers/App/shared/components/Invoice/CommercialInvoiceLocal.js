import React, { useReducer } from 'react';
import PropTypes from 'prop-types';
import { makeStyles } from 'tss-react/mui';
import 'dan-styles/vendors/invoice/style.css';

function getDate() {
  let today = new Date();
  let day = today.getDate();
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const month = monthNames[today.getMonth()];
  const year = today.getFullYear();

  if (day < 10) {
    day = `0${day}`;
  }

  return `${month}, ${day} ${year}`;
}

const useStyles = makeStyles()(() => ({
  whitePaper: {
    background: '#FFF',
    color: '#000',
    minWidth: 800,
    border: '1px solid #dedede'
  }
}));

const newDataTemplate = (id) => ({
  id,
  item: `Item_${id}`,
  desc: 'Description',
  price: 0,
  qty: 0,
});

const CommercialInvoiceLocal = React.forwardRef(({ invoice }, ref) => {
  const initialState = {
    header: 'INVOICE',
    address: `${invoice.patientName}\n${invoice.billTo}\n\nPayment Channel: ${invoice.channel}\nCollected By: ${invoice.collectedBy}`,
    title: `HIS Local Hospital\nc/o Billing Office`,
    number: invoice.invoiceNumber,
    date: getDate(),
    paid: 0,
    note: 'Thank you for your payment. Please retain this invoice for your records.',
    dataTable: invoice.lineItems,
  };

  const reducer = (state, action) => {
    const { type, payload } = action;
    switch (type) {
      case 'setHeader':
        return { ...state, header: payload };
      case 'setAddress':
        return { ...state, address: payload };
      case 'setTitle':
        return { ...state, title: payload };
      case 'setNumber':
        return { ...state, number: payload };
      case 'setDate':
        return { ...state, date: payload };
      case 'setPaid':
        return { ...state, paid: payload };
      case 'setNote':
        return { ...state, note: payload };
      case 'setDataTable':
        return { ...state, dataTable: payload };
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  const updateItem = (id, itemAttributes) => {
    const { dataTable } = state;
    const index = dataTable.findIndex((item) => item.id === id);
    if (index === -1) {
      return;
    }
    const data = [
      ...dataTable.slice(0, index),
      { ...dataTable[index], ...itemAttributes },
      ...dataTable.slice(index + 1)
    ];
    dispatch({ type: 'setDataTable', payload: data });
  };

  const getTotal = () => state.dataTable.reduce((sum, item) => sum + (Number(item.price) * Number(item.qty)), 0);

  const handleChange = (name) => (event) => {
    const stateType = `set${name.charAt(0).toUpperCase() + name.slice(1)}`;
    dispatch({ type: stateType, payload: event.target.value });
  };

  const handleChangeTable = (name, id) => (event) => {
    updateItem(id, { [name]: event.target.value });
  };

  const handleAddRow = (event) => {
    event.preventDefault();
    const id = (Date.now() + Math.floor(Math.random() * 999999)).toString(36);
    dispatch({ type: 'setDataTable', payload: [...state.dataTable, newDataTemplate(id)] });
  };

  const handleRemoveRow = (event, target) => {
    event.preventDefault();
    dispatch({ type: 'setDataTable', payload: state.dataTable.filter((item) => item !== target) });
  };

  const { classes } = useStyles();

  return (
    <div className={classes.whitePaper} ref={ref}>
      <div id="page-wrap">
        <textarea id="header" value={state.header} onChange={handleChange('header')} />
        <div id="identity">
          <textarea id="address" value={state.address} onChange={handleChange('address')} />
          <div id="logo">
            <img id="image" src="/images/print_logo.jpg" alt="logo" />
          </div>
        </div>

        <div style={{ clear: 'both' }} />

        <div id="customer">
          <textarea id="customer-title" onChange={handleChange('title')} value={state.title} />
          <table id="meta">
            <tbody>
              <tr>
                <th scope="row" className="meta-head">Invoice #</th>
                <td><textarea onChange={handleChange('number')} value={state.number} /></td>
              </tr>
              <tr>
                <th scope="row" className="meta-head">Date</th>
                <td><textarea onChange={handleChange('date')} value={state.date} /></td>
              </tr>
              <tr>
                <th scope="row" className="meta-head">Amount Due</th>
                <td>
                  <div className="due">${getTotal() - state.paid}</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <table id="items">
          <thead>
            <tr>
              <th>Item</th>
              <th>Description</th>
              <th>Unit Cost</th>
              <th>Quantity</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {state.dataTable.map((data) => (
              <tr className="item-row" key={data.id}>
                <td className="item-name">
                  <div className="delete-wpr">
                    <textarea value={data.item} onChange={handleChangeTable('item', data.id)} />
                    <button type="button" className="delete" onClick={(event) => handleRemoveRow(event, data)} title="Remove row">X</button>
                  </div>
                </td>
                <td className="description">
                  <textarea value={data.desc} onChange={handleChangeTable('desc', data.id)} />
                </td>
                <td>
                  <textarea value={data.price} onChange={handleChangeTable('price', data.id)} />
                </td>
                <td>
                  <textarea value={data.qty} onChange={handleChangeTable('qty', data.id)} />
                </td>
                <td>
                  <span className="price">{Number(data.qty) * Number(data.price)}</span>
                </td>
              </tr>
            ))}
            <tr id="hiderow">
              <td colSpan="5"><button type="button" id="addrow" onClick={handleAddRow} title="Add a row">[+] Add a row</button></td>
            </tr>
            <tr>
              <td colSpan="2" className="blank">&nbsp;</td>
              <td colSpan="2" className="total-line">Subtotal</td>
              <td className="total-value"><div id="subtotal">${getTotal()}.00</div></td>
            </tr>
            <tr>
              <td colSpan="2" className="blank">&nbsp;</td>
              <td colSpan="2" className="total-line">Total</td>
              <td className="total-value"><div id="total">${getTotal()}.00</div></td>
            </tr>
            <tr>
              <td colSpan="2" className="blank">&nbsp;</td>
              <td colSpan="2" className="total-line">Amount Paid</td>
              <td className="total-value"><textarea onChange={handleChange('paid')} value={state.paid} /></td>
            </tr>
            <tr>
              <td colSpan="2" className="blank-last">&nbsp;</td>
              <td colSpan="2" className="total-line balance">Balance Due</td>
              <td className="total-value balance"><div className="due">${getTotal() - state.paid}</div></td>
            </tr>
          </tbody>
        </table>

        <div id="terms">
          <h5>Terms</h5>
          <textarea onChange={handleChange('note')} value={state.note} />
        </div>
      </div>
    </div>
  );
});

CommercialInvoiceLocal.propTypes = {
  invoice: PropTypes.shape({
    billTo: PropTypes.string.isRequired,
    channel: PropTypes.string.isRequired,
    collectedBy: PropTypes.string.isRequired,
    invoiceNumber: PropTypes.string.isRequired,
    lineItems: PropTypes.arrayOf(PropTypes.shape({
      desc: PropTypes.string.isRequired,
      id: PropTypes.string.isRequired,
      item: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
      qty: PropTypes.number.isRequired,
    })).isRequired,
    patientName: PropTypes.string.isRequired,
  }).isRequired,
};

export default CommercialInvoiceLocal;