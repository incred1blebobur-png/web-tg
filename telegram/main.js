
const chats = document.querySelectorAll(".chat");
const header = document.querySelector(".header h3");
const messages = document.querySelector(".messages");
const input = document.querySelector(".message-input input");
const sendBtn = document.querySelector(".message-input button");

let currentChat = null;

// Переключение чатов
chats.forEach(chat => {
    chat.addEventListener("click", () => {

        chats.forEach(item => item.style.background = "");

        chat.style.background = "#2b5278";

        currentChat = chat;

        const name = chat.querySelector("h3").textContent;

        header.textContent = name;

        messages.innerHTML = "";

        const welcome = document.createElement("div");
        welcome.textContent = "Начало переписки с " + name;
        welcome.style.color = "#aebac5";

        messages.appendChild(welcome);

        input.focus();
    });
});

// Отправка сообщения
function sendMessage() {

    const text = input.value.trim();

    if (text === "") return;

    if (!currentChat) {
        alert("Сначала выберите чат!");
        return;
    }

    const message = document.createElement("div");

    message.textContent = text;

    message.style.background = "#2b5278";
    message.style.padding = "12px 16px";
    message.style.borderRadius = "12px";
    message.style.maxWidth = "70%";
    message.style.alignSelf = "flex-end";
    message.style.margin = "8px 15px";
    message.style.overflowWrap = "anywhere";

    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;

    // Обновляем последнее сообщение
    currentChat.querySelector("p").textContent = "Вы: " + text;

    input.value = "";
    input.focus();
}

// Кнопка отправки
sendBtn.addEventListener("click", sendMessage);

// Enter для отправки
input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});
