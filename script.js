// ============================================
// 1. 今後の試合予定リスト
// ============================================
// dateは "YYYY-MM-DDTHH:MM:00+09:00" の形式で入力してください
// 古い順（日付が近い順）に並べておけばOKです
const gamesList = [
    { opponent: "vs 阪神タイガース", stadium: "📍 横浜スタジアム", date: "2026-05-10T18:00:00+09:00" },
    { opponent: "vs 読売ジャイアンツ", stadium: "📍 東京ドーム", date: "2026-05-15T18:00:00+09:00" },
    { opponent: "vs 広島東洋カープ", stadium: "📍 横浜スタジアム", date: "2026-05-20T14:00:00+09:00" },
    { opponent: "vs 東京ヤクルトスワローズ", stadium: "📍 神宮球場", date: "2026-05-25T18:00:00+09:00" }
];

let nextGameTargetDate = null;

// 最も近い未来の試合を見つけて画面にセットする機能
function updateNextGameInfo() {
    const now = new Date().getTime();
    
    // 現在時刻より未来の試合を抽出
    const upcomingGames = gamesList.filter(game => new Date(game.date).getTime() > now);
    
    if (upcomingGames.length > 0) {
        // リストが日付順になっている前提で、最初の要素が「次の試合」
        const nextGame = upcomingGames[0]; 
        nextGameTargetDate = new Date(nextGame.date).getTime();
        
        // 日付のフォーマット作成 (例: 2026.05.10 (日) 18:00)
        const d = new Date(nextGame.date);
        const days = ['日', '月', '火', '水', '木', '金', '土'];
        const formattedDate = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')} (${days[d.getDay()]}) ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} PLAY BALL`;
        
        // HTML要素を自動で書き換え
        document.getElementById('game-opponent').innerText = nextGame.opponent;
        document.getElementById('game-stadium').innerText = nextGame.stadium;
        document.getElementById('game-datetime').innerText = formattedDate;
    } else {
        // すべての予定が終了した場合
        nextGameTargetDate = null;
        document.getElementById('game-opponent').innerText = "試合予定なし";
        document.getElementById('game-stadium').innerText = "---";
        document.getElementById('game-datetime').innerText = "次の試合日程は未定です";
    }
}


// ============================================
// 2. チケット発売日データ
// ============================================
const ticketReleases = [
    { rank: "VVIP枠", date: "2026-05-15T12:00:00+09:00", icon: "👑" },
    { rank: "VIP枠", date: "2026-05-16T12:00:00+09:00", icon: "💎" },
    { rank: "エグゼクティブ枠", date: "2026-05-17T12:00:00+09:00", icon: "🏆" },
    { rank: "ゴールド枠", date: "2026-05-18T12:00:00+09:00", icon: "🥇" },
    { rank: "レギュラー枠", date: "2026-05-19T12:00:00+09:00", icon: "🥈" },
    { rank: "キッズ枠 / 一般", date: "2026-05-20T12:00:00+09:00", icon: "🎫" }
];


// ============================================
// 3. 画面の描画とタイマー更新処理
// ============================================

// 背景の星屑を生成する機能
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
    if (nextGameTargetDate) {
        if (nextGameTargetDate - now < 0) {
            // 試合開始時間が過ぎたら、自動的に次の試合情報を再取得して切り替える！
            updateNextGameInfo();
        } else {
            updateCountdown(nextGameTargetDate, now, 'game-days', 'game-hours', 'game-minutes', 'game-seconds');
        }
    } else {
        // 次の試合がない場合はゼロ表示
        const ids = ['game-days', 'game-hours', 'game-minutes', 'game-seconds'];
        ids.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.innerText = "00";
        });
    }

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
    renderTicketCards();   
    updateNextGameInfo();  // 初回の試合情報をセット
    updateTimers();        
    setInterval(updateTimers, 1000); 
});
