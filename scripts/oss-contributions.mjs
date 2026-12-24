#!/usr/bin/env node
// Generates assets/oss-contributions-{light,dark}.svg from the GitHub API.
// Runs in GitHub Actions (see .github/workflows/oss-contributions.yml) and locally:
//   $env:GITHUB_TOKEN = gh auth token; node scripts/oss-contributions.mjs
import { mkdir, writeFile } from "node:fs/promises";

const USER = "tonbiattack";
const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.error("GITHUB_TOKEN is required");
  process.exit(1);
}

const headers = {
  accept: "application/vnd.github+json",
  authorization: `Bearer ${token}`,
  "user-agent": `${USER}-oss-contributions`,
  "x-github-api-version": "2022-11-28",
};

async function api(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText} for ${path}`);
  }
  return res.json();
}

function searchQuery(q) {
  return `/search/issues?q=${encodeURIComponent(q)}&per_page=100`;
}

const mergedSearch = await api(
  searchQuery(`author:${USER} is:pr is:merged -user:${USER}`),
);
const openSearch = await api(
  searchQuery(`author:${USER} is:pr is:open -user:${USER}`),
);

const merged = [];
for (const item of mergedSearch.items) {
  const [, owner, repo] =
    item.repository_url.match(/repos\/([^/]+)\/([^/]+)$/) ?? [];
  if (!owner) continue;
  const pr = await api(`/repos/${owner}/${repo}/pulls/${item.number}`);
  merged.push({
    repo: `${owner}/${repo}`,
    name: repo,
    owner,
    number: item.number,
    url: item.html_url,
    additions: pr.additions,
    deletions: pr.deletions,
    mergedAt: pr.merged_at ?? item.closed_at ?? item.created_at,
  });
}

// Newest first, keep the chart readable as the list grows.
merged.sort((a, b) => new Date(b.mergedAt) - new Date(a.mergedAt));
const MAX_ROWS = 10;
const shown = merged.slice(0, MAX_ROWS);
const hidden = merged.length - shown.length;

const summary = {
  mergedCount: merged.length,
  repoCount: new Set(merged.map((m) => m.repo)).size,
  additions: merged.reduce((sum, m) => sum + m.additions, 0),
  deletions: merged.reduce((sum, m) => sum + m.deletions, 0),
  openCount: openSearch.total_count,
};

const themes = {
  light: {
    fg: "#1f2328",
    muted: "#59636e",
    grid: "#d1d9e0",
    axis: "#afb8c1",
    add: "#2da44e",
    del: "#cf222e",
    track: "#f6f8fa",
  },
  dark: {
    fg: "#e6edf3",
    muted: "#9198a1",
    grid: "#30363d",
    axis: "#484f58",
    add: "#3fb950",
    del: "#f85149",
    track: "#161b22",
  },
};

const W = 880;
const PAD = 28;
const ROW_H = 46;
const HEADER_H = 96;
const FOOTER_H = 30;
const LABEL_W = 210;
const VALUE_W = 118;
const H = HEADER_H + Math.max(shown.length, 1) * ROW_H + FOOTER_H;
const BAR_X = PAD + LABEL_W;
const BAR_W = W - PAD - VALUE_W - BAR_X;

const maxTotal = Math.max(...merged.map((m) => m.additions + m.deletions), 1);
const magnitude = 10 ** Math.floor(Math.log10(maxTotal));
const step = magnitude / 2;
const niceMax = Math.ceil(maxTotal / step) * step;

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function fmt(n) {
  return n.toLocaleString("en-US");
}

function formatDate(iso) {
  const d = new Date(iso);
  const pad = (v) => String(v).padStart(2, "0");
  return `${d.getUTCFullYear()}/${pad(d.getUTCMonth() + 1)}/${pad(d.getUTCDate())}`;
}

function truncate(s, len) {
  return s.length <= len ? s : `${s.slice(0, len - 1)}…`;
}

// Rough width so the right-aligned stat chips do not overlap.
function measure(s) {
  let w = 0;
  for (const ch of s) {
    if (/[\u3000-\u9fff\uff00-\uffef]/.test(ch)) w += 12;
    else if (/[A-Z0-9]/.test(ch)) w += 7.5;
    else w += 6.5;
  }
  return w;
}

const FONT = "Segoe UI, Helvetica, Arial, sans-serif";

const TEXT = {
  ja: {
    subtitle: "他者のリポジトリへマージされたプルリクエスト",
    added: "追加行",
    deleted: "削除行",
    merged: (n) => `マージ ${n}`,
    repos: (n) => `リポジトリ ${n}`,
    lines: (a, d) => `+${fmt(a)} / −${fmt(d)} 行`,
    open: (n) => `レビュー待ち ${n}`,
    dateCaption: "マージ日 / リポジトリ",
    diffCaption: "追加 / 削除",
    empty: "まだマージされたプルリクエストはありません",
    footer: (hidden) =>
      `${hidden > 0 ? `直近${MAX_ROWS}件を表示（ほか${hidden}件）· ` : ""}generated from GitHub API`,
  },
  en: {
    subtitle: "Pull requests merged into other people's repositories",
    added: "Lines added",
    deleted: "Lines deleted",
    merged: (n) => `Merged ${n}`,
    repos: (n) => `${n} repos`,
    lines: (a, d) => `+${fmt(a)} / −${fmt(d)} lines`,
    open: (n) => `Open for review ${n}`,
    dateCaption: "Merged date / Repository",
    diffCaption: "Added / Deleted",
    empty: "No merged pull requests yet",
    footer: (hidden) =>
      `${hidden > 0 ? `Showing latest ${MAX_ROWS} (${hidden} more) · ` : ""}generated from GitHub API`,
  },
  zh: {
    subtitle: "合并到他人仓库的 Pull Request",
    added: "新增行",
    deleted: "删除行",
    merged: (n) => `已合并 ${n}`,
    repos: (n) => `仓库 ${n}`,
    lines: (a, d) => `+${fmt(a)} / −${fmt(d)} 行`,
    open: (n) => `待审核 ${n}`,
    dateCaption: "合并日期 / 仓库",
    diffCaption: "新增 / 删除",
    empty: "还没有已合并的 Pull Request",
    footer: (hidden) =>
      `${hidden > 0 ? `显示最近 ${MAX_ROWS} 条（其余 ${hidden} 条）· ` : ""}generated from GitHub API`,
  },
};

function render(theme, lang) {
  const c = themes[theme];
  const t = TEXT[lang];
  const out = [];
  out.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="OSS contributions: ${summary.mergedCount} merged pull requests across ${summary.repoCount} repositories, +${summary.additions} -${summary.deletions} lines">`,
  );

  // Header
  out.push(
    `<text x="${PAD}" y="34" font-family="${FONT}" font-size="16" font-weight="600" fill="${c.fg}">OSS contributions</text>`,
  );
  out.push(
    `<text x="${PAD}" y="54" font-family="${FONT}" font-size="12" fill="${c.muted}">${esc(t.subtitle)}</text>`,
  );

  // Legend
  out.push(
    `<rect x="${PAD}" y="64" width="10" height="10" rx="2" fill="${c.add}"/>`,
  );
  out.push(
    `<text x="${PAD + 16}" y="73" font-family="${FONT}" font-size="11" fill="${c.muted}">${esc(t.added)}</text>`,
  );
  const delX = PAD + 16 + measure(t.added) + 18;
  out.push(
    `<rect x="${delX}" y="64" width="10" height="10" rx="2" fill="${c.del}"/>`,
  );
  out.push(
    `<text x="${delX + 16}" y="73" font-family="${FONT}" font-size="11" fill="${c.muted}">${esc(t.deleted)}</text>`,
  );

  // Stat chips, right aligned
  const stats = [
    t.merged(summary.mergedCount),
    t.repos(summary.repoCount),
    t.lines(summary.additions, summary.deletions),
    t.open(summary.openCount),
  ];
  let chipX = W - PAD;
  for (const label of stats.reverse()) {
    out.push(
      `<text x="${chipX}" y="52" text-anchor="end" font-family="${FONT}" font-size="12" fill="${c.muted}">${esc(label)}</text>`,
    );
    chipX -= measure(label) + 18;
  }

  // Column captions
  const captionY = HEADER_H - 12;
  out.push(
    `<text x="${PAD}" y="${captionY}" font-family="${FONT}" font-size="10" fill="${c.muted}">${esc(t.dateCaption)}</text>`,
  );
  out.push(
    `<text x="${W - PAD}" y="${captionY}" text-anchor="end" font-family="${FONT}" font-size="10" fill="${c.muted}">${esc(t.diffCaption)}</text>`,
  );

  if (shown.length === 0) {
    out.push(
      `<text x="${W / 2}" y="${HEADER_H + ROW_H}" text-anchor="middle" font-family="${FONT}" font-size="13" fill="${c.muted}">${esc(t.empty)}</text>`,
    );
  }

  shown.forEach((pr, i) => {
    const rowY = HEADER_H + i * ROW_H;
    const midY = rowY + ROW_H / 2;
    const total = pr.additions + pr.deletions;
    const addW = (pr.additions / niceMax) * BAR_W;
    const delW = (pr.deletions / niceMax) * BAR_W;
    const barH = 13;
    const barY = midY - barH / 2;

    if (i > 0) {
      out.push(
        `<line x1="${PAD}" y1="${rowY}" x2="${W - PAD}" y2="${rowY}" stroke="${c.grid}" stroke-width="1" opacity="0.6"/>`,
      );
    }

    // Track
    out.push(
      `<rect x="${BAR_X}" y="${barY}" width="${BAR_W}" height="${barH}" rx="${barH / 2}" fill="${c.track}"/>`,
    );

    // Stacked bar: additions then deletions.
    let bx = BAR_X;
    if (pr.additions > 0) {
      out.push(
        `<rect x="${bx}" y="${barY}" width="${Math.max(addW, 2)}" height="${barH}" rx="2" fill="${c.add}"/>`,
      );
      bx += Math.max(addW, 2);
    }
    if (pr.deletions > 0) {
      out.push(
        `<rect x="${bx}" y="${barY}" width="${Math.max(delW, 2)}" height="${barH}" rx="2" fill="${c.del}"/>`,
      );
    }

    // Row label: date
    out.push(
      `<text x="${PAD}" y="${midY + 4}" font-family="${FONT}" font-size="11" fill="${c.muted}">${formatDate(pr.mergedAt)}</text>`,
    );
    // Repo name and PR number
    out.push(
      `<text x="${PAD + 78}" y="${midY - 2}" font-family="${FONT}" font-size="11.5" font-weight="600" fill="${c.fg}">${esc(truncate(pr.name, 17))}</text>`,
    );
    out.push(
      `<text x="${PAD + 78}" y="${midY + 12}" font-family="${FONT}" font-size="10" fill="${c.muted}">${esc(truncate(pr.owner, 14))} · #${pr.number}</text>`,
    );

    // Value labels
    out.push(
      `<text x="${W - PAD}" y="${midY + 4}" text-anchor="end" font-family="${FONT}" font-size="11" fill="${c.muted}">+${fmt(pr.additions)} / −${fmt(pr.deletions)}</text>`,
    );
  });

  const footerY = H - 10;
  out.push(
    `<text x="${PAD}" y="${footerY}" font-family="${FONT}" font-size="10" fill="${c.muted}">${esc(t.footer(hidden))}</text>`,
  );
  out.push("</svg>");
  return out.join("\n");
}

await mkdir("assets", { recursive: true });
for (const [lang, suffix] of [
  ["ja", ""],
  ["en", "-en"],
  ["zh", "-zh"],
]) {
  for (const theme of ["light", "dark"]) {
    await writeFile(
      `assets/oss-contributions${suffix}-${theme}.svg`,
      render(theme, lang),
    );
  }
}
console.log(
  `wrote assets/oss-contributions{,-en,-zh}-{light,dark}.svg (merged ${summary.mergedCount}, repos ${summary.repoCount}, +${summary.additions}/-${summary.deletions}, open ${summary.openCount})`,
);
