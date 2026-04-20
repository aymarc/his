export const hospitalDepartmentOptions = [
  { label: 'All Departments', value: 'all' },
  { label: 'Emergency Department', value: 'emergency_department' },
  { label: 'Intensive Care Unit', value: 'intensive_care_unit' },
  { label: 'Operating Room', value: 'operating_room' },
  { label: 'Inpatient Department', value: 'inpatient_department' },
  { label: 'Outpatient Department', value: 'outpatient_department' },
  { label: 'Maternity', value: 'maternity' },
  { label: 'Pediatrics', value: 'pediatrics' },
  { label: 'Cardiology', value: 'cardiology' },
  { label: 'Oncology', value: 'oncology' },
  { label: 'Neurology', value: 'neurology' },
  { label: 'Orthopedics', value: 'orthopedics' },
  { label: 'Psychiatry', value: 'psychiatry' },
  { label: 'Nephrology', value: 'nephrology' },
  { label: 'Gastroenterology', value: 'gastroenterology' },
  { label: 'Urology', value: 'urology' },
  { label: 'Dermatology', value: 'dermatology' },
  { label: 'Endocrinology', value: 'endocrinology' },
  { label: 'Pulmonology', value: 'pulmonology' },
  { label: 'Rheumatology', value: 'rheumatology' },
  { label: 'Hematology', value: 'hematology' },
];

export const appMenuItems = [
  {
    key: "patient",
    name: "Patient",
    icon: "ion-ios-people-outline",
    child: [
      {
        key: "visit",
        name: "Visit",
        icon: "ion-ios-time-outline",
        link: "/app/visit",
        createLink: "/app/visit/new-visit",
        entity: "visit",
        description: "",
        showNewButton: true,
        showDepartmentFilter: true,
        showSearchBox: true,
      },
      {
        key: "patient_records",
        name: "Patient Records",
        icon: "ion-ios-document-outline",
        link: "/app/patient-records",
        createLink: "/app/patient-records/new-patient",
        entity: "patient",
        description: "",
        showNewButton: true,
        showDepartmentFilter: true,
        showSearchBox: true,
      },
    //   {
    //     key: "patient_consent_form",
    //     name: "Consent Form",
    //     icon: "ion-ios-create-outline",
    //     link: "/app/patient-consent-form",
    //     createLink: "/app/patient-consent-form/new-form",
    //     entity: "form",
    //     description: "",
    //     showNewButton: true,
    //     showDepartmentFilter: false,
    //     showSearchBox: true,
    //   },
    ],
  },
  {
    key: "pharmacy",
    name: "Pharmacy",
    icon: "ion-ios-medkit-outline",
    child: [
      {
        key: "medication_requests",
        name: "Issued Requests",
        icon: "ion-ios-clipboard-outline",
        link: "/app/medication-requests",
        entity: "request",
        description: "",
        showNewButton: false,
        showDepartmentFilter: true,
        showSearchBox: true,
      },
      {
        key: "inventory",
        name: "Inventory",
        icon: "ion-ios-cube-outline",
        link: "/app/inventory",
        createLink: "/app/inventory/new-inventory",
        entity: "inventory",
        description: "",
        showNewButton: true,
        showDepartmentFilter: true,
        showSearchBox: true,
      },
    ],
  },
  {
    key: "cash_register",
    name: "Cash Register",
    icon: "ion-ios-cash-outline",
    child: [
      {
        key: "issued_requests",
        name: "Issued Requests",
        icon: "ion-ios-paper-outline",
        link: "/app/issued-requests",
        createLink: "/app/issued-requests/new-request",
        entity: "request",
        description: "",
        showNewButton: true,
        showDepartmentFilter: true,
        showSearchBox: true,
      },
      {
        key: "transactions",
        name: "Transactions",
        icon: "ion-ios-card-outline",
        link: "/app/transactions",
        entity: "transaction",
        description: "",
        showNewButton: false,
        showDepartmentFilter: true,
        showSearchBox: true,
      },
    //   {
    //     key: "price_book",
    //     name: "Price Book",
    //     icon: "ion-ios-book-outline",
    //     link: "/app/price-book",
    //     entity: "price book entry",
    //     description: "",
    //     showNewButton: false,
    //     showDepartmentFilter: false,
    //     showSearchBox: true,
    //   },
    ],
  },
  {
    key: "employee",
    name: "Employee",
    icon: "ion-ios-briefcase-outline",
    child: [
      {
        key: "employee_accounts",
        name: "Employee Accounts",
        icon: "ion-ios-person-outline",
        link: "/app/employee-accounts",
        createLink: "/app/employee-accounts/new-employee",
        entity: "employee",
        description: "",
        showNewButton: true,
        showDepartmentFilter: true,
        showSearchBox: true,
      },
    //   {
    //     key: "payroll",
    //     name: "Payroll",
    //     icon: "ion-ios-calculator-outline",
    //     link: "/app/payroll",
    //     createLink: "/app/payroll/new-payroll-record",
    //     entity: "payroll record",
    //     description: "",
    //     showNewButton: true,
    //     showDepartmentFilter: true,
    //     showSearchBox: true,
    //   },
      {
        key: "shift",
        name: "Shift",
        icon: "ion-ios-calendar-outline",
        link: "/app/shift",
        entity: "shift",
        description: "",
        showNewButton: false,
        showDepartmentFilter: false,
        showSearchBox: false,
      },
      {
        key: "task",
        name: "Task",
        icon: "ion-ios-list-box-outline",
        link: "/app/task",
        entity: "task",
        description: "",
        showNewButton: false,
        showDepartmentFilter: false,
        showSearchBox: false,
      },
    ],
  },
  {
    key: "auth_management",
    name: "Auth Management",
    icon: "ion-ios-lock-outline",
    child: [
      {
        key: "users",
        name: "Users",
        icon: "ion-ios-person-add-outline",
        link: "/app/users",
        entity: "user",
        description: "",
        showNewButton: false,
        showDepartmentFilter: false,
        showSearchBox: true,
      },
      {
        key: "access_control",
        name: "Access Control",
        icon: "ion-ios-key-outline",
        link: "/app/access-control",
        createLink: "/app/access-control/new-access-rule",
        entity: "access rule",
        description: "",
        showNewButton: false,
        showDepartmentFilter: false,
        showSearchBox: true,
      },
    ],
  },
  {
    key: "settings",
    name: "Settings",
    icon: "ion-ios-settings-outline",
    child: [
      {
        key: "template",
        name: "Template",
        icon: "ion-ios-browsers-outline",
        link: "/template",
        entity: "template",
        description: "",
        showNewButton: false,
        showDepartmentFilter: false,
        showSearchBox: false,
      },
    ],
  },
  {
    key: "logout",
    name: "Logout",
    icon: "ion-ios-log-out-outline",
    action: "logout",
    child: [],
  },
];

export function getAppMenuItems() {
  return appMenuItems;
}

function flattenMenuItems(menuItems) {
  return menuItems.flatMap((item) => {
    const nestedItems = Array.isArray(item.child) ? flattenMenuItems(item.child) : [];
    return [item, ...nestedItems];
  });
}

export function getAppNavigableMenuItems() {
  return flattenMenuItems(appMenuItems).filter((item) => item.link || item.action);
}

export function getFirstAppRoute() {
  const firstRoute = getAppNavigableMenuItems().find((item) => item.link?.startsWith('/app'));
  return firstRoute ? firstRoute.link : '/app';
}

export function getMenuItemByPath(pathname) {
  return getAppNavigableMenuItems().find((item) => item.link === pathname || item.createLink === pathname) || null;
}