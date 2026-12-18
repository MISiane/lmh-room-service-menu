// Created by Edriane Mina, MIS Staff - Le Monet Hotel
(function () {
  'use strict';

  var sel = document.getElementById('jump');
  if (!sel) return;

  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lock = false, lockTimer = null, ticking = false;

  /* Picking a section scrolls to it */
  sel.addEventListener('change', function () {
    var el = document.getElementById(sel.value);
    if (!el) return;
    lock = true;                      // don't let the scroll tracker fight the smooth scroll
    clearTimeout(lockTimer);
    lockTimer = setTimeout(function () { lock = false; follow(); }, 900);
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    try { history.replaceState(null, '', '#' + sel.value); } catch (e) {}
  });

  /* While scrolling, the dropdown shows the section you are in */
  function follow() {
    if (lock) return;
    var current = sections[0];
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= 84) current = sections[i];
    }
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = sections[sections.length - 1];
    if (sel.value !== current.id) sel.value = current.id;
  }

  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; follow(); });
  }, { passive: true });

  follow();
})();
