window.SewolTrack = (function () {
	'use strict';

	const MIN = 60000;
	const HIT_PX = 8, HIT_TOUCH_PX = 18;
	const ICONS = {
		ribbon: [598, 'M397 533q62-98 82-142q25-56 27-124q2-62-15.5-120q-17.5-58-49.5-94l2 3l-2-3q-20-24-60-38.5q-40-14.5-82-14.5q-42 0-82 14.5q-40 14.5-60 38.5l-1 3l1-3q-31 36-49 93.5q-18 57.5-16 120.5q2 68 28 124q20 44 82 142q-99 139-202 260l78 207l2-3q121-169 219-316q99 147 219 317l2 2l79-207q-103-120-202-260zM299 388q-12-18-24-37q-52-83-82-142q31-53 106-53q75 0 106 53l14-27l-14 27q-29 58-82 141z'],
		play: [894, 'M841 408l-682-394q-25-14-53.5-14q-28.5 0-53 14q-24.5 14-38.5 39q-14 25-14 53l0 788q0 28 14 52.5q14 24.5 38.5 39q24.5 14.5 53 14.5q28.5 0 53.5-14l682-394q25-15 39-39.5q14-24.5 14-52.5q0-28-14-52.5q-14-24.5-39-39.5z'],
		pause: [760, 'M587 0l81 0q38 0 65.5 27q27.5 27 27.5 65l0 816q0 38-27.5 65q-27.5 27-65.5 27l-81 0q-38 0-65-27q-27-27-27-65l0-816q0-38 27-65q27-27 65-27zM92 0l81 0q38 0 65.5 27q27.5 27 27.5 65l0 816q0 38-27.5 65q-27.5 27-65.5 27l-81 0q-38 0-65-27q-27-27-27-65l0-816q0-38 27-65q27-27 65-27z'],
	};
	const iconNodes = {};
	function icon(name) {
		if (!iconNodes[name]) {
			const [width, d] = ICONS[name], box = document.createElement('div');
			box.innerHTML = '<svg width="' + width / 1000 + 'em" height="1em" viewBox="0 0 ' + width + ' 1000" fill="currentColor" aria-hidden="true"><path d="' + d + '"/></svg>';
			iconNodes[name] = box.firstChild;
		}
		return iconNodes[name].cloneNode(true);
	}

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

		const items = [];
		const rows = [];

		function addItem(row, laneNode, kind, data, s, e, label) {
			const node = button(kind === 'issue' ? 'tt-issue' : 'tt-bar', laneNode, label);
			node.tabIndex = -1;
			node.style.left = pct(ratio(s));
			if (kind === 'event') node.style.width = pct(ratio(e) - ratio(s));
			else node.append(icon('ribbon'));
			const it = { kind, data, s, e, node, row, i: items.length };
			node.dataset.i = it.i;
			items.push(it);
			row.items.push(it);
			return it;
		}

		const issueRow = { items: [], group: null };
		issueRow.label = el('div', 'tt-label tt-label-issue', labels);
		el('span', null, issueRow.label, '주요 사건');
		issueRow.node = el('div', 'tt-lane tt-lane-issue', lanes);
		opt.issues.filter((x) => x.ms >= start && x.ms <= end).sort((a, b) => a.ms - b.ms).forEach((x) => {
			addItem(issueRow, issueRow.node, 'issue', x, x.ms, x.ms, hms(x.ms) + ' ' + x.content);
		});
		rows.push(issueRow);

		const byType = new Map();
		opt.events.forEach((ev) => {
			if (!byType.has(ev.typeId)) byType.set(ev.typeId, []);
			byType.get(ev.typeId).push(ev);
		});
		const known = new Set(GROUPS.flatMap((g) => g.types));
		const others = [...byType.keys()].filter((t) => !known.has(t));
		const groups = others.length ? GROUPS.concat({ key: 'etc', name: '기타', types: others }) : GROUPS;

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

		const fullMin = total / MIN;
		const spans = [fullMin].concat([180, 120, 60, 30, 15].filter((m) => m < fullMin * 0.8));
		let zoom = Math.max(0, spans.indexOf(opt.spanMin));
		let viewW = 0, laneW = 0, nowMs = start, following = true, lastLeft = 0;

		const STEPS = [1, 2, 5, 10, 15, 30, 60, 120];
		function drawTicks() {
			const pxPerMin = laneW / fullMin;
			const step = (STEPS.find((s) => s * pxPerMin >= 64) || 120) * MIN;
			const minor = document.createDocumentFragment(), lines = document.createDocumentFragment();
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
			if (Math.abs(left - lastLeft) > 2) {
				following = false;
				lastLeft = left;
				hideTip();
			}
			backToNow.hidden = following || nowInView();
		}, { passive: true });
		backToNow.addEventListener('click', () => { following = true; moveNow(); });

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

		let hovered = null, selected = null;
		function itemOf(target) {
			const n = target.closest ? target.closest('.tt-bar, .tt-issue') : null;
			return n ? items[n.dataset.i] : null;
		}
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
			if (!touching) return;
			showTip(it);
			clearTimeout(tipTimer);
			tipTimer = setTimeout(hideTip, 2500);
		});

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

		function seekAt(e, done) {
			const r = rulerIn.getBoundingClientRect();
			opt.onSeek(start + Math.min(Math.max((e.clientX - r.left) / laneW, 0), 1) * total, done);
		}
		ruler.addEventListener('pointerdown', (e) => {
			if (e.button !== 0) return;
			e.preventDefault();
			ruler.setPointerCapture(e.pointerId);
			const wasFollowing = following;
			following = false;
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

	return { create, kst, hms, icon };
})();
