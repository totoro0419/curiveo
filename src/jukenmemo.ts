import courses from "./data/jukenmemo.json";
import type { Catalog, SubjectId } from "./types";

// Keep the playlist snapshot separate from the API-audited duration index.
export function addJukenmemo(catalog: Catalog) {
  const channelId = "jukenmemo";
  const name = "受験メモ山本";
  catalog.channels.push({ id: channelId, name, url: "https://www.youtube.com/@jukenmemo",
    description: "化学・物理・数学の連続講座と入試演習" });
  const videos = new Map(catalog.videos.map(v => [v.id, v]));
  let order = Math.max(...catalog.units.map(u => u.order));
  for (const course of courses) {
    const { pid, title } = course;
    const subjectId = course.subjectId as SubjectId;
    const level = catalog.subjects.find(s => s.id === subjectId)!.name;
    const seriesId = channelId + "-" + subjectId + "-" + pid;
    const unitId = seriesId + "-unit";
    const sourceUrl = "https://www.youtube.com/playlist?list=" + pid;
    const lessons = course.lessons as [string, string, number][];
    catalog.units.push({ id: unitId, subjectId, level, field: name, name: title, order: ++order });
    const notice = title === "今週の構造決定" ? "YouTubeで利用できない1本を除く公開17本を収録。" :
      title === "理論化学" ? "同じ動画の重複を除き24本を収録。" :
      title === "旧課程動画" ? "旧課程の熱化学を扱います。" : undefined;
    catalog.series.push({ id: seriesId, title, subjectId, channelId, level, sourceUrl, notice,
      coverage: "公式再生リストの公開動画を教科別に掲載。掲載順は公式順。", videoIds: lessons.map(row => row[0]) });
    lessons.forEach(([id, lesson, durationSeconds], index) => {
      const existing = videos.get(id);
      if (existing) {
        existing.seriesIds.push(seriesId);
        existing.unitIds.push(unitId);
        return;
      }
      const video: Catalog["videos"][number] = {
        id, title: lesson, channelId, subjectId, level, unitIds: [unitId], seriesIds: [seriesId],
        order: index + 1, durationSeconds, sourceUrl: "https://www.youtube.com/watch?v=" + id,
        role: /過去問|構造決定|共通テスト/.test(title) ? "exam" : /ハイレベル/.test(title) ? "advanced" : "core",
        curriculum: /旧課程/.test(title + lesson) ? "legacy" : "unverified",
        verification: "verified", classificationEvidence: "公式再生リストのタイトル・投稿元・表示時間を確認。個別再生未確認。" + sourceUrl
      };
      videos.set(id, video);
      catalog.videos.push(video);
    });
  }
}
