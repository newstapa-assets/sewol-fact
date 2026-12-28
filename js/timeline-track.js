// 시청각 타임라인 트랙: 파트의 모든 이벤트를 처음에 한 번만 그리고, 시간이 흐를 때는 현재선만 옮긴다.
// (예전 jquery.timeline 은 시간이 바뀔 때마다 현재선을 지웠다 다시 붙여 막대 전체가 다시 계산됐다)
//
// const track = SewolTrack.create(root, { start, end, events, issues, spanMin, compact, onPick, onIssue, onSeek });
// compact: 휴대전화 배치. 첫 묶음만 펼친 채 시작한다
// track.setTime(ms)      현재 시각 이동
// track.follow()         현재선 따라가기 다시 켜기
// track.select(ownId)    재생 중인 막대 표시 (null 이면 해제)
//
// 시각은 모두 epoch ms. 화면 표시는 방문자 시간대와 관계없이 한국 시간(UTC+9)이다.
window.SewolTrack = (function () {
	'use strict';

	const MIN = 60000;
	const HIT_PX = 8, HIT_TOUCH_PX = 18; // 얇은 막대도 누를 수 있게 이 거리 안의 가장 가까운 막대를 고른다

	// 행 순서와 묶음 (숫자는 eventDatas 의 typeId). 이름이 같은 촬영자가 있어 category 로 나누면 안 된다
	const GROUPS = [
		{ key: 'passenger', name: '선내 · 승객 촬영', types: [11, 12, 13, 14, 15, 16, 17] },
		{ key: 'blackbox', name: '화물칸 블랙박스', types: [4, 5, 6, 7, 8, 9, 10] },
		{ key: 'scene', name: '현장 선박 · 헬기 촬영', types: [24, 19, 18, 21, 20, 22, 25, 26] },
		{ key: 'report', name: '신고 접수 (119 · 122)', types: [27, 28, 29] },
		{ key: 'radio', name: '교신 (VTS · SSB)', types: [38, 37, 31, 32, 33, 34, 35, 36, 39] },
		{ key: 'command', name: '해경 · 청와대', types: [30, 41, 42, 43, 44, 45, 47, 48, 46, 49, 40] },
	];
	const NUMBERS = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];

	const two = (n) => String(n).padStart(2, '0');
	/** epoch ms → 한국 시간 {M, D, h, m, s} */
	function kst(ms) {
		const d = new Date(ms + 9 * 60 * MIN);
		return { M: d.getUTCMonth() + 1, D: d.getUTCDate(), h: d.getUTCHours(), m: d.getUTCMinutes(), s: d.getUTCSeconds() };
	}
	const hm = (ms) => { const t = kst(ms); return two(t.h) + ':' + two(t.m); };
	const hms = (ms) => hm(ms) + ':' + two(kst(ms).s);
	function duration(ms) {
		const s = Math.round(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
		return [h && h + '시간', m && m + '분', (s % 60 || s < 60) && (s % 60) + '초'].filter(Boolean).join(' ');
	}
	const spanLabel = (min) => (min >= 60 ? min / 60 + '시간' : min + '분');

	function el(tag, cls, parent, text) {
		const n = document.createElement(tag);
		if (cls) n.className = cls;
		if (text != null) n.textContent = text;
		if (parent) parent.appendChild(n);
		return n;
	}
	function button(cls, parent, label, text) {
		const b = el('button', cls, parent, text);
		b.type = 'button';
		if (label) b.setAttribute('aria-label', label);
		return b;
	}

	function create(root, opt) {
		const start = opt.start, end = opt.end, total = end - start;
		const ratio = (ms) => (Math.min(Math.max(ms, start), end) - start) / total;
		const pct = (r) => (r * 100).toFixed(4) + '%';

		const tools = root.querySelector('.tt-tools');
		const ruler = root.querySelector('.tt-ruler');
		const body = root.querySelector('.tt-body');

		// ---------- 뼈대 ----------
		const zoomOut = button('tt-zoom', tools, '넓게 보기', '−');
		const zoomText = el('span', 'tt-zoom-text', tools);
		const zoomIn = button('tt-zoom', tools, '좁게 자세히 보기', '+');
		zoomText.setAttribute('aria-live', 'polite');

		const rulerIn = el('div', 'tt-ruler-in', ruler);
		const rulerTicks = el('div', 'tt-ticks', rulerIn);
		const rulerNow = el('div', 'tt-now tt-now-head', rulerIn);

		const labels = el('div', 'tt-labels', body);
		const scroll = el('div', 'tt-scroll', body);
		const lanes = el('div', 'tt-lanes', scroll);
		const grid = el('div', 'tt-grid', lanes);
		const now = el('div', 'tt-now', lanes);
		const backToNow = button('tt-back', body, null, '현재 위치로');
		backToNow.hidden = true;
		const tip = el('div', 'tt-tip', document.body);
		tip.setAttribute('role', 'tooltip');
		tip.hidden = true;

		// ---------- 행 ----------
		const items = [];  // 모든 막대·사건 {kind, data, s, e, node, row}
		const rows = [];   // 키보드 이동 순서대로 {node, label, items, group}

		function addItem(row, laneNode, kind, data, s, e, label) {
			const node = button(kind === 'issue' ? 'tt-issue' : 'tt-bar', laneNode, label);
			node.tabIndex = -1;
			node.style.left = pct(ratio(s));
			if (kind === 'event') node.style.width = pct(ratio(e) - ratio(s));
			const it = { kind, data, s, e, node, row, i: items.length };
			node.dataset.i = it.i;
			items.push(it);
			row.items.push(it);
			return it;
		}

		// 주요 사건
		const issueRow = { items: [], group: null };
		issueRow.label = el('div', 'tt-label tt-label-issue', labels);
		el('span', null, issueRow.label, '주요 사건');
		issueRow.node = el('div', 'tt-lane tt-lane-issue', lanes);
		opt.issues.filter((x) => x.ms >= start && x.ms <= end).sort((a, b) => a.ms - b.ms).forEach((x) => {
			addItem(issueRow, issueRow.node, 'issue', x, x.ms, x.ms, hms(x.ms) + ' ' + x.content);
		});
		rows.push(issueRow);

		// 이벤트를 typeId 로 모은다
		const byType = new Map();
		opt.events.forEach((ev) => {
			if (!byType.has(ev.typeId)) byType.set(ev.typeId, []);
			byType.get(ev.typeId).push(ev);
		});
		const known = new Set(GROUPS.flatMap((g) => g.types));
		const others = [...byType.keys()].filter((t) => !known.has(t));
		const groups = others.length ? GROUPS.concat({ key: 'etc', name: '기타', types: others }) : GROUPS;

		// 같은 이름이 여러 행이면 번호를 붙인다
		const nameCount = new Map(), nameSeen = new Map();
		byType.forEach((list) => nameCount.set(list[0].category, (nameCount.get(list[0].category) || 0) + 1));

		groups.forEach((g) => {
			const types = g.types.filter((t) => byType.has(t));
			if (!types.length) return;
			const group = { key: g.key, rows: [], open: true };
			const head = button('tt-label tt-group tt-c-' + g.key, labels);
			head.setAttribute('aria-expanded', 'true');
			el('i', 'tt-chevron', head);
			el('span', 'tt-group-name', head, g.name);
			el('span', 'tt-group-count', head, String(types.length));
			const headLane = el('div', 'tt-lane tt-lane-group tt-c-' + g.key, lanes);

			types.forEach((t) => {
				const list = byType.get(t).sort((a, b) => a.startTimestamp - b.startTimestamp);
				let name = list[0].category;
				if (nameCount.get(name) > 1) {
					const n = nameSeen.get(name) || 0;
					nameSeen.set(name, n + 1);
					name += ' ' + (NUMBERS[n] || n + 1);
				}
				const row = { items: [], group, name };
				row.label = el('div', 'tt-label tt-c-' + g.key, labels);
				el('span', null, row.label, name);
				row.label.title = name;
				row.node = el('div', 'tt-lane tt-c-' + g.key, lanes);
				list.forEach((ev) => {
					const s = ev.startTimestamp, e = ev.endUnverified ? s : Math.max(ev.endTimestamp, s);
					addItem(row, row.node, 'event', ev, s, e, name + ' ' + hms(s) + (ev.endUnverified ? '' : '부터 ' + hms(e) + '까지'));
				});
				rows.push(row);
				group.rows.push(row);
			});

			// 접었을 때 묶음 줄에 보여줄 요약 막대 (30초 안쪽으로 이어진 것은 합친다)
			const merged = [];
			group.rows.flatMap((r) => r.items).sort((a, b) => a.s - b.s).forEach((it) => {
				const last = merged[merged.length - 1];
				if (last && it.s - last[1] < 30000) last[1] = Math.max(last[1], it.e);
				else merged.push([it.s, it.e]);
			});
			merged.forEach(([s, e]) => {
				const m = el('span', 'tt-sum', headLane);
				m.style.left = pct(ratio(s));
				m.style.width = pct(ratio(e) - ratio(s));
			});

			const toggle = () => {
				group.open = !group.open;
				head.setAttribute('aria-expanded', String(group.open));
				headLane.classList.toggle('is-closed', !group.open);
				group.rows.forEach((r) => { r.label.hidden = r.node.hidden = !group.open; });
				hideTip();
			};
			head.addEventListener('click', toggle);
			if (opt.compact && rows.length > group.rows.length + 1) toggle();
		});

		// ---------- 확대 ----------
		const fullMin = total / MIN;
		const spans = [fullMin].concat([180, 120, 60, 30, 15].filter((m) => m < fullMin * 0.8));
		let zoom = Math.max(0, spans.indexOf(opt.spanMin));
		let viewW = 0, laneW = 0, nowMs = start, following = true, lastLeft = 0;

		const STEPS = [1, 2, 5, 10, 15, 30, 60, 120];
		function drawTicks() {
			const pxPerMin = laneW / fullMin;
			const step = (STEPS.find((s) => s * pxPerMin >= 64) || 120) * MIN;
			const minor = document.createDocumentFragment(), lines = document.createDocumentFragment();
			// 한국 시간 정각 기준으로 눈금을 맞춘다 (UTC+9 는 정시 차이라 epoch 기준 나눗셈과 어긋나지 않는다)
			for (let t = Math.ceil(start / step) * step; t <= end; t += step) {
				const k = kst(t), hour = k.m === 0, x = ratio(t) * laneW;
				const line = el('div', 'tt-line' + (hour ? ' is-hour' : ''), lines);
				line.style.left = pct(ratio(t));
				const text = el('span', 'tt-tick' + (hour ? ' is-hour' : ''), minor, (k.h === 0 && hour ? k.M + '/' + k.D + ' ' : '') + hm(t));
				text.style.left = pct(ratio(t));
				if (x < 22) text.classList.add('is-first');
				else if (laneW - x < 22) text.classList.add('is-last');
			}
			rulerTicks.replaceChildren(minor);
			grid.replaceChildren(lines);
		}

		// 가까운 사건 표시가 겹치지 않게 위아래로 나눠 놓는다
		function placeIssues() {
			const W = 15, MAX = 4, lastX = [];
			issueRow.items.forEach((it) => {
				const x = ratio(it.s) * laneW;
				let lane = lastX.findIndex((v) => x - v >= W);
				if (lane < 0) {
					if (lastX.length < MAX) lane = lastX.push(0) - 1;
					else lane = lastX.indexOf(Math.min(...lastX));
				}
				lastX[lane] = x;
				it.node.style.top = 3 + lane * 17 + 'px';
			});
			const h = Math.max(1, lastX.length) * 17 + 8 + 'px';
			issueRow.node.style.height = issueRow.label.style.height = h;
		}

		function setScroll(x) {
			lastLeft = Math.round(Math.min(Math.max(x, 0), Math.max(0, laneW - viewW)));
			scroll.scrollLeft = lastLeft;
			rulerIn.style.transform = 'translateX(' + -lastLeft + 'px)';
		}

		function layout(anchorMs) {
			// 확대·축소해도 기준 시각이 화면의 같은 자리에 있게 한다
			const anchorX = laneW ? ratio(anchorMs) * laneW - scroll.scrollLeft : 0;
			viewW = scroll.clientWidth;
			laneW = viewW * fullMin / spans[zoom];
			lanes.style.width = rulerIn.style.width = laneW + 'px';
			drawTicks();
			placeIssues();
			setScroll(ratio(anchorMs) * laneW - anchorX);
			zoomText.textContent = zoom === 0 ? '전체' : spanLabel(spans[zoom]);
			zoomOut.disabled = zoom === 0;
			zoomIn.disabled = zoom === spans.length - 1;
			root.classList.toggle('is-zoomed', zoom > 0);
			moveNow();
		}

		function setZoom(z) {
			const next = Math.min(Math.max(z, 0), spans.length - 1);
			if (next === zoom) return;
			zoom = next;
			hideTip();
			layout(nowInView() ? nowMs : start + (scroll.scrollLeft + viewW / 2) / laneW * total);
		}
		zoomIn.addEventListener('click', () => setZoom(zoom + 1));
		zoomOut.addEventListener('click', () => setZoom(zoom - 1));

		// ---------- 현재선 ----------
		function nowInView() {
			const x = ratio(nowMs) * laneW - scroll.scrollLeft;
			return x >= 0 && x <= viewW;
		}
		function moveNow() {
			const x = ratio(nowMs) * laneW, t = 'translateX(' + x.toFixed(1) + 'px)';
			now.style.transform = t;
			rulerNow.style.transform = t;
			if (following && laneW > viewW) setScroll(x - viewW * 0.4);
			backToNow.hidden = following || nowInView();
		}
		scroll.addEventListener('scroll', () => {
			const left = scroll.scrollLeft;
			rulerIn.style.transform = 'translateX(' + -left + 'px)';
			if (Math.abs(left - lastLeft) > 2) { // 사용자가 직접 옮겼으면 따라가기를 멈춘다
				following = false;
				lastLeft = left;
				hideTip();
			}
			backToNow.hidden = following || nowInView();
		}, { passive: true });
		backToNow.addEventListener('click', () => { following = true; moveNow(); });

		// 지금 진행 중인 막대와 행 표시. 바뀐 것만 고친다
		let active = new Set(), activeRows = new Set();
		function markActive() {
			const next = new Set(), nextRows = new Set();
			for (const it of items) {
				if (it.kind === 'event' && it.s <= nowMs && nowMs < Math.max(it.e, it.s + 1000)) { next.add(it); nextRows.add(it.row); }
			}
			active.forEach((it) => { if (!next.has(it)) it.node.classList.remove('is-on'); });
			next.forEach((it) => { if (!active.has(it)) it.node.classList.add('is-on'); });
			activeRows.forEach((r) => { if (!nextRows.has(r)) r.label.classList.remove('is-on'); });
			nextRows.forEach((r) => { if (!activeRows.has(r)) r.label.classList.add('is-on'); });
			active = next;
			activeRows = nextRows;
		}
		function setTime(ms) {
			nowMs = Math.min(Math.max(ms, start), end);
			moveNow();
			markActive();
		}

		// ---------- 고르기 ----------
		let hovered = null, selected = null;
		function itemOf(target) {
			const n = target.closest ? target.closest('.tt-bar, .tt-issue') : null;
			return n ? items[n.dataset.i] : null;
		}
		/** 포인터 위치에서 고를 막대: 바로 아래 막대, 없으면 같은 행에서 가까운 막대. 손가락은 더 넓게 본다 */
		let touching = false;
		lanes.addEventListener('pointerdown', (e) => { touching = e.pointerType === 'touch'; });
		function pickAt(e) {
			const direct = itemOf(e.target);
			if (direct) return direct;
			const laneNode = e.target.closest('.tt-lane');
			const row = laneNode && rows.find((r) => r.node === laneNode);
			if (!row || row === issueRow) return null;
			const x = e.clientX - lanes.getBoundingClientRect().left;
			let best = null, bestD = touching ? HIT_TOUCH_PX : HIT_PX;
			row.items.forEach((it) => {
				const a = ratio(it.s) * laneW, b = Math.max(ratio(it.e) * laneW, a + 3);
				const d = x < a ? a - x : x > b ? x - b : 0;
				if (d < bestD) { best = it; bestD = d; }
			});
			return best;
		}

		function showTip(it) {
			tip.replaceChildren();
			if (it.kind === 'issue') {
				el('b', null, tip, hms(it.s));
				el('span', null, tip, it.data.content);
			} else {
				const unverified = it.data.endUnverified;
				el('b', null, tip, hms(it.s) + (unverified ? '' : ' – ' + hms(it.e)));
				el('span', null, tip, it.row.name + (unverified ? '' : ' · ' + duration(it.e - it.s)));
			}
			tip.hidden = false;
			const r = it.node.getBoundingClientRect(), v = scroll.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
			const mid = (Math.max(r.left, v.left) + Math.min(r.right, v.right)) / 2;
			tip.style.left = Math.min(Math.max(mid - w / 2, 8), document.documentElement.clientWidth - w - 8) + 'px';
			tip.style.top = (r.top - h - 8 < 8 ? r.bottom + 8 : r.top - h - 8) + 'px';
		}
		function hideTip() { tip.hidden = true; }
		function setHover(it) {
			if (it === hovered) return;
			if (hovered) hovered.node.classList.remove('is-hover');
			hovered = it;
			lanes.style.cursor = it ? 'pointer' : '';
			if (it) { it.node.classList.add('is-hover'); showTip(it); } else hideTip();
		}
		lanes.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') setHover(pickAt(e)); });
		lanes.addEventListener('pointerleave', () => setHover(null));
		window.addEventListener('scroll', () => setHover(null), { passive: true });

		function fire(it) {
			following = true;
			focusItem(it, false);
			if (it.kind === 'issue') opt.onIssue(it.data);
			else opt.onPick(it.data);
		}
		let tipTimer = 0;
		lanes.addEventListener('click', (e) => {
			const it = pickAt(e);
			if (!it) return;
			fire(it);
			// 손가락에는 마우스를 올리는 동작이 없으니, 무엇을 눌렀는지 잠깐 보여준다
			if (!touching) return;
			showTip(it);
			clearTimeout(tipTimer);
			tipTimer = setTimeout(hideTip, 2500);
		});

		// ---------- 키보드: Tab 한 번으로 들어와 좌우는 같은 행, 위아래는 다른 행 ----------
		let tabStop = null;
		function focusItem(it, move) {
			if (tabStop) tabStop.node.tabIndex = -1;
			tabStop = it;
			it.node.tabIndex = 0;
			if (move) {
				const x = ratio(it.s) * laneW;
				if (x < scroll.scrollLeft || x > scroll.scrollLeft + viewW) { following = false; setScroll(x - viewW * 0.4); }
				it.node.focus({ preventScroll: true });
				it.node.scrollIntoView({ block: 'nearest', inline: 'nearest' });
			}
		}
		if (items.length) focusItem(items[0], false);
		lanes.addEventListener('keydown', (e) => {
			const it = itemOf(e.target);
			if (!it) return;
			const list = it.row.items, i = list.indexOf(it);
			let next = null;
			if (e.key === 'ArrowRight') next = list[i + 1];
			else if (e.key === 'ArrowLeft') next = list[i - 1];
			else if (e.key === 'Home') next = list[0];
			else if (e.key === 'End') next = list[list.length - 1];
			else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
				const dir = e.key === 'ArrowDown' ? 1 : -1;
				let r = rows.indexOf(it.row) + dir;
				while (rows[r] && (rows[r].node.hidden || !rows[r].items.length)) r += dir;
				if (rows[r]) next = rows[r].items.reduce((a, b) => (Math.abs(b.s - it.s) < Math.abs(a.s - it.s) ? b : a));
			} else return;
			e.preventDefault();
			if (next) focusItem(next, true);
		});
		lanes.addEventListener('focusin', (e) => { const it = itemOf(e.target); if (it && it.node.matches(':focus-visible')) showTip(it); });
		lanes.addEventListener('focusout', hideTip);

		// ---------- 눈금자를 누르거나 끌어서 이동 ----------
		function seekAt(e, done) {
			const r = rulerIn.getBoundingClientRect();
			opt.onSeek(start + Math.min(Math.max((e.clientX - r.left) / laneW, 0), 1) * total, done);
		}
		ruler.addEventListener('pointerdown', (e) => {
			if (e.button !== 0) return;
			e.preventDefault();
			ruler.setPointerCapture(e.pointerId);
			const wasFollowing = following;
			following = false; // 끄는 동안 눈금자가 밀리지 않게
			seekAt(e, false);
			const move = (m) => seekAt(m, false);
			const up = (u) => {
				ruler.removeEventListener('pointermove', move);
				ruler.removeEventListener('pointerup', up);
				ruler.removeEventListener('pointercancel', up);
				following = wasFollowing || nowInView();
				seekAt(u, true);
			};
			ruler.addEventListener('pointermove', move);
			ruler.addEventListener('pointerup', up);
			ruler.addEventListener('pointercancel', up);
		});

		// 폭이 0 이면 가려진 것(모바일의 사건 목록 보기)이라 그대로 둔다
		new ResizeObserver(() => { if (scroll.clientWidth && scroll.clientWidth !== viewW) layout(nowMs); }).observe(scroll);
		layout(nowMs);
		markActive();

		return {
			setTime,
			follow() { following = true; },
			select(ownId) {
				if (selected) selected.node.classList.remove('is-selected');
				selected = ownId == null ? null : items.find((it) => it.kind === 'event' && it.data.ownId === ownId) || null;
				if (selected) selected.node.classList.add('is-selected');
			},
		};
	}

	return { create, kst, hms };
})();
