// 시청각 타임라인 페이지: 재생바 · 본영상(YouTube) · 소스 영상 · 지도 · 트랙(js/timeline-track.js)을 한 시각에 맞춘다.
// 시각은 모두 epoch ms 이고 화면에는 한국 시간으로 보여준다. 정적 파일 기준 URL 은 서버가 <head> 에서 넣는다.
var SEWOL_ASSET_BASE = window.SEWOL_ASSET_BASE || "";

// ---------- plyr.js(수정본)가 재생 중 1초마다 값을 쓰고 아래 두 함수를 부른다 ----------
var globalCurrentProvider = "", globalCurrentTime = 0, globalCurrentTime2 = 0, globalCurrentPlayTime = 0,
	globalVideoDuration = 0, globalCurrentPlayPercent = 0, globalCurrentRemainingPlayTime = 0;
var asyncCallBetweenSliderAndPlyr = function () {}, asyncCallBetweenSliderAndPlyr2 = function () {};

// 주요 사건 (한국 시간)
const ISSUES = [
	['2014-04-15 17:30:00', '단원고 수학여행단, 인천항 여객터미널 도착'],
	['2014-04-15 19:20:00', '단원고 수학여행단, 세월호 탑승'],
	['2014-04-15 20:35:00', '인천VTS, 시정주의보 해제'],
	['2014-04-15 20:58:30', '세월호 출항'],
	['2014-04-15 21:30:00', '선내 레크리에이션'],
	['2014-04-15 22:02:47', '선상 불꽃놀이'],
	['2014-04-15 07:06:00', '세월호, 진도VTS 관할 해역 진입'],
	['2014-04-16 07:30:00', '승객 아침식사 시작'],
	['2014-04-16 08:48:24', '조타장치 고장 발생, 방향타 우선회'],
	['2014-04-16 08:49:45', '단원고 양승진 교사 추락'],
	['2014-04-16 08:49:49', '초기 최대 횡경사 좌현 49도 도달'],
	['2014-04-16 08:52:00', '강혜성, 최초 "선내 대기" 방송'],
	['2014-04-16 08:52:32', '고 최덕하 군, 전남119에 최초 신고'],
	['2014-04-16 08:54:39', '목포서, 119 통해 사고 인지'],
	['2014-04-16 08:55:10', '세월호, 제주VTS와 첫 교신'],
	['2014-04-16 08:56:34', '제주VTS, 제주해경에 사고 전파'],
	['2014-04-16 08:58:00', '123정(세월호 북동 12해리) 출발'],
	['2014-04-16 08:58:18', '단원고 학부모, 안산119에 첫 신고'],
	['2014-04-16 09:00:00', '기관부 선원들(4명) 탈출 시작'],
	['2014-04-16 09:02:30', '목포서, 문자상황보고시스템에 세월호 첫 언급'],
	['2014-04-16 09:02:45', '123정, 세월호와 첫 교신 시도 \'실패\''],
	['2014-04-16 09:06:20', '세월호, 진도VTS와 첫 교신'],
	['2014-04-16 09:09:44', '두라에이스호, 세월호 구조차 이동'],
	['2014-04-16 09:09:00', '513헬기, 제주 상공서 출발'],
	['2014-04-16 09:10:00', '511헬기, 목포항공대서 출발'],
	['2014-04-16 09:14:49', '제주운항관리실, 세월호와 첫 교신'],
	['2014-04-16 09:15:31', '두라에이스호, 사고 해역 도착'],
	['2014-04-16 09:16:20', '서해청, 123정 OSC(현장지휘관) 지정'],
	['2014-04-16 09:17:00', '512헬기, 3009함서 출발'],
	['2014-04-16 09:19:00', '청와대 관계자, YTN 속보로 사고 인지'],
	['2014-04-16 09:21:17', '세월호 주발전기 정지'],
	['2014-04-16 09:23:21', '두라에이스호, 세월호에 승객 탈출 권고'],
	['2014-04-16 09:23:40', '진도VTS, 서해청에 승객 탈출 지시 여부 문의'],
	['2014-04-16 09:24:30', '서해청, "승객 탈출은 선장 판단" 회신'],
	['2014-04-16 09:27:00', '511헬기, 세월호 상공 도착'],
	['2014-04-16 09:28:02', '511헬기, 첫 현장 보고'],
	['2014-04-16 09:34:00', '123정, 사고 해역 도착'],
	['2014-04-16 09:34:30', '513헬기, 세월호 상공 도착'],
	['2014-04-16 09:34:50', '511헬기, 첫 인명 구조(조리사 김종임)'],
	['2014-04-16 09:36:36', '123정, 해경 본청에 첫 현장 보고'],
	['2014-04-16 09:38:55', '청와대, VIP 보고용 \'현장 영상\' 해경에 요구'],
	['2014-04-16 09:39:40', '123정 고무단정, 기관부 선원 4명 구조'],
	['2014-04-16 09:40:28', '세월호, 제주운항관리실과 \'마지막 교신\''],
	['2014-04-16 09:43:35', '511헬기, 6명 구조'],
	['2014-04-16 09:44:30', '해경 이형래, 세월호 갑판 진입'],
	['2014-04-16 09:45:25', '123정, 세월호 조타실 접안'],
	['2014-04-16 09:46:37', '123정, 이준석 선장 구조'],
	['2014-04-16 09:49:00', '512헬기, 세월호 상공 도착'],
	['2014-04-16 09:49:50', '123정, 갑판부 선원 8명 구조'],
	['2014-04-16 09:50:55', '512헬기, 구명벌 투하'],
	['2014-04-16 09:56:20', '513헬기, 6명 구조'],
	['2014-04-16 10:06:00', '123정, 세월호 선체 2차 접안'],
	['2014-04-16 10:07:00', '전남 어업지도선, 현장 도착'],
	['2014-04-16 10:10:30', '123정, 객실 유리창 깨고 6명 구조'],
	['2014-04-16 10:14:28', '청와대, \'현장 영상\' 재차 요구'],
	['2014-04-16 10:15:00', '511헬기, 6명 추가 구조'],
	['2014-04-16 10:16:52', '512헬기, 6명 구조'],
	['2014-04-16 10:22:10', '511헬기, "90% 전복, 침몰" 보고'],
	['2014-04-16 10:24:42', '청와대, 해경청장에 \'VIP 메시지\' 전달'],
	['2014-04-16 10:30:00', '세월호, 선수 일부만 남기고 침몰'],
];

(function () {
	'use strict';

	const at = (s) => Date.parse(s.replace(' ', 'T') + '+09:00');
	// spanMin: 처음에 한 화면에 보여줄 길이(분). 없으면 전체. mobileSpanMin: 휴대전화에서
	const PARTS = {
		premiere: { start: at('2014-04-15 17:30:00'), end: at('2014-04-15 21:04:00'), mobileSpanMin: 60 },
		deuxieme: { start: at('2014-04-15 21:04:00'), end: at('2014-04-16 08:48:00'), spanMin: 180, mobileSpanMin: 120 },
		troisieme: { start: at('2014-04-16 08:48:00'), end: at('2014-04-16 10:40:00'), mobileSpanMin: 30 },
	};
	const stage = document.body.dataset.part;
	const { start, end, spanMin, mobileSpanMin } = PARTS[stage];
	// 휴대전화 배치인지. 조건은 css/timeline-mobile.css 를 부르는 <link> 의 media 하나로만 정한다
	const mobile = window.matchMedia(document.getElementById('timeline-mobile-css').media);
	const AIS_LOST = at('2014-04-16 10:13:06');
	const clamp = (ms) => Math.min(Math.max(ms, start), end);
	const $id = (id) => document.getElementById(id);

	const root = $id('myTimeline');
	const sliderNode = $id('jui-slider-range-min');
	const playButton = $id('play_pause_behaviour');
	const playIcon = playButton.querySelector('i');
	const spinner = root.querySelector('.tt-spin');
	const stickyClock = root.querySelector('.tt-clock');
	const mapPlayer = $id('SWFvectorPlayerHandler');
	const videoSlot = document.querySelector('.videoPlayer0Wrap');
	const videoBox = document.querySelector('.sw-video');
	const mapBox = document.querySelector('.sw-map');
	const subWrap = document.querySelector('.minioWrap');
	const subLabel = subWrap.querySelector('.labelSticker');
	const poster = () => document.querySelector('.mainBackgroundVideo .plyr__poster');

	let nowMs = start;
	let status = 'NEW';        // NEW | PLAY | PAUSE | SLIDE(재생바를 끄는 중)
	let startedOnce = false;   // 본영상을 한 번이라도 재생하거나 이동했는지
	let seekTarget = null;     // 본영상이 이 시각에 닿을 때까지 이전 위치에서 온 시각은 무시한다
	let seekUntil = 0;

	// ---------- 화면 갱신: 한 프레임에 한 번만 ----------
	let frame = 0;
	function showTime(ms, fromSlider) {
		nowMs = clamp(ms);
		if (!fromSlider) slider.set(nowMs);
		if (!frame) frame = requestAnimationFrame(() => { frame = 0; render(); });
	}
	function render() {
		track.setTime(nowMs);
		drawClock();
		drawPosition();
		drawMap();
		markIssue();
	}

	// ---------- 날짜 · 시계 ----------
	const two = (n) => String(n).padStart(2, '0');
	const shown = {};
	const dateText = document.querySelector('.sw-date'), speedText = document.querySelector('.sw-speed'); // 모바일 배치에서만 보인다
	function drawClock() {
		const t = SewolTrack.kst(nowMs);
		[['Day', t.D], ['Hour', t.h], ['Min', t.m], ['Seconds', t.s]].forEach(([name, n]) => {
			const v = two(n);
			if (shown[name] === v) return;
			shown[name] = v;
			$id('current' + name + 'Wrap1').textContent = v;
			$id('current' + name + 'Wrap2').setAttribute('data-value', v);
		});
		stickyClock.textContent = SewolTrack.hms(nowMs);
		dateText.textContent = '2014년 ' + t.M + '월 ' + t.D + '일';
	}

	// ---------- 위치 · 속도계 (AIS). 신호가 없는 초에는 바로 앞 값을 쓴다 ----------
	const positions = locationData[0], positionKeys = Object.keys(positions).map(Number).sort((a, b) => a - b);
	function positionAt(ms) {
		const t = SewolTrack.kst(ms);
		const key = Number('2014' + two(t.M) + two(t.D) + two(t.h) + two(t.m) + two(t.s));
		let lo = 0, hi = positionKeys.length - 1, found = -1;
		while (lo <= hi) {
			const mid = (lo + hi) >> 1;
			if (positionKeys[mid] <= key) { found = mid; lo = mid + 1; } else hi = mid - 1;
		}
		return found < 0 ? null : positions[positionKeys[found]];
	}
	let shownPosition;
	const aisNotice = document.querySelector('.aisSignalNotice');
	function drawPosition() {
		aisNotice.style.display = nowMs > AIS_LOST ? 'block' : 'none';
		const p = positionAt(nowMs);
		if (p === shownPosition) return;
		shownPosition = p;
		$id('currentLatitudeDMS').textContent = p ? p.latDMS : '';
		$id('currentLongitudeDMS').textContent = p ? p.lonDMS : '';
		drawSpeedGauge(p ? p.SOG * 1.852 : 0);
		speedText.textContent = p ? '시속 ' + (p.SOG * 1.852).toFixed(1) + 'km' : '';
	}

	// 속도계 (km/h, 0~50)
	const SPEED_MAX = 50, SPEED_LIMIT = 32.15551295492;
	function gaugePoint(r, v) {
		const a = Math.PI * (1 - Math.min(Math.max(v, 0), SPEED_MAX) / SPEED_MAX);
		return (r * Math.cos(a)).toFixed(2) + ',' + (-r * Math.sin(a)).toFixed(2);
	}
	function gaugeArc(r1, r2, v1, v2) {
		return 'M' + gaugePoint(r2, v1) + 'A' + r2 + ',' + r2 + ' 0 0,1 ' + gaugePoint(r2, v2) +
			'L' + gaugePoint(r1, v2) + 'A' + r1 + ',' + r1 + ' 0 0,0 ' + gaugePoint(r1, v1) + 'Z';
	}
	function drawSpeedGauge(value) {
		const wrap = $id('speedCharWrap');
		if (!wrap.firstChild) {
			let ticks = '';
			[0, 20, 40].forEach(function (t) {
				const a = Math.PI * (1 - t / SPEED_MAX), c = Math.cos(a), sn = Math.sin(a);
				ticks += '<line x1="' + (60 * c).toFixed(2) + '" y1="' + (-60 * sn).toFixed(2) + '" x2="' + (65 * c).toFixed(2) + '" y2="' + (-65 * sn).toFixed(2) + '"/>' +
					'<text class="speedTick" x="' + (72 * c).toFixed(2) + '" y="' + (-72 * sn + 4).toFixed(2) + '" text-anchor="' + (t < 25 ? 'end' : 'start') + '">' + t + '</text>';
			});
			wrap.innerHTML = '<svg class="speedGauge" width="280" height="150" viewBox="0 0 280 150"><g transform="translate(140,105)">' +
				'<path fill="#d3d3d3" d="' + gaugeArc(45, 60, 0, 30) + '"/>' +
				'<path fill="#bdbdbd" d="' + gaugeArc(45, 60, 30, SPEED_MAX) + '"/>' +
				'<path class="speedBar" fill="rgb(28,65,117)" d=""/>' +
				'<line stroke="red" stroke-width="2" x1="' + gaugePoint(46.875, SPEED_LIMIT).replace(',', '" y1="') + '" x2="' + gaugePoint(58.125, SPEED_LIMIT).replace(',', '" y2="') + '"/>' +
				'<path fill="none" stroke="#444" d="' + gaugeArc(45, 60, 0, SPEED_MAX) + '"/>' +
				'<g stroke="#444">' + ticks + '</g>' +
				'<text class="speedNumber" x="0" y="-8" text-anchor="middle"></text></g></svg>';
		}
		wrap.querySelector('.speedBar').setAttribute('d', value > 0 ? gaugeArc(48.75, 56.25, 0, value) : '');
		wrap.querySelector('.speedNumber').textContent = (value ? value.toFixed(2) : '0') + 'km';
	}

	// ---------- 지도 애니메이션 (Lottie, 초당 24프레임) ----------
	// from: 이 시각부터 쓰는 파일. fixed: 멈춘 채 보여줄 프레임. runs: 재생 중에는 스스로 흘러간다
	const MAPS = {
		premiere: [
			{ file: 'map_part1_1', from: start, fixed: 24 },
			{ file: 'map_part1_2', from: at('2014-04-15 21:00:00'), zero: 302424, runs: true },
		],
		deuxieme: [
			{ file: 'map_part2_1', from: start, zero: 0 },
			{ file: 'map_part2_2', from: at('2014-04-16 00:04:01'), zero: 259200 },
			{ file: 'map_part2_3', from: at('2014-04-16 03:04:01'), zero: 518400 },
			{ file: 'map_part2_4', from: at('2014-04-16 06:04:01'), zero: 777600 },
		],
		troisieme: [{ file: 'map_part3', from: start, zero: 0 }],
	}[stage];
	// 플레이어가 그림을 처음 그릴 때의 px 크기로 고정하므로, 작게 띄우거나 창 크기가 바뀌어도 상자에 맞게 한다
	mapPlayer.updateComplete.then(() => {
		const css = new CSSStyleSheet();
		css.replaceSync('.animation.controls { height: 100% } .animation svg { width: 100% !important; height: 100% !important }');
		mapPlayer.shadowRoot.adoptedStyleSheets = [...mapPlayer.shadowRoot.adoptedStyleSheets, css];
	});
	let mapUsed = MAPS[0]; // 첫 파일은 <swf-player src> 가 이미 받고 있다
	let mapReady = Boolean(mapPlayer._lottie && mapPlayer._lottie.isLoaded);
	mapPlayer.addEventListener('ready', () => { mapReady = true; drawMap(); });
	function drawMap() {
		const map = MAPS.filter((m) => m.from <= nowMs).pop() || MAPS[0];
		if (map !== mapUsed) {
			// 끄는 동안 여러 구간을 지나가도 900KB 짜리 파일을 구간마다 받지 않고, 놓은 곳의 것만 받는다
			if (status === 'SLIDE') return;
			mapUsed = map;
			mapReady = false;
			mapPlayer.load(SEWOL_ASSET_BASE + '/assets/animation/' + map.file + '.json');
			return;
		}
		if (!mapReady) return;
		mapPlayer.seek(map.fixed ?? Math.max(0, Math.floor((nowMs - start) / 1000) * 24 - map.zero));
		if (map.runs && status === 'PLAY') mapPlayer.play();
		else if (mapPlayer.currentState === 'playing') mapPlayer.pause();
	}

	// ---------- 재생바 ----------
	noUiSlider.create(sliderNode, { animate: false, start: [start], connect: true, range: { min: start, max: end } });
	const slider = sliderNode.noUiSlider;
	sliderNode.querySelector('.noUi-handle').setAttribute('aria-label', '재생 위치');
	slider.on('start', beginSlide);
	slider.on('slide', (v, h, raw) => { beginSlide(); showTime(raw[h], true); });
	slider.on('change', (v, h, raw) => endSlide(raw[h]));

	function beginSlide() {
		if (status === 'SLIDE') return;
		closeSub();
		main.pause();
		clearTimeout(settle);
		settle = 0;
		showPlaying(false);
		status = 'SLIDE';
	}
	function endSlide(ms) {
		status = 'PAUSE';
		track.follow();
		showTime(ms);
		seekMain(nowMs);
		command(true);
	}

	// ---------- 본영상(YouTube)과 소스 영상 ----------
	const players = Plyr.setup('.videoPlayerWrap', { controls: ['play', 'play-large', 'progress', 'volume'], autoplay: false });
	window.players = players;
	const main = players[0], sub = players[1];
	let mainMuted = false; // 방문자가 본영상을 음소거해 두었는지
	let subVolume = null;  // 소스 영상 음량. 처음에는 본영상 음량을 따른다
	let subEvent = null;  // 열려 있는 소스 영상의 이벤트
	let request = 0;      // 마지막으로 누른 막대의 응답만 쓴다

	/** 재생 직후 멈추면 브라우저가 play() 를 취소했다고 알려 온다. 정상 동작이라 무시한다 */
	function play(player) {
		const done = player.play();
		if (!done || !done.catch) return;
		done.catch((err) => {
			// 휴대전화가 소리 나는 자동 재생을 막았을 때
			if (err.name !== 'NotAllowedError' || !subEvent) return;
			command(false);
			notice('재생 버튼을 눌러 주세요.');
		});
	}
	/** 소스 영상이 나오는 동안 본영상 소리를 끈다. 음량을 0 으로 낮추면 iOS 가 본영상을 멈추므로 음소거를 쓴다 */
	function hushMain(on) {
		if (on) {
			mainMuted = main.muted;
			main.muted = true;
			main.storage.set({ muted: mainMuted }); // 이때 창을 닫아도 다음 방문이 무음으로 시작하지 않게 한다
		} else main.muted = mainMuted;
	}
	function seekMain(ms) {
		startedOnce = true;
		seekTarget = clamp(ms);
		seekUntil = Date.now() + 6000;
		syncedAt = Date.now();
		main.currentTime = Math.floor((seekTarget - start) / 1000);
	}
	/** 소스 영상을 보는 동안 본영상이 많이 어긋났을 때만 맞춘다. 자주 옮기면 YouTube 가 버퍼링만 반복한다 */
	let syncedAt = 0;
	function syncMain(now) {
		if (!now && Date.now() - syncedAt < 10000) return;
		syncedAt = Date.now();
		if (status === 'PLAY' && !main.playing) play(main); // YouTube 가 스스로 멈췄으면 다시 튼다
		if (Math.abs(start + main.currentTime * 1000 - nowMs) > 2500) seekMain(nowMs);
	}

	// ---------- 재생 상태 ----------
	// 기준 영상은 하나다: 소스 영상이 열려 있으면 소스 영상, 아니면 본영상.
	// 재생·정지는 command() 로만 시키고, 영상이 보내는 신호는 기준 영상의 것만 받는다.
	// 두 영상이 서로의 신호로 상대를 움직이면, 늦게 도착한 신호끼리 재생·정지를 끝없이 주고받는다.
	const SETTLE_MS = 1500;
	let settle = 0; // 명령 직후에는 그 전 명령의 신호가 뒤늦게 올 수 있어 잠시 듣지 않는다
	function command(on) {
		if (subEvent) { if (on) play(sub); else sub.pause(); }
		if (on) play(main); else main.pause();
		showPlaying(on);
		clearTimeout(settle);
		settle = setTimeout(() => { settle = 0; adopt(); }, SETTLE_MS);
	}
	/** 기준 영상의 실제 상태를 화면과 따라가는 영상에 맞춘다 */
	function adopt() {
		if (status === 'SLIDE' || settle) return;
		const on = Boolean((subEvent ? sub : main).playing);
		if (subEvent && Boolean(main.playing) !== on) { if (on) play(main); else main.pause(); }
		if (on !== (status === 'PLAY')) showPlaying(on);
	}
	let posterTimer = 0;
	function showPlaying(on) {
		status = on ? 'PLAY' : 'PAUSE';
		playIcon.className = 'swf-icons ' + (on ? 'swf-17_pause' : 'swf-16_play');
		playButton.setAttribute('aria-label', on ? '일시정지' : '재생');
		// 멈춘 동안에는 YouTube 의 추천 영상 대신 그림을 보여준다. 잠깐 멈춘 것이면 바꾸지 않아 깜빡이지 않게 한다
		clearTimeout(posterTimer);
		if (on) showPoster(false);
		else posterTimer = setTimeout(showPoster, 400, true);
		if (!on && mapPlayer.currentState === 'playing') mapPlayer.pause();
		updateDock();
	}
	function showPoster(on) {
		const p = poster();
		if (p) { p.style.display = on ? 'block' : 'none'; p.style.opacity = on ? 1 : 0; }
	}
	playButton.addEventListener('click', () => command(status !== 'PLAY'));
	main.on('play', () => { if (!subEvent) adopt(); });
	main.on('pause', () => { if (!subEvent) adopt(); });
	main.on('playing', () => {
		// YouTube 가 지난번 보던 곳부터 이어서 트는 것을 막는다 (이미 옮긴 뒤라면 그대로 둔다)
		if (!startedOnce) { startedOnce = true; main.currentTime = 0; }
	});
	// 소스 영상 뒤로 보이는 본영상을 누르면 본영상만이 아니라 둘 다 멈추고 튼다
	main.elements.container.addEventListener('click', (e) => {
		if (!subEvent || e.target.closest('.plyr__controls')) return;
		e.stopImmediatePropagation();
		command(status !== 'PLAY');
	}, true);
	// 본영상이 준비되기 전에 막대를 눌렀으면 그때 소리를 끄고 같은 시각으로 맞춘다
	main.on('ready', () => {
		if (!subEvent) return;
		main.muted = true;
		main.storage.set({ muted: mainMuted });
		seekMain(nowMs);
		if (status === 'PLAY') play(main);
	});

	// 소스 영상의 자체 버튼으로 재생하거나 멈췄을 때. 신호의 종류가 아니라 지금 상태를 본다
	function followSub() {
		if (!subEvent || sub.ended || status === 'SLIDE') return;
		if (!sub.paused !== (status === 'PLAY')) command(!sub.paused);
	}
	sub.on('play', followSub);
	sub.on('pause', followSub);
	sub.on('playing', () => { spinner.hidden = true; });
	sub.on('ended', resumeMain);
	sub.on('error', () => {
		if (!subEvent || !sub.media.error) return;
		resumeMain();
		notice('이 영상을 재생하지 못했습니다. 잠시 후 다시 시도해 주세요.');
	});
	let seekedTimer = 0;
	sub.on('seeked', () => {
		clearTimeout(seekedTimer);
		seekedTimer = setTimeout(() => { if (subEvent) syncMain(true); }, 400);
	});
	/** 소스 영상을 닫고 본영상을 같은 시각에서 이어 튼다 */
	function resumeMain() {
		if (!subEvent) return;
		closeSub();
		syncMain(true);
		command(true);
	}
	subWrap.querySelector('.closeMark').addEventListener('click', resumeMain);
	videoBox.querySelector('.sw-video-back').addEventListener('click', resumeMain);

	// 본영상 1초마다
	asyncCallBetweenSliderAndPlyr = function () {
		if (status === 'SLIDE' || subEvent) return;
		const ms = start + globalCurrentTime * 1000;
		if (seekTarget !== null) {
			if (Math.abs(ms - seekTarget) > 3000 && Date.now() < seekUntil) return;
			seekTarget = null;
		}
		if (!startedOnce) return;
		showTime(ms);
	};
	// 소스 영상 1초마다. 열려 있는 동안은 이쪽 시각을 따른다
	asyncCallBetweenSliderAndPlyr2 = function (seconds) {
		if (status === 'SLIDE' || !subEvent) return;
		showTime(subEvent.startTimestamp + seconds * 1000);
		syncMain();
	};

	function closeSub() {
		request++;
		spinner.hidden = true;
		if (!subEvent) return;
		subEvent = null; // 먼저 비워서 아래 pause 가 본영상까지 멈추지 않게 한다
		subVolume = sub.volume;
		sub.pause();
		hushMain(false);
		subWrap.style.display = 'none';
		subLabel.textContent = '';
		track.select(null);
		updateDock();
	}

	async function openSub(ev) {
		if (subEvent && subEvent.ownId === ev.ownId) return;
		closeSub();
		const mine = ++request;
		// 누른 순간에 한 번 불러 두어야, 주소를 받아 온 뒤에도 휴대전화가 소리 나는 재생을 허락한다
		sub.media.load();
		command(false);
		dockOff = false;
		spinner.hidden = false;
		track.select(ev.ownId);
		let url;
		try {
			const res = await fetch('/api/timeline/video-url', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' }, // 서버의 apiGuard 가 확인한다
				body: JSON.stringify({ path: ev.path, filename: ev.filename }),
			});
			const data = await res.json();
			if (!data.status) throw new Error(data.msg);
			url = data.presignedUrl;
		} catch (err) {
			if (mine !== request) return;
			spinner.hidden = true;
			track.select(null);
			notice(err.message && !(err instanceof TypeError) && !(err instanceof SyntaxError) ? err.message : '영상을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
			return;
		}
		if (mine !== request) return;
		hushMain(true);
		subEvent = ev;
		showTime(ev.startTimestamp);
		seekMain(nowMs);
		subLabel.textContent = ev.category;
		subLabel.style.display = ev.labelStatus === 'Y' ? 'block' : 'none';
		subWrap.style.display = 'block';
		const video = sub.media;
		video.setAttribute('aria-label', ev.category);
		video.src = url;
		// 파트가 시작되기 전부터 찍힌 영상은 파트 시작 시각부터 튼다
		if (ev.startTimestamp < start) {
			video.addEventListener('loadedmetadata', () => { if (subEvent === ev) video.currentTime = (start - ev.startTimestamp) / 1000; }, { once: true });
		}
		sub.volume = subVolume ?? main.volume;
		sub.muted = mainMuted;
		command(true);
		updateDock();
		// 가로로 든 휴대전화처럼 영상이 위로 지나가 있으면 보이는 곳으로 올린다
		if (mobile.matches && videoSlot.getBoundingClientRect().bottom < 80) videoSlot.scrollIntoView({ behavior: 'smooth' });
	}

	const noticeNode = document.createElement('div');
	noticeNode.className = 'sw-notice';
	noticeNode.setAttribute('role', 'status');
	noticeNode.hidden = true;
	document.body.appendChild(noticeNode);
	let noticeTimer = 0;
	function notice(text) {
		noticeNode.textContent = text;
		noticeNode.hidden = false;
		clearTimeout(noticeTimer);
		noticeTimer = setTimeout(() => { noticeNode.hidden = true; }, 4000);
	}

	// ---------- 행을 보느라 지도와 영상이 화면 밖으로 나가면 오른쪽 아래에 나란히 작게 띄운다 ----------
	let videoSeen = true, dockOff = false;
	function updateDock() {
		videoBox.classList.toggle('has-sub', subEvent !== null); // 소스 영상에는 자체 닫기 버튼이 있다
		const docked = !mobile.matches && !videoSeen && !dockOff && (status === 'PLAY' || subEvent !== null || videoBox.classList.contains('is-docked'));
		videoBox.classList.toggle('is-docked', docked);
		mapBox.classList.toggle('is-docked', docked);
	}
	videoBox.querySelector('.sw-video-hide').addEventListener('click', () => { dockOff = true; updateDock(); });

	// 한 번에 멀리 내려도 놓치지 않게 스크롤할 때마다 실제 위치를 본다
	const bigClock = document.querySelector('.currentStatusWrap');
	let scrollFrame = 0;
	function onScroll() {
		scrollFrame = 0;
		const slot = videoSlot.getBoundingClientRect();
		videoSeen = slot.bottom > slot.height * 0.15;
		if (videoSeen) dockOff = false;
		updateDock();
		// 큰 시계가 위로 사라졌을 때만 재생바 옆에 시각을 보여준다
		root.classList.toggle('is-stuck', bigClock.getBoundingClientRect().bottom < 0);
		// 모바일: 트랙이 보일 때만 확대 단추를 띄운다
		const rows = trackBody.getBoundingClientRect();
		root.classList.toggle('is-near', rows.height > 0 && rows.top < window.innerHeight - 120 && rows.bottom > window.innerHeight / 2);
	}
	const trackBody = root.querySelector('.tt-body');
	window.addEventListener('scroll', () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(onScroll); }, { passive: true });

	// ---------- 트랙 ----------
	const issues = ISSUES.map(([time, content]) => ({ ms: at(time), content }));
	function goToIssue(issue) { closeSub(); endSlide(issue.ms); }
	const track = SewolTrack.create(root, {
		start, end,
		spanMin: mobile.matches ? mobileSpanMin : spanMin,
		compact: mobile.matches,
		events: eventDatas,
		issues,
		onPick: openSub,
		onIssue: goToIssue,
		onSeek(ms, done) {
			beginSlide();
			if (done) endSlide(ms);
			else showTime(ms);
		},
	});

	// ---------- 모바일: 사건 목록과 보기 전환 ----------
	const issueList = root.querySelector('.tl-issues'), tabs = [...root.querySelectorAll('.tl-tabs button')];
	const issueRows = issues.filter((x) => x.ms >= start && x.ms <= end).sort((a, b) => a.ms - b.ms).map((issue) => {
		const li = document.createElement('li'), button = document.createElement('button');
		const time = document.createElement('time'), text = document.createElement('span');
		button.type = 'button';
		time.textContent = SewolTrack.hms(issue.ms);
		text.textContent = issue.content;
		button.append(time, text);
		button.addEventListener('click', () => goToIssue(issue));
		li.append(button);
		issueList.append(li);
		return { ms: issue.ms, node: li };
	});
	/** 지금 시각까지 일어난 마지막 사건을 표시한다 */
	let issueNow = null;
	function markIssue() {
		let node = null;
		for (const row of issueRows) { if (row.ms > nowMs) break; node = row.node; }
		if (node === issueNow) return;
		if (issueNow) issueNow.removeAttribute('aria-current');
		if (node) node.setAttribute('aria-current', 'time');
		issueNow = node;
	}
	tabs[0].querySelector('b').textContent = eventDatas.length;
	tabs[1].querySelector('b').textContent = issueRows.length;
	tabs.forEach((tab) => tab.addEventListener('click', () => {
		tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
		root.dataset.tab = tab.dataset.tab;
		onScroll();
		if (tab.dataset.tab === 'issue' && startedOnce && issueNow) issueNow.scrollIntoView({ block: 'start' });
	}));

	// ---------- 화면 크기, 첫 표시 ----------
	function fitMedia() {
		// 모바일 배치의 크기는 CSS 가 정한다
		if (mobile.matches) {
			document.querySelector('.animationWrap').style.height = videoSlot.style.height = '';
			return;
		}
		const map = document.querySelector('.animationWrap');
		const height = 649 * map.clientWidth / 577 + 'px';
		map.style.height = height;
		videoSlot.style.height = height;
	}
	window.addEventListener('resize', fitMedia);
	mobile.addEventListener('change', () => { fitMedia(); updateDock(); onScroll(); loadHero(); });
	fitMedia();
	render();

	function fadeOut(node) {
		node.style.transition = 'opacity .5s';
		node.style.opacity = 0;
		setTimeout(() => { node.style.display = 'none'; }, 500);
	}
	// 지원 기관 안내: 같은 방문(탭) 중 처음 한 번만 6초, 누르면 바로 닫힘
	if (stage === 'troisieme') {
		let seen = false;
		try { seen = sessionStorage.getItem('sewol-part3-notice') === '1'; sessionStorage.setItem('sewol-part3-notice', '1'); } catch (e) {}
		if (!seen) {
			const node = document.querySelector('#loading-wrapper.part3Notice');
			const timer = setTimeout(() => fadeOut(node), 6000);
			node.style.cssText = 'display:block;cursor:pointer';
			node.addEventListener('click', () => { clearTimeout(timer); fadeOut(node); }, { once: true });
		}
	}
	setTimeout(() => fadeOut(document.querySelector('#loading-wrapper:not(.part3Notice)')), 300);

	// 첫 화면 배경 영상은 타임라인을 다 그린 뒤에 받는다. 모바일은 영상(3.4MB) 대신 그림을 쓴다
	function loadHero() {
		if (mobile.matches) return;
		document.querySelectorAll('video[data-src]').forEach((v) => {
			v.src = v.dataset.src;
			v.removeAttribute('data-src');
			v.play().catch(() => {});
		});
	}
	loadHero();
})();
