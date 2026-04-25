const database = require('../data/mock-database');

function getAllSelections() {
  return {
    success: true,
    statusCode: 200,
    message: 'Data seleksi berhasil diambil',
    data: database.selections,
  };
}

function getSelectionsByApplicantId(applicantId) {
  const selections = database.selections.filter(
    (item) => item.applicantId === Number(applicantId)
  );

  return {
    success: true,
    statusCode: 200,
    message: 'Data seleksi applicant berhasil diambil',
    data: selections,
  };
}

function createSelection(payload) {
  const newSelection = {
    id: Date.now(),
    applicantId: Number(payload.applicantId),
    registrationNumber: payload.registrationNumber || '-',
    fullName: payload.fullName,
    majorChoice: payload.majorChoice,
    selectionPath: payload.selectionPath || 'Reguler',
    score: Number(payload.score || 0),
    status: payload.status || 'waiting',
    announcementNote:
      payload.announcementNote || 'Hasil seleksi sedang diproses oleh panitia PMB.',
    announcementDate: payload.announcementDate || '2025-07-15',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  database.selections.push(newSelection);

  return {
    success: true,
    statusCode: 201,
    message: 'Selection berhasil dibuat',
    data: newSelection,
  };
}

function updateSelectionStatus(id, payload) {
  const selectionIndex = database.selections.findIndex(
    (item) => item.id === Number(id)
  );

  if (selectionIndex === -1) {
    return {
      success: false,
      statusCode: 404,
      message: 'Selection tidak ditemukan',
      data: null,
    };
  }

  database.selections[selectionIndex] = {
    ...database.selections[selectionIndex],
    status: payload.status || database.selections[selectionIndex].status,
    score:
      payload.score !== undefined
        ? Number(payload.score)
        : database.selections[selectionIndex].score,
    announcementNote:
      payload.announcementNote || database.selections[selectionIndex].announcementNote,
    announcementDate:
      payload.announcementDate || database.selections[selectionIndex].announcementDate,
    updatedAt: new Date().toISOString(),
  };

  return {
    success: true,
    statusCode: 200,
    message: 'Status selection berhasil diperbarui',
    data: database.selections[selectionIndex],
  };
}

module.exports = {
  getAllSelections,
  getSelectionsByApplicantId,
  createSelection,
  updateSelectionStatus,
};