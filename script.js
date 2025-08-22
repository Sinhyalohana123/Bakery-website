document.addEventListener("DOMContentLoaded", () => {
  const videoBox = document.querySelector(".video");
  let intervalId = null;

  // Click to toggle continuous hearts
  videoBox.addEventListener("click", () => {
    if (intervalId) {
      // Stop if already running
      clearInterval(intervalId);
      intervalId = null;
    } else {
      // Start continuous hearts
      intervalId = setInterval(() => {
        const emoji = document.createElement("div");
        emoji.classList.add("emoji");
        emoji.textContent = "❤️";  // only heart
        emoji.style.left = Math.random() * 90 + "%"; 
        emoji.style.bottom = "10px";
        videoBox.appendChild(emoji);

        setTimeout(() => {
          emoji.remove();
        }, 3000);
      }, 400); // every 0.4s ek heart niklega
    }
  });
});
const galleryBox = document.querySelector('.gallery_box');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

nextBtn.addEventListener('click', () => {
    galleryBox.scrollBy({ left: 320, behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
    galleryBox.scrollBy({ left: -320, behavior: 'smooth' });
});

video.addEventListener("ended", () => {
  exploreBtn.classList.add("show");
});
const form = document.getElementById("contactForm");
const overlay = document.getElementById("successOverlay");
const closeBtn = document.querySelector(".closeBtn");

// Show overlay on submit
form.addEventListener("submit", function(e){
  e.preventDefault();   // stop mailto for demo
  overlay.style.display = "flex";
  form.reset();
});

// Close overlay
closeBtn.addEventListener("click", function(){
  overlay.style.display = "none";
});
