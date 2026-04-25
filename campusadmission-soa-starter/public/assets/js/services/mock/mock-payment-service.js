export function getPaymentInfo() {
  return Promise.resolve({
    invoiceNumber: 'INV-PMB-2025-1007',
    amount: 'Rp 350.000',
    dueDate: '25 Juni 2025',
    status: 'Belum Lunas'
  });
}
