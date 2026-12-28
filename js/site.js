
(function () {
	var btn = document.querySelector('.sw-go-to');
	if (!btn) return;
	var OFFSET = 700, shown = false;
	function update() {
		var show = (window.pageYOffset || document.documentElement.scrollTop) > OFFSET;
		if (show === shown) return;
		shown = show;
		btn.classList.toggle('sw-go-to-show', show);
		btn.classList.toggle('sw-go-to-hide', !show);
	}
	window.addEventListener('scroll', update, { passive: true });
	update();
	btn.addEventListener('click', function (e) {
		e.preventDefault();
		window.scrollTo({ top: 0, behavior: 'smooth' });
	});
})();
