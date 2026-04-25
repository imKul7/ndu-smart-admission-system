export function getSummaryReport() {
  return Promise.resolve({
    totalApplicants: 1280,
    verifiedDocuments: 1160,
    paidApplicants: 1024,
    acceptedApplicants: 430
  });
}
