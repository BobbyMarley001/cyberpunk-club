async function loadGreeting() {
  const res = await fetch("/api/greeting");
  const data = await res.json();
  const greeting = document.getElementById("greeting");
  greeting.textContent = data.message;
  greeting.setAttribute("data-text", data.message);
  document.getElementById("time").textContent = "🕒 " + data.time;

  // Trigger glitch flash animation
  greeting.classList.remove("active");
  void greeting.offsetWidth; // reflow hack to restart animation
  greeting.classList.add("active");
}

document.getElementById("refresh").addEventListener("click", loadGreeting);
loadGreeting();
setInterval(loadGreeting, 5000);
