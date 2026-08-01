/* =========================================================
   LETTER.JS — page controller for pages/letter.html
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const seal = document.getElementById('envelope-seal');
  const paper = document.getElementById('letter-paper');
  const bodyEl = document.getElementById('letter-body');
  const sigEl = document.getElementById('letter-signature');

  const letter = LoveData.getLetter();
  bodyEl.textContent = letter.body;
  sigEl.textContent = letter.signature;

  seal.addEventListener('click', () => {
    seal.style.display = 'none';
    paper.classList.add('open');
  });
});
