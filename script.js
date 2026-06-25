const socket = io();

const input = document.getElementById("message");
const messages = document.getElementById("messages");

function sendMessage() {
    if (input.value.trim() === "") return;

    socket.emit("chat message", input.value);
    input.value = "";
}

socket.on("chat message", (msg) => {
    const li = document.createElement("li");
    li.textContent = msg;
    messages.appendChild(li);

    messages.scrollTop = messages.scrollHeight;
});