import { register, login } from './mock/mock-auth-service.js';
import { getRegistrationSummary } from './mock/mock-registration-service.js';
import { getDocumentChecklist } from './mock/mock-document-service.js';
import { getPaymentInfo } from './mock/mock-payment-service.js';
import { getSelectionResult } from './mock/mock-selection-service.js';
import { getNotifications } from './mock/mock-notification-service.js';
import { getSummaryReport } from './mock/mock-reporting-service.js';

export const api = {
  auth: {
    register,
    login
  },
  registration: {
    getSummary: getRegistrationSummary
  },
  documents: {
    getChecklist: getDocumentChecklist
  },
  payments: {
    getInfo: getPaymentInfo
  },
  selection: {
    getResult: getSelectionResult
  },
  notifications: {
    getAll: getNotifications
  },
  reporting: {
    getSummary: getSummaryReport
  }
};
