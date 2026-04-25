const database = require('../data/mock-database');

function getAllRegistrations() {
  return {
    success: true,
    statusCode: 200,
    message: 'Data registrations berhasil diambil',
    data: database.registrations,
  };
}

function getRegistrationById(id) {
  const registration = database.registrations.find((item) => item.id === Number(id));

  if (!registration) {
    return {
      success: false,
      statusCode: 404,
      message: 'Registration tidak ditemukan',
      data: null,
    };
  }

  return {
    success: true,
    statusCode: 200,
    message: 'Detail registration berhasil diambil',
    data: registration,
  };
}

function createRegistration(payload) {
  const newRegistration = {
    id: Date.now(),
    applicantId: payload.applicantId || null,
    registrationNumber: payload.registrationNumber || `NDU-REG-${new Date().getFullYear()}-${String(database.registrations.length + 1).padStart(4, '0')}`,
    fullName: payload.fullName,
    email: payload.email,
    phone: payload.phone,
    schoolOrigin: payload.schoolOrigin,
    graduationYear: payload.graduationYear,
    admissionPath: payload.admissionPath,
    firstMajorChoice: payload.firstMajorChoice,
    secondMajorChoice: payload.secondMajorChoice,
    status: 'submitted',
    notes: 'Formulir berhasil dikirim dan menunggu verifikasi admin.',
    submittedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  database.registrations.push(newRegistration);

  return {
    success: true,
    statusCode: 201,
    message: 'Registration berhasil dibuat',
    data: newRegistration,
  };
}

function updateRegistrationStatus(id, payload) {
  const registrationIndex = database.registrations.findIndex((item) => item.id === Number(id));

  if (registrationIndex === -1) {
    return {
      success: false,
      statusCode: 404,
      message: 'Registration tidak ditemukan',
      data: null,
    };
  }

  database.registrations[registrationIndex] = {
    ...database.registrations[registrationIndex],
    status: payload.status || database.registrations[registrationIndex].status,
    notes: payload.notes || database.registrations[registrationIndex].notes,
    updatedAt: new Date().toISOString(),
  };

  return {
    success: true,
    statusCode: 200,
    message: 'Status registration berhasil diperbarui',
    data: database.registrations[registrationIndex],
  };
}

module.exports = {
  getAllRegistrations,
  getRegistrationById,
  createRegistration,
  updateRegistrationStatus,
};