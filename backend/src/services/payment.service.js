const database = require('../data/mock-database');

function getAllPayments() {
  return {
    success: true,
    statusCode: 200,
    message: 'Data pembayaran berhasil diambil',
    data: database.payments,
  };
}

function getPaymentsByApplicantId(applicantId) {
  const payments = database.payments.filter(
    (item) => item.applicantId === Number(applicantId)
  );

  return {
    success: true,
    statusCode: 200,
    message: 'Data pembayaran applicant berhasil diambil',
    data: payments,
  };
}

function createPayment(payload) {
  const newPayment = {
    id: Date.now(),
    applicantId: Number(payload.applicantId),
    invoiceNumber: `NDU-INV-${new Date().getFullYear()}-${String(database.payments.length + 1).padStart(4, '0')}`,
    paymentType: payload.paymentType || 'Biaya Pendaftaran',
    amount: Number(payload.amount || 250000),
    paymentMethod: payload.paymentMethod || 'Transfer Bank',
    proofFileName: payload.proofFileName || '-',
    proofFileUrl: payload.proofFileUrl || '-',
    status: 'pending',
    verificationNote: 'Pembayaran menunggu validasi admin.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  database.payments.push(newPayment);

  return {
    success: true,
    statusCode: 201,
    message: 'Payment berhasil dibuat',
    data: newPayment,
  };
}

function updatePaymentStatus(id, payload) {
  const paymentIndex = database.payments.findIndex(
    (item) => item.id === Number(id)
  );

  if (paymentIndex === -1) {
    return {
      success: false,
      statusCode: 404,
      message: 'Payment tidak ditemukan',
      data: null,
    };
  }

  database.payments[paymentIndex] = {
    ...database.payments[paymentIndex],
    status: payload.status || database.payments[paymentIndex].status,
    verificationNote:
      payload.verificationNote || database.payments[paymentIndex].verificationNote,
    updatedAt: new Date().toISOString(),
  };

  return {
    success: true,
    statusCode: 200,
    message: 'Status payment berhasil diperbarui',
    data: database.payments[paymentIndex],
  };
}

module.exports = {
  getAllPayments,
  getPaymentsByApplicantId,
  createPayment,
  updatePaymentStatus,
};