import { api } from '../services/api-client.js';
import { $ } from '../utils/dom.js';
import { requireLogin } from '../utils/session.js';

const API_BASE_URL = 'http://localhost:3000/api';

async function getApplicants() {
  const response = await fetch(`${API_BASE_URL}/applicants`);
  const result = await response.json();
  return result.data || [];
}

async function getPaymentsByApplicantId(applicantId) {
  const response = await fetch(`${API_BASE_URL}/payments/applicant/${applicantId}`);
  const result = await response.json();
  return result.data || [];
}

async function getSelectionsByApplicantId(applicantId) {
  const response = await fetch(`${API_BASE_URL}/selections/applicant/${applicantId}`);
  const result = await response.json();
  return result.data || [];
}

function formatStatus(status) {
  const statusMap = {
    pending: 'Pending',
    paid: 'Paid',
    verified: 'Terverifikasi',
    rejected: 'Ditolak',
    waiting: 'Menunggu',
    accepted: 'Diterima',
    reserve: 'Cadangan',
    declined: 'Tidak Diterima'
  };

  return statusMap[status] || status || '-';
}

function updateStatusPill(element, status, label) {
  if (!element) return;

  element.textContent = label;
  element.className = 'status-pill';

  if (status) {
    element.classList.add(`is-${status}`);
  }
}

export default async function initDashboardPage() {
  const user = requireLogin();
  if (!user) return;

  const userNameTarget = $('[data-user-name]');
  const userMetaTarget = $('[data-user-meta]');
  const registrationNumberTarget = $('[data-registration-number]');

  const paymentStatusTarget = $('[data-payment-status]');
  const paymentNoteTarget = $('[data-payment-note]');
  const paymentPillTarget = $('[data-payment-pill]');

  const selectionStatusTarget = $('[data-selection-status]');
  const selectionNoteTarget = $('[data-selection-note]');
  const selectionPillTarget = $('[data-selection-pill]');

  let applicant = null;

  try {
    const applicants = await getApplicants();
    applicant = applicants.find((item) => item.email === user.email);

    if (applicant) {
      localStorage.setItem('ndu_applicant', JSON.stringify(applicant));
    } else {
      const savedApplicant = localStorage.getItem('ndu_applicant');
      applicant = savedApplicant ? JSON.parse(savedApplicant) : null;
    }
  } catch (error) {
    const savedApplicant = localStorage.getItem('ndu_applicant');
    applicant = savedApplicant ? JSON.parse(savedApplicant) : null;
  }

  if (userNameTarget) {
    userNameTarget.textContent = applicant?.fullName || user.name || 'Mahasiswa';
  }

  if (userMetaTarget) {
    const registrationNumber = applicant?.registrationNumber || 'NDU-PMB-2025-0000';
    const majorChoice = applicant?.majorChoice || 'Program Studi';
    userMetaTarget.textContent = `${registrationNumber} • ${majorChoice}`;
  }

  if (registrationNumberTarget) {
    registrationNumberTarget.textContent = applicant?.registrationNumber || 'NDU-PMB-2025-0000';
  }

  if (applicant?.id) {
    try {
      const payments = await getPaymentsByApplicantId(applicant.id);
      const latestPayment = payments[payments.length - 1];

      const paymentLabel = latestPayment
        ? formatStatus(latestPayment.status)
        : 'Belum Ada';

      if (paymentStatusTarget) {
        paymentStatusTarget.textContent = paymentLabel;
      }

      updateStatusPill(
        paymentPillTarget,
        latestPayment?.status || 'pending',
        paymentLabel
      );

      if (paymentNoteTarget) {
        paymentNoteTarget.textContent = latestPayment
          ? latestPayment.verificationNote
          : 'Belum ada invoice pembayaran.';
      }
    } catch (error) {
      if (paymentStatusTarget) paymentStatusTarget.textContent = 'Error';
      updateStatusPill(paymentPillTarget, 'rejected', 'Error');
      if (paymentNoteTarget) paymentNoteTarget.textContent = 'Gagal mengambil data pembayaran.';
    }

    try {
      const selections = await getSelectionsByApplicantId(applicant.id);
      const latestSelection = selections[selections.length - 1];

      const selectionLabel = latestSelection
        ? formatStatus(latestSelection.status)
        : 'Menunggu';

      if (selectionStatusTarget) {
        selectionStatusTarget.textContent = selectionLabel;
      }

      updateStatusPill(
        selectionPillTarget,
        latestSelection?.status || 'waiting',
        selectionLabel
      );

      if (selectionNoteTarget) {
        selectionNoteTarget.textContent = latestSelection
          ? latestSelection.announcementNote
          : 'Hasil seleksi belum tersedia.';
      }
    } catch (error) {
      if (selectionStatusTarget) selectionStatusTarget.textContent = 'Error';
      updateStatusPill(selectionPillTarget, 'rejected', 'Error');
      if (selectionNoteTarget) selectionNoteTarget.textContent = 'Gagal mengambil data seleksi.';
    }
  } else {
    updateStatusPill(paymentPillTarget, 'pending', 'Belum Ada');
    updateStatusPill(selectionPillTarget, 'waiting', 'Menunggu');
  }

  const checklistContainer = $('[data-checklist]');
  const notificationContainer = $('[data-notifications]');

  if (checklistContainer) {
    const checklist = await api.documents.getChecklist();

    checklistContainer.innerHTML = checklist.map((item) => `
      <div class="checklist-item">
        <div>
          <strong>${item.name}</strong>
          <p style="margin: 4px 0 0;">Status dokumen calon mahasiswa</p>
        </div>
        <span class="badge badge-soft">${item.status}</span>
      </div>
    `).join('');
  }

  if (notificationContainer) {
    const notifications = await api.notifications.getAll();

    notificationContainer.innerHTML = notifications.map((item) => `
      <div class="checklist-item">
        <div>
          <strong>${item.title}</strong>
          <p style="margin: 4px 0 0;">${item.time}</p>
        </div>
        <span class="badge badge-info">Info</span>
      </div>
    `).join('');
  }
}