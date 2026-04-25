const database = require('../data/mock-database');

function getAllDocuments() {
  return {
    success: true,
    statusCode: 200,
    message: 'Data dokumen berhasil diambil',
    data: database.documents,
  };
}

function getDocumentsByApplicantId(applicantId) {
  const documents = database.documents.filter(
    (item) => item.applicantId === Number(applicantId)
  );

  return {
    success: true,
    statusCode: 200,
    message: 'Data dokumen applicant berhasil diambil',
    data: documents,
  };
}

function createDocument(payload) {
  const newDocument = {
    id: Date.now(),
    applicantId: Number(payload.applicantId),
    documentType: payload.documentType,
    fileName: payload.fileName,
    fileUrl: payload.fileUrl || '-',
    status: 'uploaded',
    verificationNote: 'Dokumen sudah diunggah dan menunggu verifikasi admin.',
    uploadedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  database.documents.push(newDocument);

  return {
    success: true,
    statusCode: 201,
    message: 'Dokumen berhasil ditambahkan',
    data: newDocument,
  };
}

function updateDocumentStatus(id, payload) {
  const documentIndex = database.documents.findIndex(
    (item) => item.id === Number(id)
  );

  if (documentIndex === -1) {
    return {
      success: false,
      statusCode: 404,
      message: 'Dokumen tidak ditemukan',
      data: null,
    };
  }

  database.documents[documentIndex] = {
    ...database.documents[documentIndex],
    status: payload.status || database.documents[documentIndex].status,
    verificationNote:
      payload.verificationNote || database.documents[documentIndex].verificationNote,
    updatedAt: new Date().toISOString(),
  };

  return {
    success: true,
    statusCode: 200,
    message: 'Status dokumen berhasil diperbarui',
    data: database.documents[documentIndex],
  };
}

module.exports = {
  getAllDocuments,
  getDocumentsByApplicantId,
  createDocument,
  updateDocumentStatus,
};