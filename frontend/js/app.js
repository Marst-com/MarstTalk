
import { initializeRouter } from "./core/router.js";

async function initializeApp() {
    console.log("MarstTalk initializing...");

    initializeRouter();

    console.log("MarstTalk initialized.");
}

initializeApp().catch(error => {
    console.error("Application initialization failed:", error);
});
