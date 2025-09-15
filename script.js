const synth = new Tone.Synth().toDestination();

// Chinese-English comparison table
const dict = {
  对酒当歌: "Before wine, sing a song!",
  人生几何: "How can life last long?",
  譬如朝露: "Dissipated like morning dew,",
  去日苦多: "Happy time is woefully gone.",
  慨当以慷: "Noble ideas soar and overflow",
  忧思难忘: "Innermost concerns keep in mind",
  何以解忧: "How to drown such grief and sorrow?",
  唯有杜康: "Best resort to Du Kang Wine.",
};

let currentLine = null; // Remember which line is displaying English
document.querySelectorAll(".line").forEach((line) => {
  // Save both Chinese and English to your phone
  line.dataset.chinese = line.textContent;
  line.dataset.english = dict[line.textContent];

  // Create a span to hold English
  const span = document.createElement("span");
  span.className = "english-overlay";
  span.textContent = line.dataset.english;
  line.appendChild(span);

  // Click event
  line.addEventListener("click", async () => {
    await Tone.start(); // The browser requires unlocking first
    synth.triggerAttackRelease(line.dataset.note, "8n");

    // Switch to English display
    if (currentLine === line) {
      span.classList.remove("show");
      currentLine = null;
    } else {
      if (currentLine) {
        currentLine.querySelector(".english-overlay").classList.remove("show");
      }
      span.classList.add("show");
      currentLine = line;
    }

    // Random color change
    const hue = Math.random() * 360;
    line.style.color = `hsl(${hue}, 100%, 70%)`;
  });
});

const lines = Array.from(document.querySelectorAll(".line"));
// Three functions
document.getElementById("play").onclick = () => playLines(lines);
document.getElementById("reverse").onclick = () =>
  playLines([...lines].reverse());
document.getElementById("random").onclick = () =>
  playLines([...lines].sort(() => 0.5 - Math.random()));

async function playLines(arr) {
  await Tone.start();
  let i = 0;
  const timer = setInterval(() => {
    if (i >= arr.length) {
      clearInterval(timer);
      return;
    }
    const nowLine = arr[i];
    synth.triggerAttackRelease(nowLine.dataset.note, "8n");
    nowLine.style.color = `hsl(${Math.random() * 360}, 100%, 70%)`;
    i++;
  }, 500);
}
