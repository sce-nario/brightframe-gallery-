
// Small gallery script: filtering + lightbox
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.card');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightbox-img');
const lbTitle = document.getElementById('lightbox-title');
const lbDesc = document.getElementById('lightbox-desc');


// filter logic
chips.forEach(chip=>{
chip.addEventListener('click', ()=>{
chips.forEach(c=>c.classList.remove('active'));
chip.classList.add('active');
const cat = chip.dataset.cat;
cards.forEach(card=>{
if(cat === 'all' || card.dataset.cat === cat) card.style.display = '';
else card.style.display = 'none';
})
})
})


// open lightbox
function openLightbox(card){
const img = card.querySelector('img');
lbImg.src = img.src.replace('/800/600', '/1200/900'); // larger version from picsum
lbImg.alt = img.alt || card.dataset.title || '';
lbTitle.textContent = card.dataset.title || '';
lbDesc.textContent = card.dataset.desc || '';
lightbox.classList.add('show');
lightbox.setAttribute('aria-hidden','false');
document.body.style.overflow='hidden';
}


function closeLightbox(){
lightbox.classList.remove('show');
lightbox.setAttribute('aria-hidden','true');
document.body.style.overflow='';
lbImg.src = '';
}


cards.forEach(card=>{
card.addEventListener('click', ()=>openLightbox(card));
card.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') openLightbox(card) });
})


// close lightbox on overlay click or ESC
lightbox.addEventListener('click', (e)=>{ if(e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeLightbox(); });


// scroll helper
function scrollToGallery(){ document.getElementById('gallery').scrollIntoView({behavior:'smooth'}); }


// year auto-update
document.getElementById('year').textContent = new Date().getFullYear();


// Gallery filtering
document.querySelectorAll(".filters .chip").forEach(button => {
  button.addEventListener("click", () => {
    // Remove active class from all filter buttons
    document.querySelectorAll(".filters .chip").forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    const category = button.getAttribute("data-cat");
    document.querySelectorAll(".gallery .card").forEach(card => {
      if (category === "all" || card.getAttribute("data-cat") === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});
