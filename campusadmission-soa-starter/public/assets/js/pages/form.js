import { requireLogin } from '../utils/session.js';

const API_BASE_URL = 'http://localhost:3000/api';

async function createRegistration(payload) {
  const response = await fetch(`${API_BASE_URL}/registrations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  return response.json();
}

export default function initFormPage() {
  const selects = document.querySelectorAll('select');

  selects.forEach((select) => {
    select.addEventListener('change', () => {
      select.setAttribute('data-has-value', select.value ? 'true' : 'false');
    });
  });

  const registrationForm = document.querySelector('[data-registration-form]');

  if (!registrationForm) return;

  const user = requireLogin();
  if (!user) return;

  registrationForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const savedApplicant = localStorage.getItem('ndu_applicant');
    const applicant = savedApplicant ? JSON.parse(savedApplicant) : null;

    const fullName = document.querySelector('#name')?.value.trim();
    const phone = user.phone || '-';
    const email = user.email;
    const schoolOrigin = document.querySelector('#school')?.value.trim();
    const graduationYear = document.querySelector('#graduation-year')?.value.trim();
    const admissionPath = document.querySelector('#pathway-select')?.value;
    const firstMajorChoice = document.querySelector('#choice-1')?.value;
    const secondMajorChoice = document.querySelector('#choice-2')?.value;

    if (!fullName || !schoolOrigin || !graduationYear) {
      alert('Nama, asal sekolah, dan tahun lulus wajib diisi.');
      return;
    }

    try {
      const result = await createRegistration({
        applicantId: applicant?.id || null,
        registrationNumber: applicant?.registrationNumber,
        fullName,
        email,
        phone,
        schoolOrigin,
        graduationYear,
        admissionPath,
        firstMajorChoice,
        secondMajorChoice
      });

      if (!result.success) {
        alert(result.message || 'Gagal mengirim formulir PMB.');
        return;
      }

      localStorage.setItem('ndu_registration', JSON.stringify(result.data));
      alert('Formulir PMB berhasil dikirim.');
      window.location.href = './applicant-dashboard.html';
    } catch (error) {
      alert('Tidak bisa terhubung ke backend. Pastikan server Node.js sudah berjalan.');
      console.error(error);
    }
  });
}