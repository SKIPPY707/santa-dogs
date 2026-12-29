const messageInput = document.getElementById("message");
const nameInput = document.getElementById("petName");
const previewText = document.getElementById("previewText");
const previewName = document.getElementById("previewName");
const previewImage = document.getElementById("previewImage");
const charCount = document.getElementById("charCount");
const statusMessage = document.getElementById("statusMessage");
let selectedImage = "images/christmas-pugs.webp";
let selectedAlt = "Christmas pugs";

function updatePreview() {
  previewText.textContent = messageInput.value.trim() || "A little Christmas thank-you from a very good furry friend.";
  previewName.textContent = nameInput.value.trim() || "Your good little friend 🐾";
  charCount.textContent = `${messageInput.value.length}/240`;
}
messageInput.addEventListener("input", updatePreview);
nameInput.addEventListener("input", updatePreview);

document.querySelectorAll(".pet-choice").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".pet-choice").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    selectedImage = button.dataset.image;
    selectedAlt = button.dataset.alt;
    previewImage.src = selectedImage;
    previewImage.alt = selectedAlt;
    statusMessage.textContent = "";
  });
});

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

document.getElementById("downloadBtn").addEventListener("click", async () => {
  const button = document.getElementById("downloadBtn");
  button.disabled = true;
  button.textContent = "Preparing your Christmas card…";
  statusMessage.textContent = "";
  try {
    const pet = await loadImage(selectedImage);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = 1200;
    canvas.height = 1500;

    // Warm paper background and decorative border.
    ctx.fillStyle = "#fff9eb";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#d7bd83";
    ctx.lineWidth = 8;
    ctx.strokeRect(30, 30, 1140, 1440);
    ctx.strokeStyle = "#eadcb9";
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, 1104, 1404);

    // Header.
    ctx.fillStyle = "#173b2b";
    ctx.fillRect(50, 50, 1100, 100);
    ctx.fillStyle = "#f8edcf";
    ctx.textAlign = "center";
    ctx.font = "bold 30px Georgia";
    ctx.fillText("✦  SANTA'S GOOD PAWS  ✦", 600, 112);

    // Pet image crop.
    const x = 90, y = 190, w = 1020, h = 650;
    const scale = Math.max(w / pet.width, h / pet.height);
    const sw = w / scale, sh = h / scale;
    const sx = (pet.width - sw) / 2, sy = (pet.height - sh) / 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.drawImage(pet, sx, sy, sw, sh, x, y, w, h);
    ctx.restore();

    // Nice-list ribbon.
    ctx.fillStyle = "#b8323a";
    ctx.fillRect(90, 190, 300, 54);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "left";
    ctx.font = "bold 20px Arial";
    ctx.fillText("ON THE NICE LIST", 115, 225);

    // Message and signature.
    ctx.textAlign = "center";
    ctx.fillStyle = "#c09548";
    ctx.font = "28px Georgia";
    ctx.fillText("✦     ✧     ✦", 600, 910);
    ctx.fillStyle = "#173b2b";
    ctx.font = "bold 58px Georgia";
    ctx.fillText("Dear Santa,", 600, 990);

    const raw = messageInput.value.trim() || "Thank you for all my lovely Christmas gifts!";
    const maxWidth = 920;
    let fontSize = 32;
    let lines = [];
    function wrapText(text, size) {
      ctx.font = `${size}px Arial`;
      const words = text.split(/\s+/);
      const result = [];
      let line = "";
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && line) {
          result.push(line);
          line = word;
        } else line = test;
      }
      if (line) result.push(line);
      return result;
    }
    lines = wrapText(raw, fontSize);
    while (lines.length > 5 && fontSize > 23) {
      fontSize -= 2;
      lines = wrapText(raw, fontSize);
    }
    ctx.font = `${fontSize}px Arial`;
    ctx.fillStyle = "#53645a";
    const lineHeight = fontSize * 1.55;
    const startY = 1070 - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach((line, index) => ctx.fillText(line, 600, startY + index * lineHeight));

    ctx.fillStyle = "#7b887e";
    ctx.font = "italic 25px Georgia";
    ctx.fillText("With love & wet-nosed kisses,", 600, 1285);
    ctx.fillStyle = "#b8323a";
    ctx.font = "bold 30px Georgia";
    const signoff = nameInput.value.trim() || "Your good little friend 🐾";
    ctx.fillText(signoff, 600, 1335);

    ctx.fillStyle = "#173b2b";
    ctx.fillRect(50, 1380, 1100, 70);
    ctx.fillStyle = "#f8edcf";
    ctx.font = "bold 18px Arial";
    ctx.fillText("CHRISTMAS 2026     ♥     MADE WITH PAWS & LOVE", 600, 1424);

    const link = document.createElement("a");
    link.download = "santas-good-paws-christmas-card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    statusMessage.textContent = "Your card is ready — Merry Christmas! 🎄";
  } catch (error) {
    statusMessage.textContent = "Sorry, the card could not be created. Please try again.";
  } finally {
    button.disabled = false;
    button.innerHTML = "<span>⬇</span> Download my Christmas card";
  }
});

document.getElementById("copyAddress").addEventListener("click", async () => {
  const address = document.getElementById("coinAddress").textContent.trim();
  const copyStatus = document.getElementById("copyStatus");
  try {
    await navigator.clipboard.writeText(address);
    copyStatus.textContent = "Address copied!";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(document.getElementById("coinAddress"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = "Select and copy the address above.";
  }
});

updatePreview();
