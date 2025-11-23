let time = 5 * 60 * 60; // seconds
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    const countdown = setInterval(() => {
      if (time <= 0) {
        clearInterval(countdown);
        if(hoursEl) hoursEl.innerText = '00';
        if(minutesEl) minutesEl.innerText = '00';
        if(secondsEl) secondsEl.innerText = '00';
        return;
      }
      const h = Math.floor(time / 3600);
      const m = Math.floor((time % 3600) / 60);
      const s = time % 60;

      if(hoursEl) hoursEl.innerText = String(h).padStart(2,'0');
      if(minutesEl) minutesEl.innerText = String(m).padStart(2,'0');
      if(secondsEl) secondsEl.innerText = String(s).padStart(2,'0');

      time--;
    }, 1000);

    // ---------- Thumbnails (change main image) ----------
    document.addEventListener('DOMContentLoaded', () => {
      const mainImage = document.getElementById('main-product-image');
      const thumbs = document.querySelectorAll('.thumbnail');

      thumbs.forEach(t => {
        t.addEventListener('click', () => {
          // fade effect
          mainImage.style.transition = 'opacity .18s ease';
          mainImage.style.opacity = 0;
          setTimeout(() => {
            const newSrc = t.getAttribute('data-full-image') || t.src;
            mainImage.src = newSrc;
            mainImage.style.opacity = 1;
          }, 160);

          // active state
          thumbs.forEach(x => x.classList.remove('active'));
          t.classList.add('active');
        });
      });

      // BUY button action
      const buyBtn = document.querySelector('.buy-button');
      if(buyBtn){
        buyBtn.addEventListener('click', () => {
          const active = document.querySelector('.thumbnail.active');
          const color = active ? active.getAttribute('data-color') : 'Selected';
          alert(`You have selected color: ${color}\n(Checkout simulation)`);
        });
      }
    });
    let btnUp = document.getElementById("btnUp");

window.addEventListener("scroll", function() {
    if (window.scrollY > 400) {
        btnUp.style.display = "flex";
    } else {
        btnUp.style.display = "none";
    }
});

btnUp.onclick = function() {
    window.scrollTo({top: 0, behavior: "smooth"});
};

