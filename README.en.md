# Hi 👋, I'm Daichi Toyooka

English | [日本語](README.md) | [简体中文](README.zh-CN.md)

Full-stack engineer (Java / Go / TypeScript)

> Open to freelance and full-time opportunities. I work across design, implementation, and testing, primarily in Java, Go, and TypeScript.
>
> [Email](mailto:teni213638395636@gmail.com) · [LinkedIn](https://www.linkedin.com/in/tonbiattack/) · [Portfolio](https://tonbiattack.github.io/en/)

## About

I build and test products end to end, from the frontend through the backend, databases, and caching layers.

With Java, Go, and TypeScript as my core stack, I have experience developing web applications with Nuxt 3 and NestJS, and implementing data layers with PostgreSQL and Redis. I care about maintainable implementations that connect API design, state management, data access, and domain logic.

I especially enjoy reproducible bug fixes and debugging — observing failures, isolating root causes, applying minimal fixes, and adding regression tests.

These days I'm hooked on vibe coding: designing, implementing, and testing in conversation with AI agents. I contribute bug fixes and Japanese UI improvements to other people's OSS, mainly DeepSeek Harness plugins.

## Published Services & Apps

- [AI Plan Radar](https://tonbiattack.github.io/ai-plan-radar/) — Compare pricing, supported models, and usage limits across AI coding services
- [Free Model Radar](https://tonbiattack.github.io/free-model-radar/) — Compare free-tier terms and supported features of LLM APIs
- [Type Rush](https://tonbiattack.github.io/type-rush/) — A typing game: type five short hiragana sentences and measure your time to clear
- [UI Rush](https://tonbiattack.github.io/ui-rush/) — A quiz that shows an interactive component demo and asks you to pick its name from four choices
- [Local Memo Diff](https://tonbiattack.github.io/local-memo-diff/) — A memo and diff workspace that runs entirely on localStorage
- [SQL Detective: Blind Spots in the Logs](https://tonbiattack.github.io/sql-detective/) — A mystery game where you follow evidence through a randomly generated log database and accuse one culprit (browser and SQL CLI editions)
- [Brutal Filter](https://tonbiattack.github.io/brutal-filter/) — Estimates how many people in Japan match your desired criteria from official statistics
- [応用アルゴリズム図鑑 (Algo Atlas)](https://tonbiattack.github.io/algo-patterns/) — An algorithm learning site where solution patterns are traced step by step in animated figures, synchronized with a live execution trace
- [Security Visualizer](https://tonbiattack.github.io/security-visualizer/) — Illustrated Web security lessons (21 topics) lets you toggle between vulnerable and mitigated states
- [Pace Vision](https://tonbiattack.github.io/pace-vision/) — A running simulator that follows a target pace in first person and compares your run against a GPX file
- [Instant Mic](https://github.com/tonbiattack/instant-mic/releases) — Turns an Android phone into a voice-input keyboard for a Windows PC on the same LAN
- [Pictobi](https://github.com/tonbiattack/fastest-picture-viewer/releases) — An Android image viewer for browsing images folder by folder
- [Muse Auto Approve for Android](https://github.com/tonbiattack/muse-auto-approve-android/releases) — An unofficial Android client for Muse (muse.ai) that auto-approves only the low-risk actions you allow (signed APK)
- [Device Warden](https://apps.microsoft.com/detail/9P1HSTHZX5KH) — A lease manager that keeps humans and AI agents from competing for the same Android device (Microsoft Store)
- [ZipSweep](https://apps.microsoft.com/detail/9P1CF06QFZG6) — A Windows app that tidies up extracted folders after verifying their contents by SHA-256 (Microsoft Store)
- [ZipScope](https://apps.microsoft.com/detail/9PKL9QQXB65R) — A Windows app for browsing ZIP and CBZ archives without extracting them (Microsoft Store)
- [Arrow Button Mapper](https://chromewebstore.google.com/detail/ejnlggdofblmjagoeijifpjggmgjcibj) — A Chrome extension that lets you operate registered links and buttons with the left and right arrow keys
- [GitHub Repo Sorter](https://chromewebstore.google.com/detail/kdfckoloaojcpjpabbcjlbiekiafdmom) — A Chrome extension that sorts GitHub repository lists by recent activity

**[See all published work](https://tonbiattack.github.io/en/)** — screenshots, APK downloads, and the rest of the extensions are listed there.

## OSS

- [dsh-whisper-voice](https://github.com/tonbiattack/dsh-whisper-voice) — A DeepSeek Harness plugin that keeps the standard voice-input UI while providing local speech recognition with Whisper large-v3-turbo, with a prompt tuned for Japanese and English technical terms (MIT / no API key required)
- [dsh-workspace-project-labels](https://github.com/tonbiattack/dsh-workspace-project-labels) — A DeepSeek Harness plugin that shows a colored chip with each session's project name in the Web GUI (MIT)
- [github-fork-autopilot](https://github.com/tonbiattack/github-fork-autopilot) — A daemon tool that detects forks, analyzes the repository read-only, and files Japanese issues (Go / MIT)
- [Balatro AI](https://github.com/tonbiattack/balatro-ai) — A bot that cleared Balatro's Black Deck / Gold Stake using only an LLM and numeric tools, with its full decision trace published
- [link-watcher](https://github.com/tonbiattack/link-watcher) — A Python tool that notifies you by LINE only when a watched page gets new links (GitHub Actions ready)
- [Web State Inspector](https://github.com/tonbiattack/web-state-inspector) — A Chrome DevTools extension that collects operations, network traffic, and exceptions into a timeline you can hand to an AI
- [multi-drive-copy](https://github.com/tonbiattack/multi-drive-copy) — A Windows tool that copies to multiple drives with SHA-256 verification (PowerShell / WinForms)
- [recursive-unzip](https://github.com/tonbiattack/recursive-unzip) — A Go CLI that recursively extracts nested ZIP archives
- [site-scout](https://github.com/tonbiattack/site-scout) — A local tool that collects candidate websites from regions, industries, and keywords, diagnoses them, and lists improvement opportunities (Go / no API key / MIT)
- [github-fork-issue](https://github.com/tonbiattack/github-fork-issue) — A Chrome extension that forks a GitHub repository with all its branches, enables Issues, and lets you clone it to a destination in one click (MIT / Chrome Web Store release pending)

## OSS Contributions

Changes merged into other people's repositories, including bug investigations reported in issues and confirmed by maintainers. Recently the focus has been DeepSeek Harness plugins.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/tonbiattack/tonbiattack/main/assets/oss-contributions-en-dark.svg">
  <img alt="OSS contributions (lines in merged pull requests)" src="https://raw.githubusercontent.com/tonbiattack/tonbiattack/main/assets/oss-contributions-en-light.svg">
</picture>

- [dsh-mobile #535 (issue investigation)](https://github.com/saya-ch/dsh-mobile/issues/535) — Compared three views to investigate why ACP sessions were not shown on mobile, identifying the cause as DSH workspace grouping/collapse and ACP sessions not being attached to a workspace, not a dsh-mobile sync bug. The maintainer independently confirmed the findings and credited the report
- [TokenTracker #1307](https://github.com/xiufengsun/TokenTracker/pull/1307) — Added 5-hour, 7-day, and monthly credit limits for OpenKodo to the Limits screen, including API-key resolution order, dollar-denominated display, and the macOS app display (31 files, +1,444/−38)
- [TokenTracker #1308](https://github.com/xiufengsun/TokenTracker/pull/1308) — Added monthly credit limits for Command Code to the Limits screen (8 files, +231/−13)
- [dsh-auto-continue #98](https://github.com/HsiangNianian/dsh-auto-continue/pull/98) — Fixed an issue where the auto-continue loop ignored the model's completion report and kept running (20 files, +468/−16)
- [dsh-mobile #477](https://github.com/saya-ch/dsh-mobile/pull/477) — Cleaned up Japanese UI text across the plugin, Android app, and Windows client (+30/−30)
- [muse-auto-approve #7](https://github.com/homieyangg/muse-auto-approve/pull/7) — Added Japanese UI and approval-card support to the approval-card auto-approve extension (19 files, +950/−31)

Open for review: [dsh-office-plugin #3](https://github.com/geguanming/dsh-office-plugin/pull/3) · [garmin-mcp](https://github.com/barcia/garmin-mcp/pulls?q=is%3Apr+author%3Atonbiattack) · [dsh-model-palette #14](https://github.com/Jensen-Yao/dsh-model-palette/pull/14) · [shellgei160 #82](https://github.com/shellgei/shellgei160/pull/82)

The graph is generated daily from the GitHub API by GitHub Actions ([script](scripts/oss-contributions.mjs)).

## by Tests Series

Executable documentation that lets you run tests while checking language specs and standard-library pitfalls.

- [Go by Tests](https://tonbiattack.github.io/go-by-tests/) — 34 topics on Go 1.22 and the standard testing package
- [Python by Tests](https://tonbiattack.github.io/python-by-tests/) — Python 3.13 and pytest
- [Java by Tests](https://tonbiattack.github.io/java-by-tests/) — Java 21 and 41 JUnit 5 tests
- [TypeScript by Tests](https://tonbiattack.github.io/typescript-by-tests/) — TypeScript 5 and 41 tests on Node.js 22

## Tech Stack

Main
- Java / Go / TypeScript

Frontend
- Vue 3 / Nuxt 3 / TanStack Query
- React / Angular / JavaScript / jQuery

Backend
- Go / GORM / Cobra
- NestJS
- Java / Spring / Java EE
- Python / FastAPI
- VB.NET

Database & Infrastructure
- PostgreSQL / MySQL
- Redis
- Docker / WSL2

AWS Certifications

[![AWS Developer Associate](https://images.credly.com/size/110x110/images/b9feab85-1a43-4f6c-99a5-631b88d5461b/image.png)](https://www.credly.com/badges/9623ad17-4149-40a1-9d16-f11a3ef33f13/public_url)
[![AWS Solutions Architect Associate](https://images.credly.com/size/110x110/images/0e284c3f-5164-4b21-8660-0d84737941bc/image.png)](https://www.credly.com/badges/59c2d9ed-01d7-4db6-9c9a-34b335bdd725/public_url)
[![AWS Cloud Practitioner](https://images.credly.com/size/110x110/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png)](https://www.credly.com/badges/6bf9a0b0-500d-4ee7-9589-a5bba02494bf/public_url)

## Writing

I write mostly about design, architecture, SQL, and other topics that are useful in practice.

### ⭐ Recommended

- [UPDATE設計を破綻させないDB状態遷移図の作り方](https://zenn.dev/tonbi_attack/articles/829699365823c2) — Building database state-transition diagrams that keep UPDATE design sound
- [なぜ現場ではCTEで書かれたクエリが少ないのか](https://zenn.dev/tonbi_attack/articles/560b025a188620) — Why CTE queries are rare in practice
- [なぜ壊れた権限設計が生まれるのか（RBAC設計の実務）](https://zenn.dev/tonbi_attack/articles/bfbaebb736c654) — Why broken permission designs happen (RBAC in practice)
- [クリーンアーキテクチャでモックはどこまで書くべきか](https://zenn.dev/tonbi_attack/articles/daacd9de619954) — How far should you go with mocks in Clean Architecture?
- [プログラミング言語よりも先にデバッガーの使い方を覚えよう](https://qiita.com/tonbi_attack/items/4452ded1e7be65806833) — Learn to use a debugger before a programming language

### 🕐 Latest posts (Zenn)

[![Zenn Likes](https://badgen.org/img/zenn/tonbi_attack/likes?style=plastic)](https://zenn.dev/tonbi_attack)
[![Zenn Followers](https://badgen.org/img/zenn/tonbi_attack/followers?style=plastic)](https://zenn.dev/tonbi_attack)
[![Zenn Articles](https://badgen.org/img/zenn/tonbi_attack/articles?style=plastic)](https://zenn.dev/tonbi_attack)

<!-- ZENN-POST-LIST:START -->
- [AI貧民のAIコーディング：10ドル台のサブスクを回して日数を稼ぐ](https://zenn.dev/tonbi_attack/articles/ai-budget-coding)
- [DSHのサブエージェントで外部モデルを使う：Logfareを例にした設定と注意点](https://zenn.dev/tonbi_attack/articles/dsh-subagent-external-model-logfare)
- [Tailscale の FunnelOnly で外からは繋がるのに内からは繋がらない問題を調査した](https://zenn.dev/tonbi_attack/articles/tailscale-funnel-magicdns)
- [DSHで実際に使っているプラグイン10個を用途ごとに整理する](https://zenn.dev/tonbi_attack/articles/dsh-recommended-plugins)
- [DSHのセッション一覧にプロジェクト名と色を取り戻すプラグインを作った](https://zenn.dev/tonbi_attack/articles/dsh-session-list-project-labels)
<!-- ZENN-POST-LIST:END -->

### 🕐 Latest posts (Qiita)

[![Qiita Contributions](https://badgen.org/img/qiita/tonbi_attack/contributions?style=plastic)](https://qiita.com/tonbi_attack)
[![Qiita Followers](https://badgen.org/img/qiita/tonbi_attack/followers?style=plastic)](https://qiita.com/tonbi_attack)
[![Qiita Articles](https://badgen.org/img/qiita/tonbi_attack/articles?style=plastic)](https://qiita.com/tonbi_attack)

<!-- QIITA-POST-LIST:START -->
- [AI貧民のAIコーディング：10ドル台のサブスクを回して日数を稼ぐ](https://qiita.com/tonbi_attack/items/12e8f9e4de79a19d0d5e)
- [DSHのサブエージェントで外部モデルを使う：Logfareを例にした設定と注意点](https://qiita.com/tonbi_attack/items/3526f58cbaed438160fd)
- [Tailscale の FunnelOnly で外からは繋がるのに内からは繋がらない問題を調査した](https://qiita.com/tonbi_attack/items/a6b9a530af884601f7d9)
- [DSHで実際に使っているプラグイン10個を用途ごとに整理する](https://qiita.com/tonbi_attack/items/a74441fd01ded0246679)
<!-- QIITA-POST-LIST:END -->
