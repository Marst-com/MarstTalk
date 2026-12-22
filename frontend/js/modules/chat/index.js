
import { createSidebar } from "./sidebar.js";
import { createConversationList } from "./conversation-list.js";
import { createMessageView } from "./message-view.js";

export function renderChat(app) {
    app.innerHTML = "";

    const layout = document.createElement("div");
    layout.className = "chat-layout";

    const sidebar = document.createElement("aside");
    sidebar.className = "chat-sidebar";
    sidebar.appendChild(createSidebar());

    const conversations = document.createElement("section");
    conversations.className = "conversation-panel";
    conversations.appendChild(createConversationList());

    const messages = document.createElement("main");
    messages.className = "message-panel";
    messages.appendChild(createMessageView());

    layout.append(sidebar, conversations, messages);
    app.appendChild(layout);
}
