const puzzles = [
  { q: "Berapa 12 + 8 ?", a: "20" },
  { q: "Planet ke-3 dari Matahari?", a: "Bumi" },
  { q: "360° dibagi 4?", a: "90" },
  { q: "Bintang paling dekat dengan Bumi (selain Matahari)?", a: "Proxima Centauri" },
  { q: "5 x 7 ?", a: "35" }
];

let index = 0;

function loadPuzzle() {
  document.getElementById("question").innerText = puzzles[index].q;
}

function checkAnswer() {
  const userAnswer = document.getElementById("answer").value.trim();
  const result = document.getElementById("result");

  if (userAnswer.toLowerCase() === puzzles[index].a.toLowerCase()) {
    result.innerText = "✔️ Benar!";
    index++;

    if (index < puzzles.length) {
      setTimeout(() => {
        result.innerText = "";
        document.getElementById("answer").value = "";
        loadPuzzle();
      }, 1000);
    } else {
      result.innerText = "🎉 Semua puzzle selesai!";
    }
  } else {
    result.innerText = "❌ Salah, coba lagi!";
  }
}

loadPuzzle();