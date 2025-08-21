let currentCategory = [];
let currentIndex = 0;
let flipped = false;

function loadCategory(category) {
  currentCategory = words[category];
  currentIndex = 0;
  showCard();
}

function showCard() {
  if (currentCategory.length === 0) return;
  const card = currentCategory[currentIndex];
  document.getElementById('front').innerHTML = card.hanzi + "<br><small>" + card.pinyin + "</small>";
  document.getElementById('back').innerHTML = card.thai + "<br>(" + card.english + ")";
  flipped = false;
  document.getElementById('flashcard').style.transform = "rotateY(0deg)";
}

function flipCard() {
  const flashcard = document.getElementById('flashcard');
  if (!flipped) {
    flashcard.style.transform = "rotateY(180deg)";
    flipped = true;
  } else {
    currentIndex = (currentIndex + 1) % currentCategory.length;
    showCard();
  }
}