import { renderChat } from "../modules/chat/index.js";

export function initializeRouter() {
    const app = document.getElementById("app");
    renderChat(app);
}
