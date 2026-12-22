
import { createMessageInput } from "./message-input.js";

export function createMessageView() {
    const view = document.createElement("section");
    view.className = "message-content";

    view.innerHTML = `
        <header class="message-header">
            <div class="message-user">
                <div class="conversation-avatar">M</div>
                <div>
                    <strong>Marst</strong>
                    <small>온라인</small>
                </div>
            </div>

            <div class="message-actions">
                <button title="검색">⌕</button>
                <button title="정보">ⓘ</button>
            </div>
        </header>

        <div class="message-history">
            <div class="chat-date">오늘</div>

            <div class="message received">
                <div class="message-bubble">
                    안녕! MarstTalk에 온 걸 환영해.
                </div>
                <small>09:30</small>
            </div>

            <div class="message sent">
                <div class="message-bubble">
                    오, 드디어 메신저 UI가 만들어지고 있네 ㅋㅋ
                </div>
                <small>09:31</small>
            </div>

            <div class="message received">
                <div class="message-bubble">
                    앞으로 여기에 다양한 기능을 추가하자!
                </div>
                <small>09:32</small>
            </div>
        </div>

        <div class="message-input-container"></div>
    `;

    view.querySelector(".message-input-container")
        .appendChild(createMessageInput());

    return view;
}
