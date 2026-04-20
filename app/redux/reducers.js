/**
 * Combine all reducers in this file and export the combined reducers.
 */

import { combineSlices } from '@reduxjs/toolkit';

import language from 'containers/LanguageProvider/reducer';
import authReducer from "./modules/auth";
import uiReducer from './modules/ui';
import treeTable from "../containers/Template/Tables/reducers/treeTbSlice";
import crudTable from "../containers/Template/Tables/reducers/crudTbSlice";
import crudTableForm from "../containers/Template/Tables/reducers/crudTbFrmSlice";
import contact from "../containers/Template/SampleApps/Contact/reducers/contactSlice";
import email from "../containers/Template/SampleApps/Email/reducers/emailSlice";
import socmed from "../containers/Template/SampleApps/Timeline/reducers/timelineSlice";
import chat from "../containers/Template/SampleApps/Chat/reducers/chatSlice";
import ecommerce from "../containers/Template/SampleApps/Ecommerce/reducers/ecommerceSlice";
import calendar from "../containers/Template/SampleApps/Calendar/reducers/calendarSlice";
import taskboard from "../containers/Template/SampleApps/TaskBoard/reducers/taskboardSlice";

/**
 * Merges the main reducer with the router state and dynamically injected reducers
 */
export default combineSlices({
  auth: authReducer,
  ui: uiReducer,
  treeTable,
  language,
  crudTable,
  crudTableForm,
  contact,
  email,
  socmed,
  chat,
  ecommerce,
  calendar,
  taskboard,
});
