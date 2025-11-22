const overlay = document.getElementById("overlay");

function dismissPanel() {
  overlay.style.opacity = "0";
  overlay.style.transform = "scale(1.02)";
  setTimeout(() => {
    overlay.style.display = "none";
  }, 180);
}

function confirmPanel() {
  const name = document.getElementById("name").value || "Player";
  alert(`${name} info confirmed.`);
}
