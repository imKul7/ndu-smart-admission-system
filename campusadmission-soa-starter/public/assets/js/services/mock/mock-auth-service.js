export function register(payload) {
  return Promise.resolve({
    success: true,
    message: 'Akun berhasil dibuat',
    user: {
      fullName: payload.fullName,
      email: payload.email
    }
  });
}

export function login(payload) {
  return Promise.resolve({
    success: true,
    message: 'Login berhasil',
    token: 'mock-token-campus-admission',
    role: payload.email.includes('admin') ? 'admin' : 'applicant'
  });
}
