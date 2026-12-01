/* face: Studio registry entry (same look as Must Do's, own pictures) */
(function () {
  const L = (n) => `<li class="item${n[0] ? ' done' : ''}"><span class="tick"></span><span class="name">${n[1]}</span></li>`;
  const body = {
    check: `<div class="meter"><i style="width:60%"></i></div><ul class="list">${L([1,'Lip exfoliation & balm'])}${L([0,'Skincare reading, 10 mins'])}</ul>`,
    week: `<div class="week" style="min-height:90px"><div class="bcol full"><div class="bbar"><i style="height:100%"></i></div><span class="blab">Tue</span></div><div class="bcol"><div class="bbar"><i style="height:70%"></i></div><span class="blab">Wed</span></div><div class="bcol"><div class="bbar"><i style="height:35%"></i></div><span class="blab">Thu</span></div><div class="bcol today full"><div class="bbar"><i style="height:100%"></i></div><span class="blab">Fri</span></div></div>`,
    month: `<div class="heat" style="max-width:220px"><i class="l4"></i><i class="l3"></i><i class="l2"></i><i class="l0"></i><i class="l1"></i><i class="l4"></i><i class="l4 today"></i></div>`,
    manage: `<div class="adder"><input placeholder="Rice exfoliation…"><button class="btn" type="button">Add</button></div><ul class="list edit">${L([0,'Skincare reading, 10 mins'])}</ul>`,
  };
  NW.pages.face = {
    id: 'face', name: 'Best Face', folder: 'face', themeKey: 'mustdo-theme',
    css: ['style.css', 'shanks.css'], today: 'MON, 16 NOV',
    themes: [{ id: 'classic', name: 'Classic', note: 'Crimson & dark gold' }, { id: 'shanks', name: 'Shanks', note: 'Warmer red, brighter brass' }],
    roles: { a: { name: 'Accent', note: 'done tiles, buttons, labels', h: 40, s: .62 },
             b: { name: 'Secondary', note: 'bars, today, streak', h: 2, s: .66 },
             w: { name: 'Wall', note: 'the dark card behind everything', h: 355, s: .55 } },
    cards: [
      { id: 'check',  title: 'Best Face',        sub: 'MON, 16 NOV',   side: '<span class="count">3 / 5</span>',    body: body.check },
      { id: 'week',   title: 'This week',       sub: 'LAST 7 DAYS · 6 LOGGED', side: '<span class="num">80%</span>', body: body.week },
      { id: 'month',  title: 'Last 30 days',    sub: '13 OCT – 16 NOV', side: '<span class="count">2-day streak</span>', body: body.month },
      { id: 'manage', title: 'Your face list',        sub: '5 ON THE LIST', side: '', body: body.manage },
    ],
    art: {
      classic: { check: ['/mustdo/art/2.webp', 50, 36], week: ['/mustdo/art/1.webp', 62, 28], month: ['/mustdo/art/7.webp', 50, 26], manage: ['/mustdo/art/3.webp', 50, 24] },
      shanks:  { check: ['/mustdo/art/4.webp', 50, 40], week: ['/mustdo/art/5.webp', 50, 0], month: ['/mustdo/art/6.webp', 58, 50], manage: ['/mustdo/art/7.webp', 82, 30] },
    },
  };
})();
