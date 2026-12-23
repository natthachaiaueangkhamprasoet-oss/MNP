// =========================================
// 1. คลังข้อมูลบอร์ดเกมทั้งหมดในร้านพร้อมรูปภาพกล่องเกม (ทำงานเฉพาะหน้า games.html)
// =========================================
const gamesContainer = document.getElementById('gamesContainer');
if (gamesContainer) {
    const boardGames = [
        // หมวด ปาร์ตี้ / บลัฟ (Party & Bluffing)
        { name: "Ultimate Werewolf (เกมล่าปริศนามนุษย์หมาป่า)", img: "images/pic7149798.png", category: "party", catLabel: "ปาร์ตี้ / บลัฟ", level: "เล่นง่าย", players: "5-15 คน", time: "30-45 นาที", desc: "เกมสวมบทบาทจับโกหกสุดฮิต ที่ชาวบ้านต้องช่วยกันตามหามนุษย์หมาป่าที่แฝงตัวอยู่" },
        { name: "The Resistance: Avalon (ศึกอัศวินโต๊ะกลม)", img: "images/pic1398895.png", category: "party", catLabel: "ปาร์ตี้ / บลัฟ", level: "ปานกลาง", players: "5-10 คน", time: "30 นาที", desc: "เกมหาสายลับฝั่งอธรรมที่แฝงตัวอยู่ในกลุ่มอัศวินของกษัตริย์อาเธอร์ ไม่มีการคัดผู้เล่นออก" },
        { name: "Codenames (โค้ดเนมส์)", img: "images/codenames.png", category: "party", catLabel: "ปาร์ตี้ / บลัฟ", level: "เล่นง่าย", players: "4-8+ คน", time: "15-30 นาที", desc: "เกมใบ้คำเชื่อมโยงสายลับ แบ่งทีมแข่งขันกันทายรหัสลับจากคำใบ้เพียงคำเดียว" },
        { name: "Exploding Kittens (เหมียวระเบิด)", img: "images/Screenshot_20261221_004721_Google.jpg", category: "party", catLabel: "ปาร์ตี้ / บลัฟ", level: "เล่นง่ายมาก", players: "2-5 คน", time: "15 นาที", desc: "เกมการ์ดวัดดวงและแกล้งเพื่อนสุดป่วน ใครจั่วเจอแมวระเบิดแล้วไม่มีการ์ดปลดชนวนถือว่าแพ้" },
        { name: "One Night Ultimate Werewolf (หมาป่าคืนเดียว)", img: "images/Screenshot_20261221_004753_Google.jpg", category: "party", catLabel: "ปาร์ตี้ / บลัฟ", level: "เล่นง่าย", players: "3-10 คน", time: "10 นาที", desc: "เกมหมาป่าฉบับเร่งด่วน จบภายในคืนเดียว สลับบทบาทกันวุ่นวายและโหวตหาคนร้ายทันที" },
        { name: "Salem 1692 (เกมล่าแม่มดแห่งซาเลม)", img: "images/salem-1692-01.png", category: "party", catLabel: "ปาร์ตี้ / บลัฟ", level: "ปานกลาง", players: "4-12 คน", time: "30 นาที", desc: "เกมบลัฟและกล่าวหาในยุคการล่าแม่มด ระวังการ์ดแม่มดที่จะแพร่เชื้อใส่ผู้เล่นคนอื่น" },
        { name: "Insider (จอมบงการปริศนา)", img: "images/Screenshot_20261221_004820_Google.jpg", category: "party", catLabel: "ปาร์ตี้ / บลัฟ", level: "เล่นง่าย", players: "4-8 คน", time: "15 นาที", desc: "เกมทายคำถาม 20 คำถาม ที่มีผู้บงการแอบรู้คำตอบอยู่แล้วและคอยเนียนชี้นำกลุ่ม" },
        { name: "Coup (โค่นอำนาจ)", img: "images/pic2016054.png", category: "party", catLabel: "ปาร์ตี้ / บลัฟ", level: "เล่นง่าย", players: "2-6 คน", time: "15 นาที", desc: "เกมบลัฟสวมบทบาทขุนนางในโลกอนาคต โกหกความสามารถการ์ดเพื่อกำจัดคู่แข่งให้หมด" },

        // หมวด วางแผน (Strategy)
        { name: "Catan (นักบุกเบิกแห่งคาทาน)", img: "images/Catan-2015-boxart.png", category: "strategy", catLabel: "วางแผน", level: "ปานกลาง", players: "3-4 คน", time: "60-90 นาที", desc: "เกมสร้างเมือง แลกเปลี่ยนทรัพยากร และขยายอาณาเขตสุดคลาสสิกตลอดกาล" },
        { name: "Terraforming Mars (พลิกฟื้นดาวอังคาร)", img: "images/pic3536616.png", category: "strategy", catLabel: "วางแผน", level: "ซับซ้อน", players: "1-5 คน", time: "120 นาที", desc: "รับบทบริษัทอวกาศ บริหารทรัพยากรและพัฒนาเทคโนโลยีเพื่อเปลี่ยนดาวอังคารให้น่าอยู่" },
        { name: "7 Wonders (7 สิ่งมหัศจรรย์)", img: "images/Screenshot_20261221_004842_Google.jpg", category: "strategy", catLabel: "วางแผน", level: "ปานกลาง", players: "3-7 คน", time: "30-45 นาที", desc: "เกมเลือกการ์ดสร้างอารยธรรมโบราณ พัฒนาวิทยาการ การทหาร และสิ่งมหัศจรรย์" },
        { name: "Scythe (ไซธ์ จักรกลปฏิวัติ)", img: "images/capsule_616x353.png", category: "strategy", catLabel: "วางแผน", level: "ซับซ้อน", players: "1-5 คน", time: "115 นาที", desc: "เกมวางแผนยึดครองพื้นที่และบริหารเศรษฐกิจในยุโรปยุค 1920s ที่เต็มไปด้วยหุ่นยนต์ยักษ์" },
        { name: "Wingspan (ปีกปักษา)", img: "images/IMG_8030_1_400x2x.png", category: "strategy", catLabel: "วางแผน", level: "ปานกลาง", players: "1-5 คน", time: "40-70 นาที", desc: "เกมสะสมนกสายพันธุ์ต่างๆ สร้างระบบนิเวศและคอมโบความสามารถในเขตอนุรักษ์ของคุณ" },
        { name: "Power Grid (โรงไฟฟ้า)", img: "images/Screenshot_20261221_004903_Google.jpg", category: "strategy", catLabel: "วางแผน", level: "ปานกลาง", players: "2-6 คน", time: "120 นาที", desc: "เกมประมูลโรงไฟฟ้า บริหารเชื้อเพลิง และขยายเครือข่ายส่งไฟฟ้าให้ครอบคลุมเมืองต่างๆ" },

        // หมวด ครอบครัว / เล่นง่าย (Family & Gateway)
        { name: "Splendor (เกมค้าเพชร)", img: "images/image_1920.png", category: "family", catLabel: "ครอบครัว / เล่นง่าย", level: "เล่นง่าย", players: "2-4 คน", time: "30 นาที", desc: "สวมบทบาทพ่อค้าอัญมณี สะสมการ์ดพัฒนาเหมืองเพชรเพื่อดึงดูดเหล่าขุนนาง กติกาเข้าใจง่าย" },
        { name: "Ticket to Ride (ต่อรถไฟ)", img: "images/u71h2i.png", category: "family", catLabel: "ครอบครัว / เล่นง่าย", level: "เล่นง่าย", players: "2-5 คน", time: "45-60 นาที", desc: "เกมสะสมการ์ดสีเพื่อสร้างเส้นทางรถไฟเชื่อมเมืองต่างๆ ทั่วแผนที่ตามภารกิจตั๋วเดินทาง" },
        { name: "Azul (อาซูล ช่างปูกระเบื้อง)", img: "images/pic8783294.png", category: "family", catLabel: "ครอบครัว / เล่นง่าย", level: "เล่นง่าย", players: "2-4 คน", time: "30-45 นาที", desc: "เกมหยิบกระเบื้องลวดลายสวยงามมาประดับกำแพงพระราชวัง ทำคะแนนจากลวดลายที่เชื่อมต่อกัน" },
        { name: "Dixit (ดิกซิท ปริศนาภาพฝัน)", img: "images/Screenshot_20261221_004928_Google.jpg", category: "family", catLabel: "ครอบครัว / เล่นง่าย", level: "เล่นง่ายมาก", players: "3-8 คน", time: "30 นาที", desc: "เกมเล่านิทานและทายภาพวาดสุดจินตนาการ ใบ้คำให้พอดีเพื่อไม่ให้คนทายถูกทั้งหมดหรือผิดทั้งหมด" },
        { name: "Carcassonne (คาร์คาสซอน)", img: "images/Screenshot_20261221_004952_Google.jpg", category: "family", catLabel: "ครอบครัว / เล่นง่าย", level: "เล่นง่าย", players: "2-5 คน", time: "35-45 นาที", desc: "เกมวางแผ่นแผนที่สร้างเมือง ถนน และอาราม พร้อมส่งตัวละครไปยึดพื้นที่ทำคะแนน" },
        { name: "UNO / UNO Flip (อูโน่)", img: "images/Screenshot_20261221_005035_Google.jpg", category: "family", catLabel: "ครอบครัว / เล่นง่าย", level: "เล่นง่ายมาก", players: "2-10 คน", time: "20 นาที", desc: "เกมไพ่ยอดนิยมตลอดกาล ทิ้งไพ่ให้หมดมือและแกล้งเพื่อนด้วยไพ่จั่ว +2 และ +4" },

        // หมวด ร่วมมือกัน (Co-operative)
        { name: "Pandemic (โรคระบาด)", img: "images/images.png", category: "coop", catLabel: "ร่วมมือกัน (Co-op)", level: "ปานกลาง", players: "2-4 คน", time: "45 นาที", desc: "ผู้เล่นทุกคนร่วมมือกันเป็นทีมแพทย์และนักวิจัย เดินทางรอบโลกเพื่อคิดค้นวัคซีนยับยั้งโรคระบาด" },
        { name: "The Mind (เดอะ ไมนด์)", img: "images/Screenshot_20261221_005107_Google.jpg", category: "coop", catLabel: "ร่วมมือกัน (Co-op)", level: "เล่นง่ายมาก", players: "2-4 คน", time: "15 นาที", desc: "เกมวัดใจที่ห้ามพูดคุยกัน ผู้เล่นต้องลงการ์ดตัวเลขเรียงจากน้อยไปมากให้ตรงจังหวะ" },
        { name: "Mysterium (มิสทีเรียม)", img: "images/Screenshot_20261221_005128_Google.jpg", category: "coop", catLabel: "ร่วมมือกัน (Co-op)", level: "ปานกลาง", players: "2-7 คน", time: "45 นาที", desc: "ผู้เล่น 1 คนรับบทวิญญาณส่งนิมิตภาพให้เหล่านักสืบช่วยกันไขปริศนาฆาตกรรมในคฤหาสน์" },
        { name: "Forbidden Island (เกาะต้องห้าม)", img: "images/Screenshot_20261221_005150_Google.jpg", category: "coop", catLabel: "ร่วมมือกัน (Co-op)", level: "เล่นง่าย", players: "2-4 คน", time: "30 นาที", desc: "ร่วมมือกันตามหาสมบัติศักดิ์สิทธิ์ทั้ง 4 ชิ้นและหนีออกจากเกาะก่อนที่แผ่นดินจะจมลงใต้น้ำ" }
    ];

    const gameSearch = document.getElementById('gameSearch');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const gameCount = document.getElementById('gameCount');
    let currentCategory = 'all';

    function renderGames() {
        const keyword = gameSearch.value.toLowerCase();
        gamesContainer.innerHTML = '';

        const filtered = boardGames.filter(game => {
            const matchCat = currentCategory === 'all' || game.category === currentCategory;
            const matchText = game.name.toLowerCase().includes(keyword) || game.desc.toLowerCase().includes(keyword);
            return matchCat && matchText;
        });

        gameCount.textContent = `แสดงรายการบอร์ดเกมทั้งหมด ${filtered.length} เกม (จากคลัง ${boardGames.length} เกม)`;

        if (filtered.length === 0) {
            gamesContainer.innerHTML = '<p style="color:#9cb2c9; grid-column: 1/-1; text-align:center; padding: 30px 0;">ไม่พบบอร์ดเกมที่ตรงกับคำค้นหา</p>';
            return;
        }

        filtered.forEach(game => {
            const card = document.createElement('div');
            card.className = 'game-card';
            const encodedGame = encodeURIComponent(game.name);
            card.innerHTML = `
                <div class="game-img-wrap">
                    <img src="${game.img}" alt="${game.name}" onerror="this.onerror=null; this.src='https://placehold.co/400x300/14283d/55b4ff?text=Board+Game';">
                </div>
                <div class="game-body">
                    <div>
                        <div class="game-header-row">
                            <span class="game-cat">${game.catLabel}</span>
                            <span class="game-level">ระดับ: ${game.level}</span>
                        </div>
                        <h4>${game.name}</h4>
                        <p>${game.desc}</p>
                    </div>
                    <div>
                        <div class="game-specs">
                            <span>ผู้เล่น: ${game.players}</span>
                            <span>เวลา: ${game.time}</span>
                        </div>
                        <a href="booking.html?game=${encodedGame}" class="btn-select-game">+ จองโต๊ะพร้อมเกมนี้</a>
                    </div>
                </div>
            `;
            gamesContainer.appendChild(card);
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.getAttribute('data-cat');
            renderGames();
        });
    });

    gameSearch.addEventListener('input', renderGames);
    renderGames();
}

// =========================================
// 2. ระบบหน้าจองโต๊ะ (ทำงานเฉพาะหน้า booking.html)
// =========================================
const calendarDays = document.getElementById('calendarDays');
if (calendarDays) {
    const urlParams = new URLSearchParams(window.location.search);
    const preselectedGame = urlParams.get('game');
    const preselectedZone = urlParams.get('zone');

    if (preselectedGame) {
        document.getElementById('bookNote').value = `ขอจองเกม: ${preselectedGame}`;
    }
    if (preselectedZone === 'VIP') {
        document.getElementById('bookZone').value = 'VIP Room (ห้องส่วนตัว)';
    } else if (preselectedZone === 'Party') {
        document.getElementById('bookZone').value = 'Party Zone (โต๊ะรวม)';
    }

    const thaiMonths = [
        "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
        "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
    ];

    let viewYear = 2026;
    let viewMonth = 11; // ธันวาคม
    let selectedDateStr = "21 ธันวาคม 2026";
    let selectedTimeStr = "14:00";

    const monthTitle = document.getElementById('monthTitle');
    const bookingSummary = document.getElementById('bookingSummary');

    function updateSummary() {
        bookingSummary.textContent = `วันที่เลือก: ${selectedDateStr} | เวลา ${selectedTimeStr} น.`;
    }

    function renderCalendar() {
        monthTitle.textContent = `${thaiMonths[viewMonth]} ${viewYear}`;
        calendarDays.innerHTML = '';

        const firstDay = new Date(viewYear, viewMonth, 1).getDay();
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

        for (let i = 0; i < firstDay; i++) {
            const emptyBtn = document.createElement('button');
            emptyBtn.type = 'button';
            emptyBtn.className = 'cal-day';
            emptyBtn.disabled = true;
            emptyBtn.innerHTML = '<span>-</span>';
            calendarDays.appendChild(emptyBtn);
        }

        for (let d = 1; d <= daysInMonth; d++) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cal-day';
            const fullDate = `${d} ${thaiMonths[viewMonth]} ${viewYear}`;

            if (fullDate === selectedDateStr) {
                btn.classList.add('active');
                btn.innerHTML = `<span>${d}</span><small>เลือกแล้ว</small>`;
            } else {
                btn.innerHTML = `<span>${d}</span><small>ว่าง</small>`;
            }

            btn.addEventListener('click', () => {
                selectedDateStr = fullDate;
                renderCalendar();
                updateSummary();
            });

            calendarDays.appendChild(btn);
        }
    }

    document.getElementById('prevMonth').addEventListener('click', () => {
        viewMonth--;
        if (viewMonth < 0) { viewMonth = 11; viewYear--; }
        renderCalendar();
    });

    document.getElementById('nextMonth').addEventListener('click', () => {
        viewMonth++;
        if (viewMonth > 11) { viewMonth = 0; viewYear++; }
        renderCalendar();
    });

    const timeBtns = document.querySelectorAll('.time-btn');
    timeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            timeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedTimeStr = btn.getAttribute('data-time');
            updateSummary();
        });
    });

    renderCalendar();

    document.getElementById('bookingForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('bookName').value;
        const phone = document.getElementById('bookPhone').value;
        const zone = document.getElementById('bookZone').value;
        const players = document.getElementById('bookPlayers').value;
        const note = document.getElementById('bookNote').value;

        alert(
            `จองโต๊ะสำเร็จ!
` +
            `---------------------------
` +
            `ชื่อผู้จอง: ${name} (${phone})
` +
            `วันที่: ${selectedDateStr}
` +
            `เวลา: ${selectedTimeStr} น.
` +
            `โซน: ${zone} (${players} ท่าน)
` +
            `หมายเหตุ: ${note || '-'}`
        );
        this.reset();
    });
}
