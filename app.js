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
const config = window.WEDDING_CONFIG || {};
const byId = id => document.getElementById(id);
const params = new URLSearchParams(window.location.search);
const cleanName = (value, fallback) => (value || '').trim().slice(0, 80) || fallback;
let senderName = cleanName(params.get('nguoi_gui'), config.defaultSender || 'Gia đình Triều Thúy');
let guestName = cleanName(params.get('khach'), config.defaultGuest || 'Quý khách');

function invitationUrl() {
  const url = new URL(window.location.href);
  url.hash = '';
  url.searchParams.set('nguoi_gui', senderName);
  url.searchParams.set('khach', guestName);
  return url.href;
}
function renderNames() {
  byId('cover-sender').textContent = senderName;
  byId('cover-guest').textContent = guestName;
  byId('guest-name').textContent = guestName;
  byId('sender-signature').textContent = `${senderName} kính mời`;
  byId('invitation-link').value = invitationUrl();
}
renderNames();

function showDialog(id) {
  byId(id).showModal();
  document.body.classList.add('dialog-open');
}
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('dialog-open');
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});
document.querySelectorAll('[data-close-dialog]').forEach(button => {
  button.addEventListener('click', () => byId(button.dataset.closeDialog).close());
});
document.querySelectorAll('[data-edit-invitation]').forEach(button => {
  button.addEventListener('click', () => {
    byId('sender-input').value = senderName;
    byId('guest-input').value = guestName;
    byId('edit-status').textContent = '';
    showDialog('edit-dialog');
  });
});
function saveNames() {
  senderName = cleanName(byId('sender-input').value, config.defaultSender || 'Gia đình Triều Thúy');
  guestName = cleanName(byId('guest-input').value, config.defaultGuest || 'Quý khách');
  renderNames();
  try { history.replaceState(null, '', invitationUrl()); } catch { /* Local files can still copy the generated link. */ }
}
byId('invitation-form').addEventListener('submit', event => {
  event.preventDefault();
  saveNames();
  byId('edit-status').textContent = 'Đã lưu tên trên bao thiệp và lời mời.';
});
byId('copy-invitation-link').addEventListener('click', async () => {
  if (!byId('invitation-form').reportValidity()) return;
  saveNames();
  try {
    await navigator.clipboard.writeText(invitationUrl());
    byId('edit-status').textContent = 'Đã sao chép liên kết lời mời của bạn.';
  } catch {
    byId('invitation-link').focus();
    byId('invitation-link').select();
    byId('edit-status').textContent = 'Hãy sao chép liên kết đang được chọn.';
  }
});

const audio = byId('wedding-audio');
let audioSource = config.audioSrc || '';
let localAudioUrl = '';
let wantsMusic = true;
let invitationOpen = false;
audio.volume = Number(byId('music-volume').value);
if (audioSource) {
  audio.src = audioSource;
  byId('track-name').textContent = config.audioTitle || 'Nhạc cưới';
}
function updateMusicButton() {
  const playing = !audio.paused && !audio.ended;
  byId('music-toggle').setAttribute('aria-pressed', String(playing));
  byId('music-dock').classList.toggle('is-playing', playing);
  byId('music-toggle-label').textContent = !audioSource ? 'Chọn nhạc' : playing ? 'Tắt nhạc' : 'Bật nhạc';
}
async function playMusic() {
  if (!audioSource || !invitationOpen) return;
  try {
    await audio.play();
    byId('music-status').textContent = '';
  } catch {
    byId('music-status').textContent = audio.error ? 'Không phát được tệp này. Bạn hãy chọn tệp âm thanh khác.' : 'Chạm “Bật nhạc” để bắt đầu phát.';
  }
  updateMusicButton();
}
audio.addEventListener('play', updateMusicButton);
audio.addEventListener('pause', updateMusicButton);
audio.addEventListener('error', () => {
  byId('music-status').textContent = 'Không phát được tệp này. Bạn hãy chọn tệp âm thanh khác.';
  updateMusicButton();
});
byId('music-toggle').addEventListener('click', () => {
  if (!audioSource) { showDialog('music-dialog'); return; }
  if (audio.paused) { wantsMusic = true; void playMusic(); }
  else { wantsMusic = false; audio.pause(); }
});
byId('music-options').addEventListener('click', () => showDialog('music-dialog'));
byId('music-volume').addEventListener('input', event => { audio.volume = Number(event.target.value); });
byId('audio-file').addEventListener('change', event => {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('audio/') && !/\.(mp3|m4a|ogg|wav|aac|flac)$/i.test(file.name)) {
    byId('music-status').textContent = 'Vui lòng chọn một tệp âm thanh.';
    return;
  }
  audio.pause();
  if (localAudioUrl) URL.revokeObjectURL(localAudioUrl);
  localAudioUrl = URL.createObjectURL(file);
  audioSource = localAudioUrl;
  audio.src = audioSource;
  byId('track-name').textContent = file.name;
  wantsMusic = true;
  updateMusicButton();
  void playMusic();
});
updateMusicButton();

const cover = byId('cover-screen');
const content = byId('invitation-content');
byId('open-invitation').addEventListener('click', () => {
  if (invitationOpen) return;
  invitationOpen = true;
  byId('open-invitation').disabled = true;
  content.hidden = false;
  content.inert = true;
  // Keep play() in the click gesture so browsers can allow audio after opening.
  if (wantsMusic) void playMusic();
  cover.classList.add('is-opening');
  const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650;
  window.setTimeout(() => {
    cover.hidden = true;
    content.inert = false;
    document.body.classList.remove('cover-active');
    byId('music-dock').hidden = false;
    window.scrollTo({top: 0, behavior: 'instant'});
    byId('couple-heading').focus({preventScroll: true});
  }, duration);
});
byId('close-invitation').addEventListener('click', () => {
  invitationOpen = false;
  audio.pause();
  content.hidden = true;
  content.inert = true;
  cover.hidden = false;
  cover.classList.remove('is-opening');
  document.body.classList.add('cover-active');
  byId('music-dock').hidden = true;
  byId('open-invitation').disabled = false;
  cover.scrollTop = 0;
  byId('open-invitation').focus({preventScroll: true});
});
byId('view-original').addEventListener('click', () => showDialog('original-dialog'));
byId('close-dialog').addEventListener('click', () => byId('original-dialog').close());
