const weddingDate = new Date('2027-01-16T11:00:00+07:00').getTime();
const byId = id => document.getElementById(id);
function updateCountdown() {
  const remaining = Math.max(0, Math.floor((weddingDate - Date.now()) / 1000));
  const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60];
  ['days', 'hours', 'minutes', 'seconds'].forEach((unit, index) => { byId(unit).textContent = String(values[index]).padStart(2, '0'); });
  if (remaining === 0) {
    byId('countdown-heading').textContent = 'Cảm ơn bạn đã cùng chia sẻ ngày hạnh phúc';
    return false;
  }
  return true;
}
if (updateCountdown()) {
  const timer = setInterval(() => { if (!updateCountdown()) clearInterval(timer); }, 1000);
}
const config = window.WEDDING_CONFIG || {};
const guest = new URLSearchParams(window.location.search).get('khach');
const guestName = (guest || '').trim().slice(0, 80) || config.defaultGuest || 'Quý khách';
byId('cover-guest').textContent = guestName;
byId('guest-name').textContent = guestName;

const audio = byId('wedding-audio');
const musicButton = byId('music-toggle');
const trackTitle = config.audioTitle || 'Em Đồng Ý (I Do) — Đức Phúc';
let wantsMusic = true;
let invitationOpen = false;
audio.volume = 0.5;
audio.src = config.audioSrc || 'assets/em-dong-y-i-do.mp3';
byId('music-track-title').textContent = trackTitle;
function updateMusicButton() {
  const playing = !audio.paused && !audio.ended;
  const action = playing ? 'Tạm dừng nhạc' : 'Phát nhạc';
  musicButton.setAttribute('aria-pressed', String(playing));
  musicButton.setAttribute('aria-label', `${action}: ${trackTitle}`);
  musicButton.title = action;
  byId('music-dock').classList.toggle('is-playing', playing);
}
async function playMusic() {
  if (!invitationOpen) return;
  try {
    await audio.play();
    byId('music-status').textContent = '';
  } catch {
    byId('music-status').textContent = audio.error ? 'Chưa tải được nhạc. Chạm tên bài hát để thử lại.' : 'Chạm tên bài hát để phát nhạc.';
  }
  updateMusicButton();
}
audio.addEventListener('play', updateMusicButton);
audio.addEventListener('pause', updateMusicButton);
audio.addEventListener('error', () => {
  byId('music-status').textContent = 'Chưa tải được nhạc. Chạm tên bài hát để thử lại.';
  updateMusicButton();
});
musicButton.addEventListener('click', () => {
  if (audio.paused) {
    wantsMusic = true;
    if (audio.error) audio.load();
    void playMusic();
  } else {
    wantsMusic = false;
    audio.pause();
  }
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
  // Start the supplied recording directly from the user's opening gesture.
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
const dialog = byId('original-dialog');
byId('view-original').addEventListener('click', () => { dialog.showModal(); document.body.classList.add('dialog-open'); });
byId('close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

const album=byId('album-dialog');let photoIndex=0;const photoCaptions=['Một lời hẹn trọn đời','Từ hôm nay, mình chung đôi','Nàng thơ của ngày hạnh phúc','Bên nhau, bình yên','Ngày tình yêu đơm hoa','Nắm tay nhau, đi tiếp'];
function renderPhoto(direction){byId('album-photo').src='assets/album-'+(photoIndex+1)+'.png';byId('album-photo').alt='Ảnh cưới '+(photoIndex+1)+' — '+photoCaptions[photoIndex];byId('album-counter').textContent=(photoIndex+1)+' / 6';byId('book-caption').textContent=photoCaptions[photoIndex];byId('album-prev').disabled=photoIndex===0;byId('album-next').disabled=photoIndex===5;const page=byId('book-page');page.classList.remove('turn-next','turn-prev');void page.offsetWidth;if(direction)page.classList.add(direction>0?'turn-next':'turn-prev');}
let turningPhoto=false;
function turnPhoto(step){const next=Math.max(0,Math.min(5,photoIndex+step));if(next===photoIndex||turningPhoto)return;const page=byId('book-page');const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced){photoIndex=next;renderPhoto(0);return;}turningPhoto=true;const sheet=page.cloneNode(true);sheet.removeAttribute('id');sheet.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));sheet.setAttribute('aria-hidden','true');sheet.className='book-page page-turn-layer '+(step>0?'next-sheet':'previous-sheet');if(step<0){sheet.querySelector('img').src='assets/album-'+(next+1)+'.png';sheet.querySelector('figcaption').textContent=(next+1)+' / 6';}if(step>0){photoIndex=next;renderPhoto(0);}page.appendChild(sheet);window.setTimeout(()=>{if(step<0){photoIndex=next;renderPhoto(0);}sheet.remove();turningPhoto=false;},560);}
function openAlbum(){renderPhoto(0);album.showModal();document.body.classList.add('dialog-open');}
byId('view-album').addEventListener('click',openAlbum);byId('view-album-inside').addEventListener('click',openAlbum);byId('close-album').addEventListener('click',()=>album.close());album.addEventListener('close',()=>document.body.classList.remove('dialog-open'));byId('album-prev').addEventListener('click',()=>turnPhoto(-1));byId('album-next').addEventListener('click',()=>turnPhoto(1));album.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();turnPhoto(1)}if(e.key==='ArrowLeft'){e.preventDefault();turnPhoto(-1)}});let swipeStart=null;byId('photo-book').addEventListener('touchstart',e=>{swipeStart={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY}},{passive:true});byId('photo-book').addEventListener('touchend',e=>{if(!swipeStart)return;const dx=e.changedTouches[0].clientX-swipeStart.x,dy=e.changedTouches[0].clientY-swipeStart.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))turnPhoto(dx<0?1:-1);swipeStart=null},{passive:true});
