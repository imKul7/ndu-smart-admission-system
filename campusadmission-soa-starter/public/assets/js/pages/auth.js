import { $all } from '../utils/dom.js';

const API_BASE_URL = 'http://localhost:3000/api';

export default function initAuthPage() {
  $all('[data-password-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.passwordToggle);

      if (!input) return;

      input.type = input.type === 'password' ? 'text' : 'password';
      button.textContent = input.type === 'password'
        ? 'Lihat Password'
        : 'Sembunyikan Password';
    });
  });
}

async function registerAccount(payload) {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  return response.json();
}

async function loginAccount(payload) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  return response.json();
}

async function createApplicant(payload) {
  const response = await fetch(`${API_BASE_URL}/applicants`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  return response.json();
}

export function initAuthBackend() {
  const registerForm = document.querySelector('[data-register-form]');
  const loginForm = document.querySelector('[data-login-form]');

  if (registerForm) {
    registerForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const name = document.querySelector('#full-name')?.value.trim();
      const phone = document.querySelector('#phone')?.value.trim();
      const email = document.querySelector('#register-email')?.value.trim();
      const pathway = document.querySelector('#pathway')?.value;
      const password = document.querySelector('#register-password')?.value;
      const confirmPassword = document.querySelector('#confirm-password')?.value;
      const agreement = document.querySelector('#agreement')?.checked;

      if (!name || !email || !password) {
        alert('Nama, email, dan password wajib diisi.');
        return;
      }

      if (password !== confirmPassword) {
        alert('Konfirmasi password tidak sama.');
        return;
      }

      if (!agreement) {
        alert('Kamu harus menyetujui syarat pendaftaran.');
        return;
      }

      try {
        const result = await registerAccount({
          name,
          email,
          password,
          phone,
          pathway
        });

        if (!result.success) {
          alert(result.message || 'Register gagal.');
          return;
        }

        const applicantResult = await createApplicant({
          fullName: name,
          email,
          phone,
          gender: '-',
          birthDate: '-',
          address: '-',
          schoolOrigin: '-',
          majorChoice: 'Informatika',
          admissionPath: pathway || 'Reguler'
        });

        if (applicantResult.success) {
          localStorage.setItem('ndu_applicant', JSON.stringify(applicantResult.data));
        }

        localStorage.setItem('ndu_user', JSON.stringify(result.data));
        alert('Register berhasil. Silakan login.');
        window.location.href = './login.html';
      } catch (error) {
        alert('Tidak bisa terhubung ke backend. Pastikan server Node.js sudah berjalan.');
        console.error(error);
      }
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const email = document.querySelector('#email')?.value.trim();
      const password = document.querySelector('#password')?.value;

      if (!email || !password) {
        alert('Email dan password wajib diisi.');
        return;
      }

      try {
        const result = await loginAccount({
          email,
          password
        });

        if (!result.success) {
          alert(result.message || 'Login gagal.');
          return;
        }

        localStorage.setItem('ndu_user', JSON.stringify(result.data));
        alert('Login berhasil.');
        window.location.href = './applicant-dashboard.html';
      } catch (error) {
        alert('Tidak bisa terhubung ke backend. Pastikan server Node.js sudah berjalan.');
        console.error(error);
      }
    });
  }
}