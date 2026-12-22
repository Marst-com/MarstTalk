
import { initializeRouter } from "./core/router.js";

async function initializeApp() {
    const app = document.getElementById("app");

    try {
        app.innerHTML = `
            <main class="loading-screen">
                <h1>MarstTalk</h1>
                <p>Starting...</p>
            </main>
        `;

        initializeRouter();

    } catch (error) {
        console.error(error);

        app.innerHTML = `
            <main class="loading-screen">
                <h1>MarstTalk</h1>
                <p>Application failed to start.</p>
                <button onclick="location.reload()">
                    Retry
                </button>
            </main>
        `;
    }
}

initializeApp();
