/**
 * 专题：按标题和摘要里的关键词把文章自动归类（一篇最多 3 个专题），生成 /topics/ 聚合页。
 * 规则透明可调：改关键词后跑 `bun src/lib/topics.check.ts` 看每个专题收了多少篇。
 */
export interface Topic { slug: string; name: string; desc: string; title: RegExp; body?: RegExp }

export const TOPICS: Topic[] = [
  { slug: 'sengoku', name: '战国人物', desc: '从 1560 年桶狭间奇袭开始的日本战国人物谱。', title: /战国|武将|大名|人物|织田|武田|上杉|桶狭间|信长|谦信|信玄/i },
  { slug: 'battle', name: '战场与战法', desc: '铁炮兵、专属战法与战场计略。', title: /战法|铁炮|计略|战场|三段击|风林火山|军神|兵种|威力/i },
  { slug: 'devlog', name: '开发日志', desc: '地图、势力、历史事件和持续优化的记录。', title: /开发|日志|更新|地图|城市|势力|事件|版本|优化/i },
];

/** 一篇文章最多归入几个专题。 */
const MAX_TOPICS = 3;

/** 返回这篇文章所属的专题 slug（标题命中权重 2，摘要命中权重 1，取最高的几个）。 */
export function topicsOf(title: string, summary: string): string[] {
  return TOPICS.map((t) => ({ slug: t.slug, score: (t.title.test(title) ? 2 : 0) + (t.title.test(summary) ? 1 : 0) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_TOPICS)
    .map((x) => x.slug);
}
