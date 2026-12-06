(function () {
  'use strict';

  // Tabs. Without JavaScript every section stays visible.
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });

  function select(index, focus) {
    tabs.forEach(function (t, i) {
      var on = i === index;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    if (focus) { tabs[index].focus(); }
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i, false); });
    t.addEventListener('keydown', function (e) {
      var n = tabs.length;
      if (e.key === 'ArrowRight') { e.preventDefault(); select((i + 1) % n, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); select((i - 1 + n) % n, true); }
      else if (e.key === 'Home') { e.preventDefault(); select(0, true); }
      else if (e.key === 'End') { e.preventDefault(); select(n - 1, true); }
    });
  });
  select(0, false);

  // Quick questions. Text is set with textContent only.
  var cards = [
    ['What is the one-line version of what you do?',
     'I take stalled or outdated systems and turn them into modern ones that scale, and I build the team that keeps them running.'],
    ['What is your biggest scale story?',
     'I moved autonomous vehicle simulation from an on-premises setup to the cloud and raised daily test volume about 100x, from roughly 10 to roughly 1,000.'],
    ['When did you challenge a plan that was not working?',
     'On a reporting program with 80+ unreliable or stalled reports. I argued for a different technology direction, defined a governed-data approach and led the teams that automated the reports.'],
    ['What is your best turnaround?',
     'A project to bring a sales process in-house that had been stalled for over a year. We delivered in under 12 months, about 50% faster, and the knowledge stayed in the company.'],
    ['What did you build from scratch?',
     'The first real-time Customer 360 capability at Epsilon. The new business grew about 200% and participating retailers saw about 30% higher order values.'],
    ['How do you develop people?',
     'On the Salesforce program I picked a ten-person team and gave each person an individual training and certification path, plus vendor handover, documentation and succession plans.'],
    ['What is your approach to AI?',
     'Start with governed, reliable data, pair it with real business problems, and train people to use it. I co-led an eight-session AI learning cohort for about 70 colleagues.'],
    ['What do you want to be remembered for?',
     'Being the leader you bring in when something important has to get fundamentally better, and leaving it stronger than I found it.']
  ];
  var idx = 0;
  var q = document.getElementById('fq');
  var a = document.getElementById('fa');
  var c = document.getElementById('fc');

  function show() {
    q.textContent = cards[idx][0];
    a.textContent = cards[idx][1];
    a.hidden = true;
    c.textContent = 'Question ' + (idx + 1) + ' of ' + cards.length;
  }
  document.getElementById('reveal').addEventListener('click', function () { a.hidden = false; });
  document.getElementById('next').addEventListener('click', function () { idx = (idx + 1) % cards.length; show(); });
  show();

  // Email is assembled on click so it is not in the page source for scrapers.
  var user = 'amir.abdelsayed';
  var host = 'gmail' + '.com';
  document.getElementById('mail').addEventListener('click', function () {
    var address = user + '@' + host;
    var out = document.getElementById('addr');
    out.textContent = address;
    out.hidden = false;
    window.location.href = 'mailto:' + address;
  });
})();
