
export function createSidebar() {
    const sidebar = document.createElement("nav");
    sidebar.className = "sidebar-content";

    sidebar.innerHTML = `
        <div class="sidebar-logo">M</div>

        <div class="sidebar-menu">
            <button class="sidebar-button active" title="채팅">
                <span>💬</span>
            </button>

            <button class="sidebar-button" title="친구">
                <span>👥</span>
            </button>

            <button class="sidebar-button" title="알림">
                <span>🔔</span>
            </button>
        </div>

        <div class="sidebar-bottom">
            <button class="sidebar-button" title="설정">
                <span>⚙️</span>
            </button>

            <div class="profile-avatar">M</div>
        </div>
    `;

    return sidebar;
}
