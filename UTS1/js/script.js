// Form submit alert
document.getElementById('contact-form')?.addEventListener('submit', function(e){
  e.preventDefault();
  alert("Terima kasih, pesan Anda telah terkirim!");
  this.reset();
});

// Contoh interaksi: tampilkan tanggal
window.addEventListener('load', function(){
  const footer = document.querySelector('.footer');
  const date = new Date();
  const p = document.createElement('p');
  p.textContent = `Hari ini: ${date.toLocaleDateString()}`;
  footer.appendChild(p);
});
// Ubah warna background
function changeBackground(color) {
  document.body.style.backgroundColor = color;
}

// Jam real-time
function updateClock() {
  const clock = document.getElementById('clock');
  const now = new Date();
  const hours = String(now.getHours()).padStart(2,'0');
  const minutes = String(now.getMinutes()).padStart(2,'0');
  const seconds = String(now.getSeconds()).padStart(2,'0');
  clock.textContent = `${hours}:${minutes}:${seconds}`;
}

// Jalankan update setiap detik
setInterval(updateClock, 1000);
updateClock(); // panggil sekali agar langsung muncul
