export function getNotifications() {
  return Promise.resolve([
    { title: 'Dokumen rapor sedang diverifikasi', time: '2 jam lalu' },
    { title: 'Invoice pendaftaran berhasil dibuat', time: '1 hari lalu' },
    { title: 'Akun PMB berhasil diaktifkan', time: '3 hari lalu' }
  ]);
}
