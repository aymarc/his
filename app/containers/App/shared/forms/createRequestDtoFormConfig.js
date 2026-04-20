import * as yup from 'yup';
import request from '../../../../utils/request';

const userTypeOptions = [
  'SysAdmin',
  'Admin',
  'MedicalRecordsOfficer',
  'Nurse',
  'Doctor',
  'Pharmacist',
  'LabTechnician',
  'HrOfficer',
  'HrManager',
  'HrAssistant',
  'Cashier',
  'SchedulingOfficer',
  'Receptionist',
  'Accountant',
  'Patient',
  'PatientAid',
  'PatientVisitor',
  'SecurityOfficer',
].map((value) => ({ label: value, value }));

const yesNoPermissionOptions = [
  'Create',
  'Read',
  'Modify',
  'Remove',
  'CreateAll',
  'ReadAll',
  'ModifyAll',
  'RemoveAll',
  'Export',
];

async function loadPatientLookupOptions(searchTerm) {
  const query = searchTerm.trim();

  if (!query) {
    return [];
  }

  const response = await request(`/api/patients?Search=${encodeURIComponent(query)}&Page=1&PageSize=10`);

  return (response?.patients || []).map((patient) => {
    const fullName = [patient.firstName, patient.lastName].filter(Boolean).join(' ').trim();
    const mrn = patient.medicalRecordNumber || patient.mrn;
    const label = mrn ? `${fullName} (${mrn})` : fullName;

    return {
      label,
      value: fullName || label,
    };
  });
}

const dtoDefinitions = {
  createVisitGenericForm: {
    dtoName: 'GenericVisitForm',
    submitLabel: 'Create Visit',
    fields: [
      {
        name: 'patientName',
        label: 'Patient Name',
        type: 'autocomplete',
        required: true,
        options: [],
        minSearchLength: 2,
        loadOptions: loadPatientLookupOptions,
      },
      { name: 'tempOc', label: 'Temperature (°C)', type: 'decimal', required: true },
      { name: 'bloodPressure', label: 'BP', type: 'text', required: true },
      { name: 'oxygenSaturation', label: 'Oxygen Saturation (%)', type: 'decimal', required: true },
      { name: 'weightKg', label: 'Weight(kg)', type: 'decimal', required: true },
      { name: 'heightCm', label: 'height(cm)', type: 'decimal', required: true },
      { name: 'nurseContent', label: 'Nurse Content', type: 'textarea', rows: 4 },
      {
        name: 'status',
        label: 'Status',
        type: 'select',
        required: true,
        options: [
          { label: 'Waiting', value: 'waiting' },
          { label: 'In Progress', value: 'in_progress' },
          { label: 'Completed', value: 'completed' },
          { label: 'Urgent', value: 'urgent' },
        ],
      },
    ],
  },
  registerPatientRequestDto: {
    dtoName: 'RegisterPatientRequestDto',
    submitLabel: 'Create Patient',
    fields: [
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'password', label: 'Password', type: 'password', required: true, min: 8 },
      { name: 'username', label: 'Username', type: 'text', required: true },
      { name: 'phone', label: 'Phone', type: 'text' },
    //   { name: 'organizationId', label: 'Organization ID', type: 'guid' },
      { name: 'firstName', label: 'First Name', type: 'text', required: true },
      { name: 'lastName', label: 'Last Name', type: 'text', required: true },
      { name: 'dateOfBirth', label: 'Date of Birth', type: 'datetime' },
      { name: 'bloodGroup', label: 'Blood Group', type: 'text' },
      { name: 'nationalId', label: 'National ID', type: 'text' },
      { name: 'occupation', label: 'Occupation', type: 'text' },
      { name: 'address', label: 'Address', type: 'textarea', rows: 3 },
      { name: 'emergencyContactName', label: 'Emergency Contact Name', type: 'text' },
      { name: 'emergencyContactPhone', label: 'Emergency Contact Phone', type: 'text' },
      { name: 'emergencyRelation', label: 'Emergency Relation', type: 'text' },
      { name: 'insuranceProvider', label: 'Insurance Provider', type: 'text' },
      { name: 'insurancePolicyNumber', label: 'Insurance Policy Number', type: 'text' },
      { name: 'policyExpiryDate', label: 'Policy Expiry Date', type: 'datetime' },
      { name: 'allergies', label: 'Allergies', type: 'textarea', rows: 3 },
      { name: 'chronicConditions', label: 'Chronic Conditions', type: 'textarea', rows: 3 },
      { name: 'habits', label: 'Habits', type: 'textarea', rows: 3 },
    ],
  },
  createConsentTypeDto: {
    dtoName: 'CreateConsentTypeDto',
    submitLabel: 'Create Form',
    fields: [
      { name: 'consentCode', label: 'Consent Code', type: 'text', required: true },
      { name: 'consentName', label: 'Consent Name', type: 'text', required: true },
      { name: 'consentCategory', label: 'Consent Category', type: 'text', required: true },
      { name: 'consentDescription', label: 'Consent Description', type: 'textarea', rows: 4 },
      { name: 'requiredByLaw', label: 'Required By Law', type: 'boolean' },
    ],
  },
  createInventoryDto: {
    dtoName: 'CreateInventoryDto',
    submitLabel: 'Create Inventory',
    fields: [
      { name: 'medicationId', label: 'Medication ID', type: 'guid', required: true },
      { name: 'lotNumber', label: 'Lot Number', type: 'text' },
      { name: 'expiryDate', label: 'Expiry Date', type: 'date' },
      { name: 'quantityOnHand', label: 'Quantity On Hand', type: 'integer', required: true },
      { name: 'locationId', label: 'Location ID', type: 'guid' },
      { name: 'reorderThreshold', label: 'Reorder Threshold', type: 'integer', required: true },
    ],
  },
  createOrderDto: {
    dtoName: 'CreateOrderDto',
    submitLabel: 'Create Request',
    fields: [
      { name: 'patientId', label: 'Patient ID', type: 'guid', required: true },
      { name: 'encounterId', label: 'Encounter ID', type: 'guid' },
      { name: 'orderType', label: 'Order Type', type: 'text', required: true },
      { name: 'cashierId', label: 'Cashier ID', type: 'guid' },
      { name: 'totalAmount', label: 'Total Amount', type: 'decimal', required: true },
      { name: 'discountAmount', label: 'Discount Amount', type: 'decimal', required: true },
      { name: 'discountReason', label: 'Discount Reason', type: 'text' },
      { name: 'exemptionApprovedBy', label: 'Exemption Approved By', type: 'guid' },
      { name: 'exemptionReason', label: 'Exemption Reason', type: 'textarea', rows: 3 },
      {
        name: 'items',
        label: 'Items JSON',
        type: 'json',
        required: true,
        rows: 8,
        initialValue: '[\n  {\n    "itemType": "service",\n    "itemId": null,\n    "itemCode": "SVC-001",\n    "itemName": "Consultation",\n    "quantity": 1,\n    "unitPrice": 50,\n    "discountAmount": 0,\n    "notes": ""\n  }\n]',
      },
    ],
  },
  createEmployeeAccountRequestDto: {
    dtoName: 'CreateEmployeeAccountRequestDto',
    submitLabel: 'Create Employee',
    fields: [
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'password', label: 'Password', type: 'password', required: true, min: 8 },
      { name: 'username', label: 'Username', type: 'text', required: true },
      { name: 'employeeId', label: 'Employee ID', type: 'guid', required: true },
      { name: 'phone', label: 'Phone', type: 'text' },
      { name: 'role', label: 'Role', type: 'select', required: true, options: userTypeOptions },
    //   { name: 'organizationId', label: 'Organization ID', type: 'guid' },
      { name: 'branchId', label: 'Branch ID', type: 'guid' },
    ],
  },
  createPayPeriodDto: {
    dtoName: 'CreatePayPeriodDto',
    submitLabel: 'Create Payroll Record',
    fields: [
      { name: 'periodCode', label: 'Period Code', type: 'text', required: true },
      { name: 'periodType', label: 'Period Type', type: 'text', required: true },
      { name: 'startDate', label: 'Start Date', type: 'date', required: true },
      { name: 'endDate', label: 'End Date', type: 'date', required: true },
      { name: 'paymentDate', label: 'Payment Date', type: 'date', required: true },
    ],
  },
  createPermissionDto: {
    dtoName: 'CreatePermissionDto',
    submitLabel: 'Create Access Rule',
    fields: [
      { name: 'roleId', label: 'Role ID', type: 'guid', required: true },
      { name: 'moduleId', label: 'Module ID', type: 'guid', required: true },
      ...yesNoPermissionOptions.map((name) => ({
        name: name.charAt(0).toLowerCase() + name.slice(1),
        label: name.replaceAll(/([A-Z])/g, ' $1').trim(),
        type: 'permission',
      })),
    ],
  },
};

function buildInitialValue(field) {
  if (field.initialValue !== undefined) {
    return field.initialValue;
  }

  switch (field.type) {
    case 'boolean':
      return false;
    case 'permission':
      return 0;
    case 'select':
    case 'autocomplete':
      return field.options?.[0]?.value || '';
    default:
      return '';
  }
}

function buildFieldSchema(field) {
  let schema;

  switch (field.type) {
    case 'email':
      schema = yup.string().email('Enter a valid email');
      break;
    case 'password':
      schema = yup.string();
      if (field.min) {
        schema = schema.min(field.min, `Must be at least ${field.min} characters`);
      }
      break;
    case 'guid':
      schema = yup.string().test('guid', 'Enter a valid GUID', (value) => {
        if (!value) {
          return !field.required;
        }

        return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
      });
      break;
    case 'integer':
      schema = yup.number().integer('Enter a whole number').typeError('Enter a valid number');
      break;
    case 'decimal':
      schema = yup.number().typeError('Enter a valid amount');
      break;
    case 'boolean':
      schema = yup.boolean();
      break;
    case 'permission':
      schema = yup.number().oneOf([0, 1]);
      break;
    case 'json':
      schema = yup.string().test('json', 'Enter valid JSON', (value) => {
        if (!value) {
          return !field.required;
        }

        try {
          JSON.parse(value);
          return true;
        } catch {
          return false;
        }
      });
      break;
    default:
      schema = yup.string();
      break;
  }

  if (field.required) {
    if (field.type === 'boolean' || field.type === 'permission') {
      return schema;
    }

    return schema.required(`${field.label} is required`);
  }

  return schema.nullable();
}

function normalizeFieldValue(field, value) {
  if (value === '') {
    if (field.required && (field.type === 'text' || field.type === 'email' || field.type === 'password' || field.type === 'textarea' || field.type === 'select' || field.type === 'autocomplete')) {
      return value;
    }

    return null;
  }

  switch (field.type) {
    case 'integer':
      return Number.parseInt(value, 10);
    case 'decimal':
      return Number.parseFloat(value);
    case 'json':
      return JSON.parse(value);
    case 'permission':
      return Number(value);
    default:
      return value;
  }
}

export function mapCreateRequestDtoToFormikConfig(formKey) {
  const definition = dtoDefinitions[formKey];

  if (!definition) {
    throw new Error(`Unknown create RequestDTO form key: ${formKey}`);
  }

  const initialValues = definition.fields.reduce((accumulator, field) => ({
    ...accumulator,
    [field.name]: buildInitialValue(field),
  }), {});

  const validationSchema = yup.object(
    definition.fields.reduce((accumulator, field) => ({
      ...accumulator,
      [field.name]: buildFieldSchema(field),
    }), {})
  );

  const transformValues = (values) => definition.fields.reduce((accumulator, field) => ({
    ...accumulator,
    [field.name]: normalizeFieldValue(field, values[field.name]),
  }), {});

  return {
    ...definition,
    initialValues,
    validationSchema,
    transformValues,
  };
}