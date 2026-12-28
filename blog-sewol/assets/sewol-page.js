/*
 * blog.newstapa.org/sewol/ 페이지 동작. 뉴스타파가 이 페이지에 필요한 것만 새로 작성했다 (jQuery 사용).
 *  1. 50px 이상 내리면 상단 메뉴에 sws-scrolled 상태
 *  2. 메뉴의 # 링크는 그 섹션으로 1초 동안 부드럽게 이동
 *  3. 스크롤 위치에 맞춰 현재 섹션 메뉴에 active
 *  4. 타임라인 항목이 화면 안으로 150px 들어오면 sws-hiding → sws-visible
 */
(function ($) {
  'use strict';

  var MENU_SCROLLED_AT = 50;   // 메뉴 모양이 바뀌는 스크롤 위치
  var MENU_OFFSET = 50;        // 섹션 판정 때 빼는 고정 메뉴 몫
  var REVEAL_INSET = 150;      // 화면 아래에서 이만큼 들어와야 나타남

  $(function () {
    var $win = $(window);
    var $header = $('#sws-topnav');
    var $menu = $('#sws-nav');

    // 1. 메뉴 모양
    function updateHeader() {
      $header.toggleClass('sws-scrolled', $win.scrollTop() >= MENU_SCROLLED_AT);
    }

    // 2. 부드러운 이동 (# 로 시작하고 대상이 있는 링크만. 다른 링크는 그대로 둔다)
    $menu.on('click', 'a', function (e) {
      var href = $(this).attr('href') || '';
      if (href.charAt(0) !== '#' || href.length < 2) return;
      var $target = $(href).first();
      if (!$target.length) return;
      e.preventDefault();
      $('html, body').stop().animate({ scrollTop: $target.offset().top }, 1000);
    });

    // 3. 현재 섹션 강조
    var sections = [];
    function measureSections() {
      sections = [];
      $menu.find('a').each(function () {
        var href = $(this).attr('href') || '';
        if (href.charAt(0) !== '#' || href.length < 2) return;
        var $target = $(href).first();
        if ($target.length) sections.push({ li: $(this).parent(), top: Math.round($target.offset().top) - MENU_OFFSET });
      });
    }
    function updateActive() {
      var pos = $win.scrollTop();
      var half = Math.round($win.height() / 2);
      var current = null;
      for (var i = 0; i < sections.length; i++) if (sections[i].top - half < pos) current = sections[i];
      if (current && !current.li.hasClass('active')) {
        $menu.find('li.active').removeClass('active');
        current.li.addClass('active');
      }
    }

    // 4. 타임라인 나타나기
    function reveal() {
      var bottom = $win.scrollTop() + $win.height() - REVEAL_INSET;
      $('.sws-timeline > li.sws-hiding').each(function () {
        if ($(this).offset().top <= bottom) $(this).removeClass('sws-hiding').addClass('sws-visible');
      });
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        measureSections();
        updateHeader();
        updateActive();
        reveal();
      });
    }

    measureSections();
    $win.on('scroll', onScroll);
    // 피드 이미지가 늦게 들어와 높이가 바뀌므로 섹션 위치를 다시 잰다
    $win.on('resize load', function () { measureSections(); onScroll(); });
    updateHeader();
    reveal();
  });
})(jQuery);
