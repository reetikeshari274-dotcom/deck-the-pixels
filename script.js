const views = {
  card: {
    src: "holiday-card.jpg",
    caption: "Final holiday greeting card with custom typography and avatar blend."
  },
  sweater: {
    src: "sweater-avatar.jpg",
    caption: "Sweater base with personal avatar blended inside the knitted chai mug."
  },
  layers: {
    src: "layers-panel.png",
    caption: "Photoshop Web Layers panel showing Sweater_Base, My_Avatar, and text layers."
  }
};

function showCard(key, btn) {
  document.getElementById("display-img").src = views[key].src;
  document.getElementById("caption").textContent = views[key].caption;

  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

function copyGreeting() {
  navigator.clipboard.writeText("Happy Holidays — Powered by Chai & Chaos!");
  document.getElementById("copy-msg").textContent = "Greeting copied!";
}