// ============================================
// 1. 今後の試合予定リスト
// ============================================
const gamesList = [
    { opponent: "vs 中日ドラゴンズ", stadium: "📍 横浜スタジアム", date: "2026-05-14T18:00:00+09:00" },
    { opponent: "vs 読売ジャイアンツ", stadium: "📍 東京ドーム", date: "2026-05-15T18:00:00+09:00" },
    { opponent: "vs 読売ジャイアンツ", stadium: "📍 東京ドーム", date: "2026-05-16T14:00:00+09:00" },
    { opponent: "vs 読売ジャイアンツ", stadium: "📍 東京ドーム", date: "2026-05-17T14:00:00+09:00" },
    { opponent: "vs 広島東洋カープ", stadium: "📍 マツダスタジアム", date: "2026-05-19T18:00:00+09:00" },
    { opponent: "vs 広島東洋カープ", stadium: "📍 マツダスタジアム", date: "2026-05-20T18:00:00+09:00" },
    { opponent: "vs 広島東洋カープ", stadium: "📍 マツダスタジアム", date: "2026-05-21T18:00:00+09:00" }
];

let nextGameTargetDate = null;

function updateNextGameInfo() {
    const now = new Date().getTime();
    const upcomingGames = gamesList.filter(game => new Date(game.date).getTime() > now);

    if (upcomingGames.length > 0) {
        const nextGame = upcomingGames[0];
        nextGameTargetDate = new Date(nextGame.date).getTime();

        const d = new Date(nextGame.date);
        const days = ['日', '月', '火', '水', '木', '金', '土'];
        const formattedDate = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')} (${days[d.getDay()]}) ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} PLAY BALL`;

        document.getElementById('game-opponent').innerText = nextGame.opponent;
        document.getElementById('game-stadium').innerText = nextGame.stadium;
        document.getElementById('game-datetime').innerText = formattedDate;
    } else {
        nextGameTargetDate = null;
        document.getElementById('game-opponent').innerText = "試合予定なし";
        document.getElementById('game-stadium').innerText = "---";
        document.getElementById('game-datetime').innerText = "次の試合日程は未定です";
    }
}


// ============================================
// 2. チケット発売予定リスト（月ごとのバッチ）
// ============================================
// title: 画面に表示されるタイトル
// releases: 各ランクごとの発売日
const ticketBatches = [
    {
        title: "6月公式戦 チケット先行発売",
        releases: [
            { rank: "VVIP枠", date: "2026-05-15T12:00:00+09:00", icon: "👑" },
            { rank: "VIP枠", date: "2026-05-16T12:00:00+09:00", icon: "💎" },
            { rank: "エグゼクティブ枠", date: "2026-05-17T12:00:00+09:00", icon: "🏆" },
            { rank: "ゴールド枠", date: "2026-05-18T12:00:00+09:00", icon: "🥇" },
            { rank: "レギュラー枠", date: "2026-05-19T12:00:00+09:00", icon: "🥈" },
            { rank: "キッズ枠 / 一般", date: "2026-05-20T12:00:00+09:00", icon: "🎫" }
        ]
    },
    {
        title: "7月公式戦 チケット先行発売",
        releases: [
            { rank: "VVIP枠", date: "2026-06-15T12:00:00+09:00", icon: "👑" },
            { rank: "VIP枠", date: "2026-06-16T12:00:00+09:00", icon: "💎" },
            { rank: "エグゼクティブ枠", date: "2026-06-17T12:00:00+09:00", icon: "🏆" },
            { rank: "ゴールド枠", date: "2026-06-18T12:00:00+09:00", icon: "🥇" },
            { rank: "レギュラー枠", date: "2026-06-19T12:00:00+09:00", icon: "🥈" },
            { rank: "キッズ枠 / 一般", date: "2026-06-20T12:00:00+09:00", icon: "🎫" }
        ]
    }
];

let activeTicketBatch = null;

// 最も近いチケット発売情報（バッチ）を探してセットする機能
function updateNextTicketInfo() {
    const now = new Date().getTime();

    // 「そのバッチの一番最後の発売日（キッズ枠/一般）」がまだ過ぎていないバッチを探す
    const upcomingBatches = ticketBatches.filter(batch => {
        const lastRelease = batch.releases[batch.releases.length - 1];
        return new Date(lastRelease.date).getTime() > now;
    });

    const grid = document.getElementById('ticket-grid');
    const titleEl = document.getElementById('ticket-section-title');

    if (upcomingBatches.length > 0) {
        activeTicketBatch = upcomingBatches[0]; // 一番近い未来のバッチ
        if (titleEl) titleEl.innerText = `${activeTicketBatch.title} カウントダウン`;

        // HTML要素をリセットして再生成
        grid.innerHTML = '';
        activeTicketBatch.releases.forEach((ticket, index) => {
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
    } else {
        // すべての発売予定が終了した場合
        activeTicketBatch = null;
        if (titleEl) titleEl.innerText = "チケット先行発売 カウントダウン";
        grid.innerHTML = '<p style="text-align:center; width:100%; color:#ccc;">現在発表されているチケット発売予定はありません。</p>';
    }
}


// ============================================
// 3. 画面の描画とタイマー更新処理
// ============================================

function initStars() {
    const container = document.getElementById('stars-container');
    const starCount = 50;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');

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

function updateTimers() {
    const now = new Date().getTime();

    // --- 試合のカウントダウン更新 ---
    if (nextGameTargetDate) {
        if (nextGameTargetDate - now < 0) {
            updateNextGameInfo();
        } else {
            updateCountdown(nextGameTargetDate, now, 'game-days', 'game-hours', 'game-minutes', 'game-seconds');
        }
    } else {
        ['game-days', 'game-hours', 'game-minutes', 'game-seconds'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.innerText = "00";
        });
    }

    // --- チケットのカウントダウン更新 ---
    if (activeTicketBatch) {
        // 現在のバッチの「一番最後（一般発売など）の期限」が過ぎたかチェック
        const lastReleaseTime = new Date(activeTicketBatch.releases[activeTicketBatch.releases.length - 1].date).getTime();

        if (lastReleaseTime - now < 0) {
            // すべてのランクの発売が終了したら、次の月の情報へ丸ごと切り替える！
            updateNextTicketInfo();
        } else {
            // まだ終わっていない場合は、各ランクのタイマーを個別に更新
            activeTicketBatch.releases.forEach((ticket, index) => {
                const targetDate = new Date(ticket.date).getTime();
                updateCountdown(targetDate, now, `t-days-${index}`, `t-hours-${index}`, `t-mins-${index}`, `t-secs-${index}`);
            });
        }
    }
}

function updateCountdown(target, now, daysId, hoursId, minsId, secsId) {
    const distance = target - now;

    const daysEl = document.getElementById(daysId);
    const hoursEl = document.getElementById(hoursId);
    const minsEl = document.getElementById(minsId);
    const secsEl = document.getElementById(secsId);

    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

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

    daysEl.innerText = String(days).padStart(2, '0');
    hoursEl.innerText = String(hours).padStart(2, '0');
    minsEl.innerText = String(minutes).padStart(2, '0');
    secsEl.innerText = String(seconds).padStart(2, '0');
}

// 初期化処理
document.addEventListener('DOMContentLoaded', () => {
    initStars();
    updateNextGameInfo();   // 初回の試合情報をセット
    updateNextTicketInfo(); // 初回のチケット情報をセット
    updateTimers();
    setInterval(updateTimers, 1000);
});
