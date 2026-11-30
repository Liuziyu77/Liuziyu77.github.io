/* Shared behaviour for the four pages. */
(function () {
  var root = document.documentElement;

  /* ---- theme ---- */
  var toggle = document.querySelector('.theme-toggle');
  try {
    var saved = localStorage.getItem('theme');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) {}
  if (toggle) {
    toggle.addEventListener('click', function () {
      var cur = root.getAttribute('data-theme');
      if (!cur) cur = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      var next = cur === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ---- publications: scope (selected / first / full) + sort ---- */
  var cards = [].slice.call(document.querySelectorAll('.paper-card[data-year]'));
  var box = document.getElementById('papers');
  var scope = 'selected';

  function sortNum(v, d) { var n = parseInt(v, 10); return isNaN(n) ? d : n; }

  function render() {
    var act = document.querySelector('.sort-btn.active');
    var key = act ? act.dataset.sort : 'date';
    var list = cards.slice();

    if (key === 'cite') {
      list.sort(function (a, c) { return sortNum(c.dataset.cite, 0) - sortNum(a.dataset.cite, 0); });
    } else if (key === 'venue') {
      list.sort(function (a, c) { return (a.dataset.venue || '').localeCompare(c.dataset.venue || ''); });
    } else if (scope === 'selected') {
      // the curated list keeps the order it was written in
      list.sort(function (a, c) { return sortNum(a.dataset.sorder, 99) - sortNum(c.dataset.sorder, 99); });
    } else {
      list.sort(function (a, c) { return (c.dataset.year || '').localeCompare(a.dataset.year || ''); });
    }

    list.forEach(function (c) {
      var show = scope === 'full'
        || (scope === 'first' && c.dataset.first === 'true')
        || (scope === 'selected' && c.dataset.selected === 'true');
      c.style.display = show ? '' : 'none';
      box.appendChild(c);
    });
  }

  document.querySelectorAll('.scope-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.scope-btn').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      scope = b.dataset.scope;
      render();
    });
  });

  document.querySelectorAll('.sort-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.sort-btn').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      render();
    });
  });

  if (cards.length) render();

  /* ---- BibTeX copy ---- */
  var bibs = {
    'visual-erm': '@article{liu2026visualerm,\n  title={Visual-ERM: Reward Modeling for Visual Equivalence},\n  author={Liu, Ziyu and Ding, Shengyuan and Fang, Xinyu and others},\n  journal={arXiv preprint arXiv:2603.13224},\n  year={2026}\n}',
    'seagent': '@inproceedings{sun2026seagent,\n  title={SEAgent: Self-Evolving Computer Use Agent},\n  author={Sun, Zeyi and Liu, Ziyu and Zang, Yuhang and others},\n  booktitle={ICML},\n  year={2026}\n}',
    'arm-thinker': '@inproceedings{ding2026armthinker,\n  title={ARM-Thinker: Reinforcing Multimodal Generative Reward Models},\n  author={Ding, Shengyuan and Fang, Xinyu and Liu, Ziyu and others},\n  booktitle={CVPR},\n  year={2026}\n}',
    'spark': '@article{liu2025spark,\n  title={SPARK: Synergistic Policy And Reward Co-Evolving Framework},\n  author={Liu, Ziyu and Zang, Yuhang and Ding, Shengyuan and others},\n  journal={arXiv preprint arXiv:2509.22624},\n  year={2025}\n}',
    'visual-rft': '@inproceedings{liu2025visualrft,\n  title={Visual-RFT: Visual Reinforcement Fine-Tuning},\n  author={Liu, Ziyu and Sun, Zeyi and Zang, Yuhang and others},\n  booktitle={ICCV},\n  year={2025}\n}',
    'visual-arft': '@article{liu2025visualarft,\n  title={Visual-ARFT: Visual Agentic Reinforcement Fine-Tuning},\n  author={Liu, Ziyu and Zang, Yuhang and Zou, Yushan and others},\n  journal={arXiv preprint arXiv:2505.14246},\n  year={2025}\n}',
    'mia-dpo': '@inproceedings{liu2025miadpo,\n  title={MIA-DPO: Multi-Image Augmented Direct Preference Optimization},\n  author={Liu, Ziyu and Zang, Yuhang and Dong, Xiaoyi and others},\n  booktitle={ICLR},\n  year={2025}\n}',
    'rar': '@article{liu2025rar,\n  title={RAR: Retrieving And Ranking Augmented MLLMs},\n  author={Liu, Ziyu and Sun, Zeyi and Zang, Yuhang and others},\n  journal={IEEE TIP},\n  year={2025}\n}',
    'mmdu': '@inproceedings{liu2024mmdu,\n  title={MMDU: A Multi-Turn Multi-Image Dialog Understanding Benchmark},\n  author={Liu, Ziyu and Chu, Tao and Zang, Yuhang and others},\n  booktitle={NeurIPS},\n  year={2024}\n}',
    'wildclaw': '@inproceedings{ding2026wildclawbench,\n  title={WildClawBench: A Benchmark for Real-World, Long-Horizon Agent Evaluation},\n  author={Ding, Shuangrui and Dai, Xuanlang and Xing, Long and others},\n  year={2026}\n}',
    'xcomposer': '@inproceedings{zang2025xcomposer,\n  title={InternLM-XComposer2.5-Reward: A Simple Yet Effective Multi-Modal Reward Model},\n  author={Zang, Yuhang and Dong, Xiaoyi and Zhang, Pan and others},\n  booktitle={Findings of ACL},\n  year={2025}\n}',
    'coda': '@article{sun2025coda,\n  title={CODA: Coordinating the Cerebrum and Cerebellum for a Dual-Brain Computer Use Agent},\n  author={Sun, Zeyi and Cao, Yuhang and Liang, Jianze and others},\n  journal={arXiv preprint arXiv:2508.20096},\n  year={2025}\n}',
    'visualrftpp': '@article{liu2026visualrftpp,\n  title={Visual-RFT++: Extending Visual Reinforcement Fine-Tuning to Multimodal Tasks},\n  author={Liu, Ziyu and others},\n  journal={IEEE TPAMI},\n  year={2026}\n}',
    'codesign': '@article{liu2026codesign,\n  title={Co-Design Bench: Multimodal Collaborative Coding Evaluation for Agentic Models},\n  author={Liu, Ziyu and others},\n  journal={arXiv preprint arXiv:2610.35138},\n  year={2026}\n}',
    'instantfusion': '@article{liu2026instantfusion,\n  title={InstantFusion: A Shared Latent Interface for Heterogeneous Image Generation},\n  author={Liu, Ziyu and others},\n  journal={arXiv preprint arXiv:2610.13944},\n  year={2026}\n}',
    'resopd': '@article{liu2026resopd,\n  title={ResOPD: Tail Residualization for Sparse On-Policy Distillation},\n  author={Liu, Ziyu and others},\n  journal={arXiv preprint arXiv:2610.04882},\n  year={2026}\n}',
    'mmlong': '@inproceedings{ma2024mmlongbench,\n  title={MMLongBench-Doc: Benchmarking Long-Context Document Understanding},\n  author={Ma, Yubo and Zang, Yuhang and Liu, Ziyu and others},\n  booktitle={NeurIPS},\n  year={2024}\n}'
  };

  function fallbackCopy(text, cb) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    cb();
  }

  document.querySelectorAll('.bib').forEach(function (b) {
    var label = b.textContent;
    b.addEventListener('click', function () {
      var text = bibs[b.dataset.bib] || '';
      var done = function () {
        b.textContent = 'Copied';
        b.classList.add('copied');
        setTimeout(function () {
          b.textContent = label;
          b.classList.remove('copied');
        }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  });
})();
