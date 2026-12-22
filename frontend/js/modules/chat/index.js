
import "./chat.css";

import { createSidebar } from "./sidebar.js";
import { createConversationList } from "./conversation-list.js";
import { createMessageView } from "./message-view.js";

export function renderChat(app) {
    app.innerHTML = `
        <div class="chat-layout">
            <aside class="chat-sidebar"></aside>
            <section class="conversation-panel"></section>
            <main class="message-panel"></main>
        </div>
    `;

    app.querySelector(".chat-sidebar")
        .appendChild(createSidebar());

    app.querySelector(".conversation-panel")
        .appendChild(createConversationList());

    app.querySelector(".message-panel")
        .appendChild(createMessageView());
}
