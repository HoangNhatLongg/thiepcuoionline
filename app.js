const weddingDate = new Date('2027-01-16T11:00:00+07:00').getTime();
const units = ['days', 'hours', 'minutes', 'seconds'];
function updateCountdown() {
  const remaining = Math.max(0, Math.floor((weddingDate - Date.now()) / 1000));
  const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60];
  units.forEach((unit, index) => { document.getElementById(unit).textContent = String(values[index]).padStart(2, '0'); });
  if (remaining === 0) {
    document.getElementById('countdown-heading').textContent = 'Cảm ơn bạn đã cùng chia sẻ ngày hạnh phúc';
    return false;
  }
  return true;
}
if (updateCountdown()) {
  const timer = setInterval(() => { if (!updateCountdown()) clearInterval(timer); }, 1000);
}
const guest = new URLSearchParams(window.location.search).get('khach');
if (guest && guest.trim()) document.getElementById('guest-name').textContent = guest.trim().slice(0, 80);
const dialog = document.getElementById('original-dialog');
document.getElementById('view-original').addEventListener('click', () => { dialog.showModal(); document.body.classList.add('dialog-open'); });
document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
