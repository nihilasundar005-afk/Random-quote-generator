const quotes = [
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi", category: "Motivation" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela", category: "Motivation" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", category: "Motivation" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain", category: "Success" },
  { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier", category: "Success" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson", category: "Motivation" },
  { text: "Happiness depends upon ourselves.", author: "Aristotle", category: "Happiness" },
  { text: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman", category: "Happiness" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon", category: "Life" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein", category: "Life" },
  { text: "Great things are done by a series of small things brought together.", author: "Vincent van Gogh", category: "Success" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James", category: "Motivation" },
  { text: "The purpose of our lives is to be happy.", author: "Dalai Lama", category: "Happiness" },
  { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey", category: "Life" },
  { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau", category: "Success" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe", category: "Motivation" },
  { text: "A journey of a thousand miles begins with a single step.", author: "Lao Tzu", category: "Life" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama", category: "Happiness" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan", category: "Success" },
  { text: "It is never too late to be what you might have been.", author: "George Eliot", category: "Life" }
];

let currentQuote = quotes[0];
let activeCategory = "All";
let shown = 1;
let favorites = JSON.parse(localStorage.getItem("dailySparkFavorites") || "[]");

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const quoteCategory = document.getElementById("quoteCategory");
const toast = document.getElementById("toast");

function displayQuote(quote) {
  currentQuote = quote;
  quoteText.textContent = quote.text;
  quoteAuthor.textContent = "— " + quote.author;
  quoteCategory.textContent = quote.category;
  document.getElementById("shownCount").textContent = shown;
  document.getElementById("favoriteBtn").textContent = isFavorite(quote) ? "♥" : "♡";
}

function isFavorite(quote) {
  return favorites.some(item => item.text === quote.text && item.author === quote.author);
}

function newQuote() {
  const pool = activeCategory === "All" ? quotes : quotes.filter(q => q.category === activeCategory);
  const choices = pool.filter(q => q.text !== currentQuote.text);
  const next = choices.length ? choices[Math.floor(Math.random() * choices.length)] : pool[0];
  shown++;
  displayQuote(next);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1900);
}

document.getElementById("newQuoteBtn").addEventListener("click", newQuote);

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest(".filter");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeCategory = button.dataset.category;
  newQuote();
});

document.getElementById("copyBtn").addEventListener("click", async () => {
  const text = `"${currentQuote.text}" — ${currentQuote.author}`;
  try { await navigator.clipboard.writeText(text); showToast("Quote copied!"); }
  catch { showToast("Copy isn't available in this browser."); }
});

document.getElementById("shareBtn").addEventListener("click", async () => {
  const text = `"${currentQuote.text}" — ${currentQuote.author}`;
  if (navigator.share) {
    try { await navigator.share({ title: "Daily Spark Quote", text }); }
    catch (error) { if (error.name !== "AbortError") showToast("Sharing was not completed."); }
  } else {
    try { await navigator.clipboard.writeText(text); showToast("Sharing unavailable — quote copied instead."); }
    catch { showToast("Sharing isn't available in this browser."); }
  }
});

document.getElementById("favoriteBtn").addEventListener("click", () => {
  if (isFavorite(currentQuote)) {
    favorites = favorites.filter(item => !(item.text === currentQuote.text && item.author === currentQuote.author));
    showToast("Removed from favorites");
  } else {
    favorites.push(currentQuote);
    showToast("Added to favorites");
  }
  localStorage.setItem("dailySparkFavorites", JSON.stringify(favorites));
  renderFavorites();
  displayQuote(currentQuote);
});

function renderFavorites() {
  const list = document.getElementById("favoriteList");
  document.getElementById("savedCount").textContent = favorites.length;
  list.innerHTML = "";
  if (!favorites.length) {
    list.innerHTML = '<p class="empty">Your favorite quotes will appear here. Tap the ♡ button to save one.</p>';
    return;
  }
  favorites.forEach(item => {
    const button = document.createElement("button");
    button.className = "favorite-item";
    button.textContent = "“" + item.text + "”";
    const small = document.createElement("small");
    small.textContent = "— " + item.author;
    button.appendChild(small);
    button.addEventListener("click", () => displayQuote(item));
    list.appendChild(button);
  });
}

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.getElementById("themeBtn").textContent = document.body.classList.contains("dark") ? "☀" : "☾";
});

document.getElementById("downloadBtn").addEventListener("click", () => {
  const canvas = document.createElement("canvas");
  canvas.width = 1200; canvas.height = 800;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 1200, 800);
  gradient.addColorStop(0, "#f3edff"); gradient.addColorStop(1, "#d9caff");
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 1200, 800);
  ctx.fillStyle = "rgba(255,255,255,.88)";
  ctx.beginPath(); ctx.roundRect(85, 75, 1030, 650, 38); ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = "#7556d9"; ctx.font = "bold 24px Arial";
  ctx.fillText("A LITTLE INSPIRATION GOES A LONG WAY", 600, 180);
  ctx.fillStyle = "#292342"; ctx.font = "46px Georgia";
  wrapText(ctx, "“" + currentQuote.text + "”", 600, 345, 850, 64);
  ctx.fillStyle = "#7556d9"; ctx.font = "bold 27px Arial";
  ctx.fillText("— " + currentQuote.author, 600, 590);
  ctx.fillStyle = "#8a829e"; ctx.font = "18px Arial";
  ctx.fillText("DAILY SPARK  ✦", 600, 670);
  const link = document.createElement("a");
  link.download = "daily-spark-quote.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast("Quote image saved!");
});

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "", lines = [];
  for (const word of words) {
    const test = line + word + " ";
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line.trim()); line = word + " ";
    } else line = test;
  }
  lines.push(line.trim());
  const startY = y - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((part, i) => ctx.fillText(part, x, startY + i * lineHeight));
}

document.getElementById("quoteCount").textContent = quotes.length;
renderFavorites();
displayQuote(currentQuote);