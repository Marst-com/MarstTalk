
const app = document.getElementById("app");

async function initializeApp() {
    try {
        app.innerHTML = `
            <div class="loading-screen">
                <h1>MarstTalk</h1>
                <p>Starting application...</p>
            </div>
        `;

        const router = await import("./core/router.js");

        router.initializeRouter();

    } catch (error) {
        console.error("MarstTalk initialization failed:", error);

        app.innerHTML = `
            <div style="
                padding:24px;
                background:#111014;
                color:white;
                min-height:100vh;
                box-sizing:border-box;
                font-family:sans-serif;
            ">
                <h2 style="color:#ff5555">
                    Startup Error
                </h2>

                <p>초기화 과정에서 오류가 발생했습니다.</p>

                <pre style="
                    white-space:pre-wrap;
                    overflow-wrap:anywhere;
                    background:#25212C;
                    padding:16px;
                    border-radius:10px;
                "></pre>

                <button onclick="location.reload()">
                    다시 시도
                </button>
            </div>
        `;

        app.querySelector("pre").textContent =
            error.stack || error.message || String(error);
    }
}

initializeApp();
