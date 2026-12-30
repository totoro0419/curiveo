import type { Catalog } from "./types";

const lessons: [string, string, number, string[]][] = [
  ["fSHMjvJ7iC8", "基本5文型", 7197, ["文型"]],
  ["RG4uLrP8Dzw", "英語の時制", 6004, ["時制"]],
  ["RoKNy0exHdk", "準動詞｜不定詞・動名詞・分詞・分詞構文", 12399, ["不定詞・動名詞", "分詞"]],
  ["63Fu0GpNIPE", "受動態・知覚動詞・使役動詞", 7519, ["受動態", "動詞の語法"]],
  ["QwYAYt_hHPs", "関係詞｜関係代名詞・関係副詞", 8495, ["関係詞"]],
  ["qSniuaWURCM", "英語の助動詞", 4080, ["助動詞"]],
  ["VUwG-kQg-UU", "仮定法", 4728, ["仮定法"]],
  ["CSjVwW8jcPw", "比較", 7543, ["比較"]],
  ["4ED_2A4yoU8", "強調構文・否定の倒置・同格・不可算名詞・代名詞", 5641, ["倒置・強調", "否定"]],
  ["JLWDqgcNKow", "英語空所補充問題演習①", 5073, ["英文法総合"]],
];

export function addMorite2(catalog: Catalog) {
  const channelId = "morite2";
  const seriesId = "morite2-basic-grammar";
  const subjectId = "english";
  const level = "高校・大学受験";
  const url = "https://www.youtube.com/channel/UC_U7pKOVK-0hGr7bDmy2mng";
  catalog.channels.push({ id: channelId, name: "もりてつ（Morite2 English Channel）",
    url, description: "森田鉄也先生の英文法講義" });
  catalog.series.push({ id: seriesId, title: "基礎英文法講座 総集編", channelId, subjectId, level,
    videoIds: lessons.map(([id]) => id), sourceUrl: url,
    coverage: "第1〜9講の文法解説と第10講の空所補充演習を収録。" });
  const units = catalog.units.filter(u => u.subjectId === subjectId);
  lessons.forEach(([id, title, durationSeconds, names], i) => {
    catalog.videos.push({
      id, title, channelId, subjectId, level, order: i + 1, durationSeconds,
      seriesIds: [seriesId], unitIds: names.map(name => units.find(u => u.name === name)!.id),
      role: i === 9 ? "exam" : "core", curriculum: "unverified", verification: "verified",
      sourceUrl: "https://www.youtube.com/watch?v=" + id,
      classificationEvidence: "講番号・動画タイトル・表示時間を照合。再生未確認。https://okke.app/files/nenrhp00"
    });
  });
}
