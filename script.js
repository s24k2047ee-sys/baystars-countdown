// ターゲット日時データ
// ※本番環境ではAPI等から取得する想定です
const nextGameDate = new Date("2026-05-10T18:00:00+09:00").getTime();

// ファンクラブ階級ごとの発売日データ
const ticketReleases = [
    { rank: "VVIP枠", date: "2026-05-15T12:00:00+09:00", icon: "👑" },
    { rank: "VIP枠", date: "2026-05-16T12:00:00+09:00", icon: "💎" },
    { rank: "エグゼクティブ枠", date: "2026-05-17T12:00:00+09:00", icon: "🏆" },
    { rank: "ゴールド枠", date: "2026-05-18T12:00:00+09:00", icon: "🥇" },
    { rank: "レギュラー枠", date: "2026-05-19T12:00:00+09:00", icon: "🥈" },
    { rank: "キッズ枠 / 一般", date: "2026-05-20T12:00:00+09:00", icon: "🎫" }
];

// 背景の星屑を生成する機能
function initStars() {
    const container = document.getElementById('stars-container');
    const starCount = 50; // 星の数

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // ランダムな位置・サイズ・アニメーション時間を設定
        const size = Math.random() * 3 + 1;
        const left = Math.random() * 100;
        const durationTwinkle = Math.random() * 3 + 1;
        const durationFloat = Math.random() * 20 + 10;
        const delay = Math.random() * 10;
        
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${left}%`;
        star.style.animationDuration = `${durationTwinkle}s, ${durationFloat}s`;
        star.style.animationDelay = `${delay}s, ${delay}s`;
        
        container.appendChild(star);
    }
}

// チケットカードを動的に生成する機能
function renderTicketCards() {
    const grid = document.getElementById('ticket-grid');
    
    ticketReleases.forEach((ticket, index) => {
        const dateObj = new Date(ticket.date);
        const formattedDate = `${dateObj.getFullYear()}.${String(dateObj.getMonth() + 1).padStart(2, '0')}.${String(dateObj.getDate()).padStart(2, '0')} ${String(dateObj.getHours()).padStart(2, '0')}:${String(dateObj.getMinutes()).padStart(2, '0')}`;
        
        const card = document.createElement('div');
        card.classList.add('ticket-card');
        card.innerHTML = `
            <div class="rank-name">
                ${ticket.rank} <span class="rank-icon">${ticket.icon}</span>
            </div>
            <div class="release-date">発売日時: ${formattedDate}</div>
            <div class="card-timer" id="ticket-timer-${index}">
                <div class="card-time-box">
                    <span class="card-number" id="t-days-${index}">00</span>
                    <span class="card-label">DAYS</span>
                </div>
                <div class="card-time-box">
                    <span class="card-number" id="t-hours-${index}">00</span>
                    <span class="card-label">HRS</span>
                </div>
                <div class="card-time-box">
                    <span class="card-number" id="t-mins-${index}">00</span>
                    <span class="card-label">MIN</span>
                </div>
                <div class="card-time-box">
                    <span class="card-number" id="t-secs-${index}">00</span>
                    <span class="card-label">SEC</span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// すべてのタイマーを更新する機能
function updateTimers() {
    const now = new Date().getTime();

    // 試合のカウントダウンを更新
    updateCountdown(nextGameDate, now, 'game-days', 'game-hours', 'game-minutes', 'game-seconds');

    // 各チケットのカウントダウンを更新
    ticketReleases.forEach((ticket, index) => {
        const targetDate = new Date(ticket.date).getTime();
        updateCountdown(targetDate, now, `t-days-${index}`, `t-hours-${index}`, `t-mins-${index}`, `t-secs-${index}`);
    });
}

// カウントダウン計算の共通関数
function updateCountdown(target, now, daysId, hoursId, minsId, secsId) {
    const distance = target - now;

    const daysEl = document.getElementById(daysId);
    const hoursEl = document.getElementById(hoursId);
    const minsEl = document.getElementById(minsId);
    const secsEl = document.getElementById(secsId);

    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    // 期限が過ぎた場合
    if (distance < 0) {
        daysEl.innerText = "00";
        hoursEl.innerText = "00";
        minsEl.innerText = "00";
        secsEl.innerText = "00";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // 2桁になるようにゼロ埋めする
    daysEl.innerText = String(days).padStart(2, '0');
    hoursEl.innerText = String(hours).padStart(2, '0');
    minsEl.innerText = String(minutes).padStart(2, '0');
    secsEl.innerText = String(seconds).padStart(2, '0');
}

// 初期化処理
document.addEventListener('DOMContentLoaded', () => {
    initStars();           // 星の生成
    renderTicketCards();   // チケットカードの生成
    updateTimers();        // 初回表示
    setInterval(updateTimers, 1000); // 1秒ごとに更新
});
