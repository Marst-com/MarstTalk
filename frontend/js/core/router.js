
import { renderChat } from "../modules/chat/index.js";

export function initializeRouter() {
    const app = document.getElementById("app");

    if (!app) {
        throw new Error("App root element not found.");
    }

    renderChat(app);
}
