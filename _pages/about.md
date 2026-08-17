---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<span class="anchor" id="about-me"></span>

<div class="intro-block" markdown="1">

I am a Ph.D. student at Shanghai Jiao Tong University (SJTU), advised by [Prof. Dahua Lin](https://scholar.google.com/citations?user=GMzzRRUAAAAJ&hl=en). I conduct my research at Shanghai AI Laboratory, where I am jointly advised by [Yuhang Zang](https://yuhangzang.github.io/) and [Jiaqi Wang](https://myownskyw7.github.io/).

My current research focuses on **recursive self-improvement (RSI)**, **agent harness engineering**, and **agentic post-training**. I am interested in building agents that can continually improve through interaction, stronger training environments, and scalable feedback. I welcome discussions and collaborations in these areas.

</div>

<div class="research-topics" aria-label="Research interests">
  <span>Recursive Self-Improvement</span>
  <span>Agent Harness Engineering</span>
  <span>Agentic Post-Training</span>
  <span>Multimodal Agents</span>
</div>

# 📢 News

<div class="news-list">
  <div class="news-item"><time datetime="2026-05">2026.05</time><p><strong>SEAgent</strong> is accepted by ICML 2026.</p></div>
  <div class="news-item"><time datetime="2026-03-25">2026.03</time><p>We release <a href="https://github.com/InternLM/WildClawBench">WildClawBench</a>, a benchmark for real-world, long-horizon agent evaluation.</p></div>
  <div class="news-item"><time datetime="2026-03-15">2026.03</time><p>We release <a href="https://github.com/InternLM/Visual-ERM">Visual-ERM</a> and VisualCritic-RewardBench.</p></div>
  <div class="news-item"><time datetime="2026-02-21">2026.02</time><p><strong>ARM-Thinker</strong> is accepted by CVPR 2026.</p></div>
  <div class="news-item"><time datetime="2025-12-09">2025.12</time><p><strong>RAR</strong> is accepted by IEEE Transactions on Image Processing.</p></div>
  <div class="news-item"><time datetime="2025-09-26">2025.09</time><p>We release <a href="https://arxiv.org/abs/2509.22624">SPARK</a>, a policy and reward co-evolving framework.</p></div>
  <div class="news-item"><time datetime="2025-08-27">2025.08</time><p>We release <a href="https://arxiv.org/abs/2508.20096">CODA</a>, a dual-brain computer-use agent.</p></div>
  <details class="news-archive">
    <summary>Earlier news</summary>
    <div class="news-item"><time datetime="2025-06-26">2025.06</time><p><strong>Visual-RFT</strong> is accepted by ICCV 2025.</p></div>
    <div class="news-item"><time datetime="2025-05-14">2025.05</time><p><strong>InternLM-XComposer2.5-Reward</strong> is accepted by Findings of ACL 2025.</p></div>
    <div class="news-item"><time datetime="2025-01-23">2025.01</time><p><strong>MIA-DPO</strong> is accepted by ICLR 2025.</p></div>
    <div class="news-item"><time datetime="2024-09-28">2024.09</time><p><strong>MMDU</strong> and <strong>MMLongBench-Doc</strong> (Spotlight) are accepted by NeurIPS 2024.</p></div>
  </details>
</div>

# 🔬 Publications

<nav class="publication-nav" aria-label="Publication categories">
  <a href="#agents">Agents</a>
  <a href="#rl-reward-models">RL &amp; Reward Models</a>
  <a href="#other-publications">Other</a>
</nav>

<h2 id="agents">🤖 Agents</h2>

<div class="publication-list">
  <article class="publication-item">
    <div class="pub-year">2026</div>
    <div class="pub-content">
      <h3>WildClawBench: A Benchmark for Real-World, Long-Horizon Agent Evaluation <span class="pub-links pub-links--inline"><a href="https://arxiv.org/abs/2605.10912">Paper</a><a class="star-badge" href="https://github.com/InternLM/WildClawBench" aria-label="Open WildClawBench on GitHub"><img src="https://img.shields.io/github/stars/InternLM/WildClawBench?style=social&amp;logo=github&amp;label=Stars" alt="WildClawBench GitHub stars"></a></span></h3>
      <p class="pub-authors">Shuangrui Ding*, Xuanlang Dai*, Long Xing*, Shengyuan Ding, <strong>Ziyu Liu</strong>, Jingyi Yang, Penghui Yang, Zhixiong Zhang, Xilin Wei, Xinyu Fang, et al.</p>
      <p class="pub-summary">An in-the-wild benchmark for evaluating long-horizon agents in realistic OpenClaw environments.</p>
    </div>
  </article>

  <article class="publication-item">
    <div class="pub-year">ICML 2026</div>
    <div class="pub-content">
      <h3>SEAgent: Self-Evolving Computer Use Agent with Autonomous Learning from Experience <span class="pub-links pub-links--inline"><a href="https://arxiv.org/abs/2508.04700">Paper</a><a class="star-badge" href="https://github.com/SunzeY/SEAgent" aria-label="Open SEAgent on GitHub"><img src="https://img.shields.io/github/stars/SunzeY/SEAgent?style=social&amp;logo=github&amp;label=Stars" alt="SEAgent GitHub stars"></a></span></h3>
      <p class="pub-authors">Zeyi Sun, <strong>Ziyu Liu</strong>, Yuhang Zang, Yuhang Cao, Xiaoyi Dong, Tong Wu, Dahua Lin, Jiaqi Wang</p>
      <p class="pub-summary">A computer-use agent that autonomously learns novel software through curriculum generation, experience, and reinforcement learning.</p>
    </div>
  </article>

  <article class="publication-item">
    <div class="pub-year">2025</div>
    <div class="pub-content">
      <h3>CODA: Coordinating the Cerebrum and Cerebellum for a Dual-Brain Computer Use Agent with Decoupled Reinforcement Learning <span class="pub-links pub-links--inline"><a href="https://arxiv.org/abs/2508.20096">Paper</a><a class="star-badge" href="https://github.com/OpenIXCLab/CODA" aria-label="Open CODA on GitHub"><img src="https://img.shields.io/github/stars/OpenIXCLab/CODA?style=social&amp;logo=github&amp;label=Stars" alt="CODA GitHub stars"></a></span></h3>
      <p class="pub-authors">Zeyi Sun, Yuhang Cao, Jianze Liang, Qiushi Sun, <strong>Ziyu Liu</strong>, Zhixiong Zhang, Yuhang Zang, Xiaoyi Dong, Kai Chen, Dahua Lin, Jiaqi Wang</p>
      <p class="pub-summary">A trainable planner-executor framework for robust execution and generalization in scientific computing GUIs.</p>
    </div>
  </article>

  <article class="publication-item">
    <div class="pub-year">2025</div>
    <div class="pub-content">
      <h3>Visual-ARFT: Visual Agentic Reinforcement Fine-Tuning <span class="pub-role">First Author</span> <span class="pub-links pub-links--inline"><a href="https://arxiv.org/abs/2505.14246">Paper</a><a class="star-badge" href="https://github.com/Liuziyu77/Visual-RFT/tree/main/Visual-ARFT" aria-label="Open Visual-ARFT on GitHub"><img src="https://img.shields.io/github/stars/Liuziyu77/Visual-RFT?style=social&amp;logo=github&amp;label=Stars" alt="Visual-RFT GitHub stars"></a></span></h3>
      <p class="pub-authors"><strong>Ziyu Liu</strong>, Yuhang Zang, Yushan Zou, Zijian Liang, Xiaoyi Dong, Yuhang Cao, Haodong Duan, Dahua Lin, Jiaqi Wang</p>
      <p class="pub-summary">Reinforcement fine-tuning that equips open-source LVLMs with web search and visual coding capabilities.</p>
    </div>
  </article>
</div>

<h2 id="rl-reward-models">🎯 RL &amp; Reward Models</h2>

<div class="publication-list">
  <article class="publication-item publication-item--featured">
    <div class="pub-year">2026</div>
    <div class="pub-content">
      <h3>Visual-ERM: Reward Modeling for Visual Equivalence <span class="pub-role">First Author</span> <span class="pub-links pub-links--inline"><a href="https://arxiv.org/abs/2603.13224">Paper</a><a class="star-badge" href="https://github.com/InternLM/Visual-ERM" aria-label="Open Visual-ERM on GitHub"><img src="https://img.shields.io/github/stars/InternLM/Visual-ERM?style=social&amp;logo=github&amp;label=Stars" alt="Visual-ERM GitHub stars"></a></span></h3>
      <p class="pub-authors"><strong>Ziyu Liu</strong>, Shengyuan Ding, Xinyu Fang, Xuanlang Dai, Penghui Yang, Jianze Liang, Jiaqi Wang, Kai Chen, Dahua Lin, Yuhang Zang</p>
      <p class="pub-summary">A multimodal generative reward model that evaluates vision-to-code outputs in rendered visual space with fine-grained, interpretable feedback.</p>
    </div>
  </article>

  <article class="publication-item">
    <div class="pub-year">CVPR 2026</div>
    <div class="pub-content">
      <h3>ARM-Thinker: Reinforcing Multimodal Generative Reward Models with Agentic Tool Use and Visual Reasoning <span class="pub-links pub-links--inline"><a href="https://arxiv.org/abs/2512.05111">Paper</a><a class="star-badge" href="https://github.com/InternLM/ARM-Thinker" aria-label="Open ARM-Thinker on GitHub"><img src="https://img.shields.io/github/stars/InternLM/ARM-Thinker?style=social&amp;logo=github&amp;label=Stars" alt="ARM-Thinker GitHub stars"></a></span></h3>
      <p class="pub-authors">Shengyuan Ding, Xinyu Fang, <strong>Ziyu Liu</strong>, Yuhang Zang, Yuhang Cao, Xiangyu Zhao, Haodong Duan, Xiaoyi Dong, Jianze Liang, Bin Wang, Conghui He, Dahua Lin, Jiaqi Wang</p>
      <p class="pub-summary">A multimodal reward model that reasons over visual inputs and actively uses tools to provide stronger feedback.</p>
    </div>
  </article>

  <article class="publication-item">
    <div class="pub-year">2025</div>
    <div class="pub-content">
      <h3>SPARK: Synergistic Policy And Reward Co-Evolving Framework <span class="pub-role">First Author</span> <span class="pub-links pub-links--inline"><a href="https://arxiv.org/abs/2509.22624">Paper</a><a class="star-badge" href="https://github.com/InternLM/Spark" aria-label="Open SPARK on GitHub"><img src="https://img.shields.io/github/stars/InternLM/Spark?style=social&amp;logo=github&amp;label=Stars" alt="SPARK GitHub stars"></a></span></h3>
      <p class="pub-authors"><strong>Ziyu Liu</strong>, Yuhang Zang, Shengyuan Ding, Yuhang Cao, Xiaoyi Dong, Haodong Duan, Dahua Lin, Jiaqi Wang</p>
      <p class="pub-summary">An on-policy framework in which policy and generative reward modeling improve together using recycled rollout supervision.</p>
    </div>
  </article>

  <article class="publication-item">
    <div class="pub-year">ICCV 2025</div>
    <div class="pub-content">
      <h3>Visual-RFT: Visual Reinforcement Fine-Tuning <span class="pub-role">First Author</span> <span class="pub-links pub-links--inline"><a href="https://arxiv.org/abs/2503.01785">Paper</a><a class="star-badge" href="https://github.com/Liuziyu77/Visual-RFT" aria-label="Open Visual-RFT on GitHub"><img src="https://img.shields.io/github/stars/Liuziyu77/Visual-RFT?style=social&amp;logo=github&amp;label=Stars" alt="Visual-RFT GitHub stars"></a></span></h3>
      <p class="pub-authors"><strong>Ziyu Liu</strong>, Zeyi Sun, Yuhang Zang, Xiaoyi Dong, Yuhang Cao, Haodong Duan, Dahua Lin, Jiaqi Wang</p>
      <p class="pub-summary">The first comprehensive adaptation of R1-style reinforcement fine-tuning to multimodal perception tasks with verifiable rewards.</p>
    </div>
  </article>

  <article class="publication-item">
    <div class="pub-year">ACL 2025</div>
    <div class="pub-content">
      <h3>InternLM-XComposer2.5-Reward: A Simple Yet Effective Multi-Modal Reward Model <span class="pub-links pub-links--inline"><a href="https://aclanthology.org/2025.findings-acl.340/">Paper</a><a class="star-badge" href="https://github.com/InternLM/InternLM-XComposer" aria-label="Open InternLM-XComposer on GitHub"><img src="https://img.shields.io/github/stars/InternLM/InternLM-XComposer?style=social&amp;logo=github&amp;label=Stars" alt="InternLM-XComposer GitHub stars"></a></span></h3>
      <p class="pub-authors">Yuhang Zang, Xiaoyi Dong, Pan Zhang, Yuhang Cao, <strong>Ziyu Liu</strong>, Shengyuan Ding, Shenxi Wu, Yubo Ma, Haodong Duan, Wenwei Zhang, Kai Chen, Dahua Lin, Jiaqi Wang</p>
      <p class="pub-summary">A general multimodal reward model for RL supervision, test-time response selection, and training-data filtering.</p>
    </div>
  </article>

  <article class="publication-item">
    <div class="pub-year">ICLR 2025</div>
    <div class="pub-content">
      <h3>MIA-DPO: Multi-Image Augmented Direct Preference Optimization for Large Vision-Language Models <span class="pub-role">First Author</span> <span class="pub-links pub-links--inline"><a href="https://arxiv.org/abs/2410.17637">Paper</a><a class="star-badge" href="https://github.com/Liuziyu77/MIA-DPO" aria-label="Open MIA-DPO on GitHub"><img src="https://img.shields.io/github/stars/Liuziyu77/MIA-DPO?style=social&amp;logo=github&amp;label=Stars" alt="MIA-DPO GitHub stars"></a><a href="/MIA-DPO/">Project</a></span></h3>
      <p class="pub-authors"><strong>Ziyu Liu</strong>, Yuhang Zang, Xiaoyi Dong, Pan Zhang, Yuhang Cao, Haodong Duan, Conghui He, Yuanjun Xiong, Dahua Lin, Jiaqi Wang</p>
      <p class="pub-summary">A visual preference alignment method that extends DPO to diverse multi-image inputs without costly new annotations.</p>
    </div>
  </article>
</div>

<h2 id="other-publications">📚 Other Publications</h2>

<div class="publication-list">
  <article class="publication-item">
    <div class="pub-year">TIP 2025</div>
    <div class="pub-content">
      <h3>RAR: Retrieving And Ranking Augmented MLLMs for Visual Recognition <span class="pub-role">First Author</span> <span class="pub-links pub-links--inline"><a href="https://arxiv.org/abs/2403.13805">Paper</a><a class="star-badge" href="https://github.com/Liuziyu77/RAR" aria-label="Open RAR on GitHub"><img src="https://img.shields.io/github/stars/Liuziyu77/RAR?style=social&amp;logo=github&amp;label=Stars" alt="RAR GitHub stars"></a><a href="/RAR/">Project</a></span></h3>
      <p class="pub-authors"><strong>Ziyu Liu</strong>, Zeyi Sun, Yuhang Zang, Wei Li, Pan Zhang, Xiaoyi Dong, Yuanjun Xiong, Dahua Lin, Jiaqi Wang</p>
      <p class="pub-summary">Retrieval and ranking augment multimodal language models for fine-grained, few-shot, and zero-shot visual recognition.</p>
    </div>
  </article>

  <article class="publication-item">
    <div class="pub-year">NeurIPS 2024</div>
    <div class="pub-content">
      <h3>MMDU: A Multi-Turn Multi-Image Dialog Understanding Benchmark and Instruction-Tuning Dataset for LVLMs <span class="pub-role">First Author</span> <span class="pub-links pub-links--inline"><a href="https://arxiv.org/abs/2406.11833">Paper</a><a class="star-badge" href="https://github.com/Liuziyu77/MMDU" aria-label="Open MMDU on GitHub"><img src="https://img.shields.io/github/stars/Liuziyu77/MMDU?style=social&amp;logo=github&amp;label=Stars" alt="MMDU GitHub stars"></a><a href="/MMDU/">Project</a></span></h3>
      <p class="pub-authors"><strong>Ziyu Liu</strong>, Tao Chu, Yuhang Zang, Xilin Wei, Xiaoyi Dong, Pan Zhang, Zijian Liang, Yuanjun Xiong, Yu Qiao, Dahua Lin, Jiaqi Wang</p>
      <p class="pub-summary">A benchmark and 45K instruction-tuning dataset for long-context, multi-turn, multi-image conversations.</p>
    </div>
  </article>

  <article class="publication-item">
    <div class="pub-year">NeurIPS 2024 Spotlight</div>
    <div class="pub-content">
      <h3>MMLongBench-Doc: Benchmarking Long-Context Document Understanding with Visualizations <span class="pub-links pub-links--inline"><a href="https://arxiv.org/abs/2407.01523">Paper</a><a class="star-badge" href="https://github.com/mayubo2333/MMLongBench-Doc" aria-label="Open MMLongBench-Doc on GitHub"><img src="https://img.shields.io/github/stars/mayubo2333/MMLongBench-Doc?style=social&amp;logo=github&amp;label=Stars" alt="MMLongBench-Doc GitHub stars"></a></span></h3>
      <p class="pub-authors">Yubo Ma, Yuhang Zang, Liangyu Chen, Meiqi Chen, Yizhu Jiao, Xinze Li, Xinyuan Lu, <strong>Ziyu Liu</strong>, Yan Ma, Xiaoyi Dong, Pan Zhang, Liangming Pan, Yu-Gang Jiang, Jiaqi Wang, Yixin Cao, Aixin Sun</p>
      <p class="pub-summary">A benchmark for understanding long documents containing text, tables, charts, images, and page layouts.</p>
    </div>
  </article>
</div>

# 📝 Technical Reports

<div class="publication-list technical-report-list">
  <article class="publication-item">
    <div class="pub-year">2024-2026</div>
    <div class="pub-content">
      <h3>VLMEvalKit: An Open-Source Toolkit for Evaluating Large Multi-Modality Models <span class="pub-links pub-links--inline"><a href="https://arxiv.org/abs/2407.11691">Report</a><a class="star-badge" href="https://github.com/open-compass/VLMEvalKit" aria-label="Open VLMEvalKit on GitHub"><img src="https://img.shields.io/github/stars/open-compass/VLMEvalKit?style=social&amp;logo=github&amp;label=Stars" alt="VLMEvalKit GitHub stars"></a></span></h3>
      <p class="pub-summary">An open-source toolkit for reproducible evaluation of large multimodality models.</p>
    </div>
  </article>

  <article class="publication-item">
    <div class="pub-year">2026</div>
    <div class="pub-content">
      <h3>Intern-S1-Pro: A Trillion-Scale Multimodal Foundation Model for Scientific Reasoning <span class="pub-links pub-links--inline"><a href="https://arxiv.org/abs/2603.25040">Report</a><a href="https://huggingface.co/internlm/Intern-S1-Pro">Model</a><a class="star-badge" href="https://github.com/InternLM/Intern-S1" aria-label="Open Intern-S on GitHub"><img src="https://img.shields.io/github/stars/InternLM/Intern-S1?style=social&amp;logo=github&amp;label=Stars" alt="Intern-S GitHub stars"></a></span></h3>
      <p class="pub-summary">A trillion-scale multimodal foundation model for scientific reasoning.</p>
    </div>
  </article>

  <article class="publication-item">
    <div class="pub-year">2026</div>
    <div class="pub-content">
      <h3>Intern-S2-Preview <span class="pub-links pub-links--inline"><a href="https://huggingface.co/internlm/Intern-S2-Preview">Model</a><a class="star-badge" href="https://github.com/InternLM/Intern-S1" aria-label="Open Intern-S on GitHub"><img src="https://img.shields.io/github/stars/InternLM/Intern-S1?style=social&amp;logo=github&amp;label=Stars" alt="Intern-S GitHub stars"></a></span></h3>
      <p class="pub-summary">A scientific multimodal foundation model with stronger reasoning and long-horizon agent capabilities.</p>
    </div>
  </article>
</div>

# 🛠️ Open Source

<p class="section-intro">Independent developer tools and Agent Skills. Publication code remains organized with the corresponding papers above.</p>

<div class="project-grid">
  <article class="project-card">
    <a class="project-card__image" href="/ClaudeScope/"><img src="/images/claudescope_assets/img1.jpg" alt="ClaudeScope session timeline and analytics dashboard"></a>
    <div class="project-card__body">
      <p class="project-card__meta">Developer Tool · 2026 <span class="project-role">Project Lead</span></p>
      <h3><a href="/ClaudeScope/">ClaudeScope</a></h3>
      <p>Parse and visualize Claude Code session trajectories, token usage, tool calls, timing, and failures.</p>
      <p class="project-card__links"><a href="/ClaudeScope/">Project page</a><a class="star-badge" href="https://github.com/Liuziyu77/ClaudeScope" aria-label="Open ClaudeScope on GitHub"><img src="https://img.shields.io/github/stars/Liuziyu77/ClaudeScope?style=social&amp;logo=github&amp;label=Stars" alt="ClaudeScope GitHub stars"></a></p>
    </div>
  </article>

  <article class="project-card">
    <a class="project-card__image" href="/gene-skill/"><img src="/images/gene_skill_logo_v3.svg" alt="gene.skill genetic recombination framework"></a>
    <div class="project-card__body">
      <p class="project-card__meta">Agent Skill · 2026 <span class="project-role">Project Lead</span></p>
      <h3><a href="/gene-skill/">gene.skill</a></h3>
      <p>Extract, recombine, and mutate capability genes from existing Agent Skills to create new composite skills.</p>
      <p class="project-card__links"><a href="/gene-skill/">Project page</a><a class="star-badge" href="https://github.com/Liuziyu77/gene-skill" aria-label="Open gene.skill on GitHub"><img src="https://img.shields.io/github/stars/Liuziyu77/gene-skill?style=social&amp;logo=github&amp;label=Stars" alt="gene.skill GitHub stars"></a></p>
    </div>
  </article>

  <article class="project-card">
    <a class="project-card__image" href="https://github.com/Liuziyu77/AnythingAtlas"><img src="https://opengraph.githubassets.com/1/Liuziyu77/AnythingAtlas" alt="AnythingAtlas GitHub repository preview"></a>
    <div class="project-card__body">
      <p class="project-card__meta">Agent Skill · 2026 <span class="project-role">Project Lead</span></p>
      <h3><a href="https://github.com/Liuziyu77/AnythingAtlas">AnythingAtlas</a></h3>
      <p>Turn scattered resources into a curated map and personalized learning path for any unfamiliar topic.</p>
      <p class="project-card__links"><a class="star-badge" href="https://github.com/Liuziyu77/AnythingAtlas" aria-label="Open AnythingAtlas on GitHub"><img src="https://img.shields.io/github/stars/Liuziyu77/AnythingAtlas?style=social&amp;logo=github&amp;label=Stars" alt="AnythingAtlas GitHub stars"></a></p>
    </div>
  </article>

  <article class="project-card">
    <a class="project-card__image" href="https://github.com/Liuziyu77/Soda"><img src="https://opengraph.githubassets.com/1/Liuziyu77/Soda" alt="SODA GitHub repository preview"></a>
    <div class="project-card__body">
      <p class="project-card__meta">RAG System · 2024 <span class="project-role">Project Lead</span></p>
      <h3><a href="https://github.com/Liuziyu77/Soda">SODA</a></h3>
      <p>Search, organize, and discover information across the web and private local knowledge bases.</p>
      <p class="project-card__links"><a class="star-badge" href="https://github.com/Liuziyu77/Soda" aria-label="Open SODA on GitHub"><img src="https://img.shields.io/github/stars/Liuziyu77/Soda?style=social&amp;logo=github&amp;label=Stars" alt="SODA GitHub stars"></a></p>
    </div>
  </article>
</div>

# 🏆 Honors and Awards

- *2025*, Zhang Liangqi Scholarship, Shanghai Jiao Tong University.
- *2024.06*, Excellent Bachelor's Thesis and Outstanding Undergraduate Graduate.
- *2023.07*, Meritorious Award, Mathematical Contest in Modeling and Interdisciplinary Contest in Modeling (MCM/ICM), COMAP. [View certificate (PDF)](/images/美赛M奖.pdf)
- *2022.05*, National Second Prize, China Undergraduate Mathematical Contest in Modeling (CUMCM), CSIAM. [View certificate (PDF)](/images/数模国赛.pdf)
- *2022.05*, Finalist Award, Mathematical Contest in Modeling and Interdisciplinary Contest in Modeling (MCM/ICM), COMAP. [View certificate (PDF)](/images/美赛F.pdf)

# 💼 Research Experience

- *2023.09 &ndash; present*, Research Intern, Shanghai AI Laboratory.

# 🎓 Education

- *2024.09 &ndash; present*, Ph.D. student, Shanghai Jiao Tong University.

# 🤝 Academic Service

- Reviewer for ICLR, NeurIPS (2025 Top Reviewer), CVPR, ICML, ECCV, and IEEE TMM.
- Organizing committee member of [VPLOW@CVPR 2024](https://vplow.github.io/vplow_4th.html).
