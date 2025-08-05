const fonts = [
  'Roboto', 'Lobster', 'Pacifico', 'Anton', 'Playfair Display', 'Orbitron', 'Indie Flower',
  'Bebas Neue', 'Raleway', 'Oswald', 'Great Vibes', 'Quicksand', 'Merriweather',
  'Comfortaa', 'Fredoka', 'Abril Fatface', 'Zilla Slab', 'Fjalla One', 'PT Serif',
  'Oxygen', 'Kanit', 'Titillium Web', 'Archivo Black', 'Baloo 2', 'Courgette',
  'Fira Sans', 'Gruppo', 'Manrope', 'Mukta', 'Russo One', 'Signika', 'Varela Round',
  'Yanone Kaffeesatz', 'Arvo', 'Asap', 'Cabin', 'Caveat', 'Chakra Petch', 'Chivo',
  'Didact Gothic', 'Exo 2', 'Heebo', 'Jost', 'Lexend', 'Libre Baskerville', 'Montserrat',
  'Noto Sans', 'Overpass', 'Pathway Extreme', 'Prompt', 'Questrial', 'Righteous',
  'Rubik', 'Space Grotesk', 'Ubuntu'
];

const count = 500;
const container = document.getElementById("container");

function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let j = 0; j < 6; j++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

const heartSymbols = ['❤️', '💛', '💚', '💙', '🧡', '💜', '🤎', '🩷', '🤍'];

const name1 = "Moamal";
const name2 = "Aya";

for (let i = 0; i < count; i++) {
  const wrapper = document.createElement('div');
  wrapper.className = 'line';

  const leftHeart = document.createElement('span');
  leftHeart.className = 'heart-icon';
  leftHeart.textContent = heartSymbols[i % heartSymbols.length];
  leftHeart.style.color = getRandomColor();

  const leftName = document.createElement('span');
  leftName.className = 'name';
  leftName.textContent = name1;
  leftName.style.color = getRandomColor();

  const text = document.createElement('span');
  const font = fonts[i % fonts.length];
  text.className = 'font-line';
  text.textContent = '2009';
  text.style.fontFamily = `'${font}', sans-serif`;
  text.style.color = getRandomColor();

  const rightName = document.createElement('span');
  rightName.className = 'name';
  rightName.textContent = name2;
  rightName.style.color = getRandomColor();

  const rightHeart = document.createElement('span');
  rightHeart.className = 'heart-icon';
  rightHeart.textContent = heartSymbols[(i + 3) % heartSymbols.length];
  rightHeart.style.color = getRandomColor();

  wrapper.appendChild(leftHeart);
  wrapper.appendChild(leftName);
  wrapper.appendChild(text);
  wrapper.appendChild(rightName);
  wrapper.appendChild(rightHeart);

  container.appendChild(wrapper);
}

function smoothAutoScroll(speed = 1) {
  let animationId;

  function step() {
    window.scrollBy(0, speed);

    if ((window.innerHeight + window.scrollY) < document.body.offsetHeight) {
      animationId = requestAnimationFrame(step);
    } else {
      cancelAnimationFrame(animationId);
    }
  }

  // Start after short delay
  setTimeout(() => {
    requestAnimationFrame(step);
  }, 500);
}

window.onload = () => {
  smoothAutoScroll(1.5); // جرب 1 أو 1.5 أو 2 حسب النعومة التي تريدها
};

