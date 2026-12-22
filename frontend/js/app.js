
import { initializeRouter } from "./core/router.js";

function initializeApp() {
    const app = document.getElementById("app");

    try {
        initializeRouter();
    } catch (error) {
        console.error(error);

        app.innerHTML = `
            <div style="
                padding: 24px;
                color: white;
                background: #111014;
                min-height: 100vh;
                box-sizing: border-box;
                font-family: sans-serif;
            ">
                <h2 style="color: #ff5555;">
                    MarstTalk Startup Error
                </h2>

                <p>애플리케이션 시작에 실패했습니다.</p>

                <pre style="
                    padding: 15px;
                    background: #25212C;
                    border-radius: 10px;
                    white-space: pre-wrap;
                    overflow-wrap: anywhere;
                ">${String(error.stack || error.message || error)}</pre>

                <button onclick="location.reload()">
                    다시 시도
                </button>
            </div>
        `;
    }
}

initializeApp();
