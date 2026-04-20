import React, { useContext } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Dashboard from "./shared/layouts/Dashboard";
import { getAppMenuItems, getFirstAppRoute, getMenuItemByPath } from "./shared/menuItems";
import BlankPage from "./Pages/BlankPage";
import Visit from "./Pages/Patient/Visit";
import CurrentVisit from "./Pages/Patient/CurrentVisit";
import PatientRecords from "./Pages/Patient/PatientRecords";
import PatientRecordDetails from "./Pages/Patient/PatientRecordDetails";
import PatientConsentForm from "./Pages/Patient/PatientConsentForm";
import NewVisit from "./Pages/Patient/NewVisit";
import NewPatient from "./Pages/Patient/NewPatient";
import NewForm from "./Pages/Patient/NewForm";
import MedicationRequests from "./Pages/Pharmacy/MedicationRequests";
import Inventory from "./Pages/Pharmacy/Inventory";
import NewInventory from "./Pages/Pharmacy/NewInventory";
import IssuedRequests from "./Pages/CashRegister/IssuedRequests";
import Transactions from "./Pages/CashRegister/Transactions";
import TransactionInvoice from "./Pages/CashRegister/TransactionInvoice";
import PriceBook from "./Pages/CashRegister/PriceBook";
import NewRequest from "./Pages/CashRegister/NewRequest";
import EmployeeAccounts from "./Pages/Employee/EmployeeAccounts";
import EmployeeAccountDetails from "./Pages/Employee/EmployeeAccountDetails";
import Payroll from "./Pages/Employee/Payroll";
import Shift from "./Pages/Employee/Shift";
import Task from "./Pages/Employee/Task";
import NewEmployee from "./Pages/Employee/NewEmployee";
import NewPayrollRecord from "./Pages/Employee/NewPayrollRecord";
import Users from "./Pages/AuthManagement/Users";
import AccessControl from "./Pages/AuthManagement/AccessControl";
import NewAccessRule from "./Pages/AuthManagement/NewAccessRule";
import { ThemeContext } from "./shared/layouts/ThemeWrapper";

const currentVisitVitalThresholds = {
  bp: {
    danger: { systolicHigh: 140, systolicLow: 90, diastolicHigh: 90, diastolicLow: 60 },
    warning: { systolicHigh: 130, diastolicHigh: 85 },
  },
  pulse: {
    danger: { low: 50, high: 120 },
    warning: { low: 60, high: 100 },
  },
  rate: {
    danger: { low: 10, high: 24 },
    warning: { high: 20 },
  },
  spo2: {
    danger: { low: 92 },
    warning: { low: 95 },
  },
  temp: {
    danger: { high: 38 },
    warning: { high: 37.5 },
  },
};

function Application() {
  const changeMode = useContext(ThemeContext);
  const location = useLocation();
  const currentVisitSearchParams = new URLSearchParams(location.search);
  const encounterType = currentVisitSearchParams.get("encounterType") || undefined;
  const patientVisitProfile = currentVisitSearchParams.get("patientVisitProfile") || undefined;
  const homeLink = location.pathname.startsWith("/app") ? "/app" : "/";
  const dataMenu = getAppMenuItems();
  const currentMenuItem = getMenuItemByPath(location.pathname);
  const defaultRoute = getFirstAppRoute();

  return (
    <Dashboard changeMode={changeMode} dataMenu={dataMenu} homeLink={homeLink} pageTitle={currentMenuItem ? currentMenuItem.name : ""}>
      <Routes>
        <Route path="/" element={<Navigate to={defaultRoute} replace />} />
        <Route path="/app" element={<Navigate to={defaultRoute} replace />} />
        <Route path="/app/visit" element={<Visit />} />
        <Route path="/app/current-visit" element={<CurrentVisit patientVisitProfile={patientVisitProfile} encounterType={encounterType} vitalThresholds={currentVisitVitalThresholds} />} />
        <Route path="/app/visit/new-visit" element={<NewVisit />} />
        <Route path="/app/patient-records" element={<PatientRecords />} />
        <Route path="/app/patient-records/:patientId" element={<PatientRecordDetails />} />
        <Route path="/app/patient-records/new-patient" element={<NewPatient />} />
        <Route path="/app/patient-consent-form" element={<PatientConsentForm />} />
        <Route path="/app/patient-consent-form/new-form" element={<NewForm />} />
        <Route path="/app/medication-requests" element={<MedicationRequests />} />
        <Route path="/app/inventory" element={<Inventory />} />
        <Route path="/app/inventory/new-inventory" element={<NewInventory />} />
        <Route path="/app/issued-requests" element={<IssuedRequests />} />
        <Route path="/app/issued-requests/new-request" element={<NewRequest />} />
        <Route path="/app/transactions" element={<Transactions />} />
        <Route path="/app/transactions/:transactionId/invoice" element={<TransactionInvoice />} />
        <Route path="/app/price-book" element={<PriceBook />} />
        <Route path="/app/employee-accounts" element={<EmployeeAccounts />} />
        <Route path="/app/employee-accounts/:employeeId" element={<EmployeeAccountDetails />} />
        <Route path="/app/employee-accounts/new-employee" element={<NewEmployee />} />
        <Route path="/app/payroll" element={<Payroll />} />
        <Route path="/app/payroll/new-payroll-record" element={<NewPayrollRecord />} />
        <Route path="/app/shift" element={<Shift />} />
        <Route path="/app/task" element={<Task />} />
        <Route path="/app/users" element={<Users />} />
        <Route path="/app/access-control" element={<AccessControl />} />
        <Route path="/app/access-control/new-access-rule" element={<NewAccessRule />} />
        <Route path="*" element={<BlankPage title={currentMenuItem ? currentMenuItem.name : "Blank Page"} />} />
      </Routes>
    </Dashboard>
  );
}

export default Application;
