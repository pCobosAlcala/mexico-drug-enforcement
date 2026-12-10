// Review status of each section, shown as a colored dot next to its tab.
// Edit only this list: green = ready to share, yellow = needs a final check, red = pending review.
// Tracker kept in code/2026/peter/mexico_drug_justice/STATUS.md (section "Site review tracker").
window.MX_REVIEW = {
  'index.html': 'yellow',        // What data exists: last verification before sharing
  'seizures.html': 'green',      // Seizures: ready to share
  'precursors.html': 'red',      // Precursors: pending review
  'labs.html': 'green',          // Labs: ready to share
  'arrests.html': 'red',         // Arrests: pending, next step and urgent
  'eradication.html': 'red',     // Eradication, incineration, airstrips: pending review
  'limitations.html': 'red'      // Limitations: next step and urgent
};
(function () {
  const TEXT = { green: 'Ready to share', yellow: 'Needs a final check', red: 'Pending review' };
  function mark() {
    document.querySelectorAll('.site-nav a.tab').forEach(a => {
      const st = window.MX_REVIEW[(a.getAttribute('href') || '').split('?')[0]];
      if (!st || a.querySelector('.st-dot')) return;
      const dot = document.createElement('span');
      dot.className = 'st-dot st-' + st;
      dot.setAttribute('role', 'img');
      dot.setAttribute('aria-label', TEXT[st]);
      dot.title = TEXT[st];
      a.title = TEXT[st];
      a.prepend(dot);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mark); else mark();
})();
