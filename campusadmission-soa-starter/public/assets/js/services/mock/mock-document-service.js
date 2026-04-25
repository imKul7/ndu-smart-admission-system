export function getDocumentChecklist() {
  return Promise.resolve([
    { name: 'Pas Foto', status: 'Terverifikasi' },
    { name: 'KTP / KK', status: 'Terverifikasi' },
    { name: 'Rapor', status: 'Menunggu Verifikasi' },
    { name: 'Ijazah / SKL', status: 'Belum Upload' },
    { name: 'Bukti Pembayaran', status: 'Terverifikasi' }
  ]);
}
