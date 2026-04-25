const database = require('../data/mock-database');

function registerUser(payload) {
  const { name, email, password } = payload;

  const existingUser = database.users.find((user) => user.email === email);

  if (existingUser) {
    return {
      success: false,
      statusCode: 409,
      message: 'Email sudah terdaftar',
      data: null,
    };
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password,
    role: 'applicant',
    createdAt: new Date().toISOString(),
  };

  database.users.push(newUser);

  return {
    success: true,
    statusCode: 201,
    message: 'Register berhasil',
    data: newUser,
  };
}

function loginUser(payload) {
  const { email, password } = payload;

  const user = database.users.find(
    (item) => item.email === email && item.password === password
  );

  if (!user) {
    return {
      success: false,
      statusCode: 401,
      message: 'Email atau password salah',
      data: null,
    };
  }

  return {
    success: true,
    statusCode: 200,
    message: 'Login berhasil',
    data: user,
  };
}

module.exports = {
  registerUser,
  loginUser,
};