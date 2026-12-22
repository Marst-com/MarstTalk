
export function createConversationList() {
    const panel = document.createElement("div");
    panel.className = "conversation-content";

    const conversations = [
        {
            name: "Marst",
            message: "MarstTalk에 오신 것을 환영합니다.",
            time: "09:30",
            unread: 2,
            avatar: "M"
        },
        {
            name: "NEX",
            message: "ㅋㅋㅋ 뭐함?",
            time: "어제",
            unread: 0,
            avatar: "N"
        },
        {
            name: "개발팀",
            message: "프로젝트 진행 상황 공유",
            time: "월요일",
            unread: 0,
            avatar: "D"
        }
    ];

    panel.innerHTML = `
        <header class="conversation-header">
            <h2>메시지</h2>
            <button class="new-chat-button">＋</button>
        </header>

        <input
            class="conversation-search"
            placeholder="대화 검색..."
            type="search"
        />

        <div class="conversation-items">
            ${conversations.map((chat, index) => `
                <button class="conversation-item ${index === 0 ? "active" : ""}"
                    data-index="${index}">
                    <div class="conversation-avatar">
                        ${chat.avatar}
                    </div>

                    <div class="conversation-info">
                        <div class="conversation-top">
                            <strong>${chat.name}</strong>
                            <small>${chat.time}</small>
                        </div>

                        <div class="conversation-bottom">
                            <span>${chat.message}</span>
                            ${chat.unread
                                ? `<small class="unread-count">${chat.unread}</small>`
                                : ""}
                        </div>
                    </div>
                </button>
            `).join("")}
        </div>
    `;

    return panel;
}
