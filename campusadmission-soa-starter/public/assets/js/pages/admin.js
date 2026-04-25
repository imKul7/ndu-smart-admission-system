import { api } from '../services/api-client.js';
import { $all } from '../utils/dom.js';
import { formatNumber } from '../utils/formatters.js';

export default async function initAdminPage() {
  const report = await api.reporting.getSummary();

  const mapping = {
    totalApplicants: report.totalApplicants,
    verifiedDocuments: report.verifiedDocuments,
    paidApplicants: report.paidApplicants,
    acceptedApplicants: report.acceptedApplicants
  };

  $all('[data-report-key]').forEach((item) => {
    const key = item.dataset.reportKey;
    if (mapping[key] !== undefined) {
      item.textContent = formatNumber(mapping[key]);
    }
  });
}
