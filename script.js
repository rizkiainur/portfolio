// Typewriter Animation
const typewriter = document.querySelector('.typewriter');
const words = ["Learning Together,", "Inspiring Success"];
let i = 0;
let j = 0;
let isDeleting = false;

function type() {
  const current = words[i];
  const displayed = current.substring(0, j);
  typewriter.textContent = displayed + (j % 2 === 0 ? '|' : '');

  if (!isDeleting && j < current.length) {
    j++;
    setTimeout(type, 120);
  } else if (isDeleting && j > 0) {
    j--;
    setTimeout(type, 60);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) i = (i + 1) % words.length;
    setTimeout(type, 800);
  }
}
type();
