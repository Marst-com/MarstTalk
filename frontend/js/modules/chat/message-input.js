
export function createMessageInput() {
    const container = document.createElement("div");
    container.className = "message-composer";

    container.innerHTML = `
        <textarea
            class="message-textarea"
            placeholder="메시지를 입력하세요..."
            rows="1"
        ></textarea>

        <button class="send-message-button">➤</button>
    `;

    const textarea = container.querySelector("textarea");
    const sendButton = container.querySelector("button");

    function sendMessage() {
        const content = textarea.value.trim();

        if (!content) return;

        const messageView = container.closest(".message-content");
        const history = messageView?.querySelector(".message-history");

        if (!history) {
            console.error("Message history not found.");
            return;
        }

        const message = document.createElement("div");
        message.className = "message sent";

        const bubble = document.createElement("div");
        bubble.className = "message-bubble";
        bubble.textContent = content;

        const time = document.createElement("small");
        time.textContent = new Date().toLocaleTimeString("ko-KR", {
            hour: "2-digit",
            minute: "2-digit"
        });

        message.append(bubble, time);
        history.appendChild(message);

        textarea.value = "";
        history.scrollTop = history.scrollHeight;
        textarea.focus();
    }

    sendButton.addEventListener("click", sendMessage);

    textarea.addEventListener("keydown", event => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            sendMessage();
        }
    });

    return container;
}
