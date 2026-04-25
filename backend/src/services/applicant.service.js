const database = require('../data/mock-database');

function getAllApplicants() {
  return {
    success: true,
    statusCode: 200,
    message: 'Data applicants berhasil diambil',
    data: database.applicants,
  };
}

function getApplicantById(id) {
  const applicant = database.applicants.find((item) => item.id === Number(id));

  if (!applicant) {
    return {
      success: false,
      statusCode: 404,
      message: 'Applicant tidak ditemukan',
      data: null,
    };
  }

  return {
    success: true,
    statusCode: 200,
    message: 'Detail applicant berhasil diambil',
    data: applicant,
  };
}

function createApplicant(payload) {
  const newApplicant = {
    id: Date.now(),
    registrationNumber: `NDU-PMB-${new Date().getFullYear()}-${String(database.applicants.length + 1).padStart(4, '0')}`,
    fullName: payload.fullName,
    email: payload.email,
    phone: payload.phone,
    gender: payload.gender,
    birthDate: payload.birthDate,
    address: payload.address,
    schoolOrigin: payload.schoolOrigin,
    majorChoice: payload.majorChoice,
    admissionPath: payload.admissionPath,
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  database.applicants.push(newApplicant);

  return {
    success: true,
    statusCode: 201,
    message: 'Applicant berhasil dibuat',
    data: newApplicant,
  };
}

function updateApplicant(id, payload) {
  const applicantIndex = database.applicants.findIndex((item) => item.id === Number(id));

  if (applicantIndex === -1) {
    return {
      success: false,
      statusCode: 404,
      message: 'Applicant tidak ditemukan',
      data: null,
    };
  }

  database.applicants[applicantIndex] = {
    ...database.applicants[applicantIndex],
    ...payload,
    updatedAt: new Date().toISOString(),
  };

  return {
    success: true,
    statusCode: 200,
    message: 'Applicant berhasil diperbarui',
    data: database.applicants[applicantIndex],
  };
}

module.exports = {
  getAllApplicants,
  getApplicantById,
  createApplicant,
  updateApplicant,
};