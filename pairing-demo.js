/*
 * FlavorForge one-click aroma pairing proof.
 * A deterministic weighted-compound scorer for the above-fold judge demo.
 */
(function () {
  'use strict';

  var INGREDIENTS = {
    corianderSeed: {
      label: 'coriander seed',
      total: 100,
      compounds: {
        'linalool': 52,
        'alpha-pinene': 10,
        'limonene': 9,
        'geraniol': 8,
        'camphor': 6,
        'myrcene': 5,
        'borneol': 5,
        'decanal': 5
      },
      handling: []
    },
    orangeZest: {
      label: 'orange zest',
      total: 100,
      compounds: {
        'limonene': 62,
        'myrcene': 8,
        'alpha-pinene': 4,
        'octanal': 8,
        'linalool': 6,
        'citral': 4,
        'decanal': 8
      },
      handling: ['wash the citrus surface and use food-grade zest']
    },
    lemonZest: {
      label: 'lemon zest',
      total: 100,
      compounds: {
        'limonene': 58,
        'citral': 12,
        'alpha-pinene': 8,
        'myrcene': 6,
        'linalool': 4,
        'decanal': 4,
        'gamma-terpinene': 8
      },
      handling: ['wash the citrus surface and use food-grade zest']
    }
  };

  function pct(value) {
    return (Math.round(value * 10) / 10).toFixed(1) + '%';
  }

  function overlapReport(baseId, candidateId) {
    var base = INGREDIENTS[baseId];
    var candidate = INGREDIENTS[candidateId];
    if (!base || !candidate) throw new Error('unknown aroma ingredient');
    var keys = {};
    Object.keys(base.compounds).forEach(function (key) { keys[key] = true; });
    Object.keys(candidate.compounds).forEach(function (key) { keys[key] = true; });
    var sharedMass = 0;
    var shared = [];
    Object.keys(keys).forEach(function (key) {
      var a = base.compounds[key] || 0;
      var b = candidate.compounds[key] || 0;
      var mass = Math.min(a, b);
      if (mass > 0) {
        sharedMass += mass;
        shared.push({ name: key, base: a, candidate: b, mass: mass });
      }
    });
    shared.sort(function (a, b) { return b.mass - a.mass || a.name.localeCompare(b.name); });
    var denominator = Math.min(base.total, candidate.total);
    return {
      base: base.label,
      candidate: candidate.label,
      score: denominator > 0 ? sharedMass / denominator * 100 : 0,
      sharedMass: sharedMass,
      shared: shared
    };
  }

  function substitutionVerdict(score) {
    if (score >= 70) return 'strong aromatic substitute';
    if (score >= 35) return 'partial substitute that needs adjustment';
    return 'poor one-to-one substitute';
  }

  function pairingVerdict(score) {
    if (score >= 25) return 'measurable compound bridge';
    if (score >= 10) return 'light compound bridge';
    return 'contrast-led pairing';
  }

  function boundaryCheck(ids) {
    var notes = [];
    ids.forEach(function (id) {
      var item = INGREDIENTS[id];
      item.handling.forEach(function (note) {
        if (notes.indexOf(note) === -1) notes.push(note);
      });
    });
    return {
      status: notes.length ? 'caution' : 'scope-clear',
      notes: notes,
      text: (notes.length ? 'Boundary check: caution. ' : 'Boundary check: no curated handling flag. ') +
        (notes.length ? notes.join('; ') + '. ' : '') +
        'Aroma overlap is flavor evidence only; it does not assess allergens, dietary restrictions, or food safety. Verify ingredients and handling independently.'
    };
  }

  function compoundLine(item) {
    return item.name + ': ' + pct(item.base) + ' in orange zest, ' + pct(item.candidate) + ' in coriander seed';
  }

  function renderCompoundList(shared) {
    var list = document.getElementById('judge-compound-list');
    while (list.firstChild) list.removeChild(list.firstChild);
    shared.slice(0, 6).forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = compoundLine(item);
      list.appendChild(li);
    });
  }

  function runJudgeDemo() {
    var button = document.getElementById('judge-demo-run');
    var status = document.getElementById('judge-demo-status');
    if (!button || !status || button.disabled) return;
    button.disabled = true;
    status.textContent = 'Scoring the coriander seed crust, orange zest pairing, and lemon zest substitution.';
    try {
      var pair = overlapReport('orangeZest', 'corianderSeed');
      var substitute = overlapReport('orangeZest', 'lemonZest');
      var boundary = boundaryCheck(['corianderSeed', 'orangeZest', 'lemonZest']);
      var payload = {
        scenario: 'coriander-seed-crust-orange-zest-lemon-substitute-v1',
        pair: {
          base: pair.base,
          candidate: pair.candidate,
          overlapPct: Math.round(pair.score * 10) / 10,
          shared: pair.shared.map(function (item) { return [item.name, item.mass]; })
        },
        substitute: {
          base: substitute.base,
          candidate: substitute.candidate,
          overlapPct: Math.round(substitute.score * 10) / 10,
          shared: substitute.shared.map(function (item) { return [item.name, item.mass]; })
        },
        boundaryStatus: boundary.status
      };
      var digest = window.FlavorForge.sha256(JSON.stringify(payload));

      document.getElementById('judge-pair-score').textContent =
        pct(pair.score) + ' shared mass, ' + pairingVerdict(pair.score);
      document.getElementById('judge-sub-score').textContent =
        pct(substitute.score) + ' shared mass, ' + substitutionVerdict(substitute.score);
      renderCompoundList(pair.shared);
      document.getElementById('judge-verdict').textContent =
        'Verdict: coriander seed and orange zest share ' + pct(pair.score) +
        ' of the weighted aroma panel, led by limonene, linalool, myrcene, alpha-pinene, and decanal. Lemon zest covers ' +
        pct(substitute.score) + ' of orange zest, making it a ' + substitutionVerdict(substitute.score) + '.';
      document.getElementById('judge-boundary').textContent = boundary.text;
      document.getElementById('judge-digest').textContent = digest;
      document.getElementById('judge-demo-card').hidden = false;
      status.textContent = 'Demo proof complete. The overlap scores, shared compounds, boundary check, and digest all come from the same deterministic payload.';
      button.textContent = 'Run 30s Judge Demo Again';
    } catch (error) {
      status.textContent = 'The judge demo could not complete: ' + error.message;
    } finally {
      button.disabled = false;
    }
  }

  var runButton = document.getElementById('judge-demo-run');
  if (runButton) runButton.addEventListener('click', runJudgeDemo);
})();
