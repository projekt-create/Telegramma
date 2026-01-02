const socket = new WebSocket("ws://localhost:8080");

const messages = document.getElementById("messages");
const input = document.getElementById("messageInput");

socket.onmessage = (event) => {
  const msg = document.createElement("div");
  msg.className = "message";
  msg.innerHTML = `
  <span class="span">${localStorage.getItem("name")}</span>
  <p>${event.data}</p>
  <span class="time">${new Date().toLocaleTimeString()}</span>
  `
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
};

function sendMessage() {
  if (input.value.trim() !== "") {
    socket.send(input.value);
    input.value = "";
  }
}

// Enter bilan yuborish
input.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMessage();
});
