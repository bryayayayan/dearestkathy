const envelope = document.querySelector('.envelope-wrapper');
const readMoreBtn = document.getElementById('readMoreBtn');
const backBtn = document.getElementById('backBtn');
const envelopeSection = document.getElementById('envelope-section');
const letterSection = document.getElementById('letter-section');

envelope.addEventListener('click', () => {
    envelope.classList.toggle('flap');
});

readMoreBtn.addEventListener('click', (e) => {
    e.preventDefault(); 
    envelopeSection.style.display = 'none';
    letterSection.style.display = 'block';
});

backBtn.addEventListener('click', (e) => {
    e.preventDefault(); 
    letterSection.style.display = 'none';
    envelopeSection.style.display = 'block';
});
