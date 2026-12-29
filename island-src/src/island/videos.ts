/**
 * 游戏视频与下载入口。
 * 视频列表在 src/data/videos.json，封面在 public/videos/。
 */
import data from '@/data/videos.json';

export interface Video { bvid: string; title: string; date: string; series?: 'pencil' | 'pi' }

export const BILIBILI_SPACE = 'https://www.bilibili.com/video/BV1Any3zeETL';
export const videoUrl = (bvid: string) => `https://www.bilibili.com/video/${bvid}`;
/** B 站站外播放器：嵌在页面里放完整视频（有声音、能全屏）。 */
export const playerUrl = (bvid: string) => `https://player.bilibili.com/player.html?bvid=${bvid}&autoplay=1&high_quality=1&danmaku=0`;
/** 游戏演示片：放映台银幕上循环播它的静音片段，点银幕在页面里放完整版。 */
export const ISLAND_FILM = { bvid: 'BV1Any3zeETL', title: '日本战国版霸王的大陆', date: '2026-11-22' } as const;
/** 封面已压缩到 public/videos/<bvid>.webp，不从 B 站热链。 */
export const videoCover = (bvid: string) => (bvid === ISLAND_FILM.bvid ? '/island/og.jpg' : `/videos/${bvid}.webp`);

/**
 * 主推内容：固定排在最前面的位置（视频页、岛上船坞都用这一份）。
 * short：船坞里一艘船对一个条目，船帆小旗上写的短名。
 */
export interface Featured { id: string; title: string; short: string; subtitle: string; status: string; url: string | null; cover: string; trailer?: string; trailerLabel?: string }

const PAN = 'https://pan.baidu.com/s/1Wz2ZhcC4irQpwxinp3vzaw?pwd=4baw';

export const FEATURED: Featured[] = [
  {
    id: 'llm', title: 'Windows 版下载', short: 'Windows 版', subtitle: '解压即玩，包含完整游戏本体与使用说明。',
    status: '百度网盘 · 免费', url: PAN, cover: '/island/og.jpg',
  },
  {
    id: 'vibe', title: '安卓版安装包', short: '安卓版', subtitle: '手机同样能玩，安装包也放在网盘里。',
    status: '百度网盘 · 免费', url: PAN, cover: '/island/og.jpg',
  },
  {
    id: 'agent', title: '游戏演示视频', short: '演示视频', subtitle: '看看实际游玩画面、战场演出和专属战法。',
    status: 'B 站', url: 'https://www.bilibili.com/video/BV1Any3zeETL', cover: '/island/og.jpg', trailer: 'BV1Any3zeETL', trailerLabel: '游戏演示',
  },
  {
    id: 'pi', title: '关于这座 3D 小岛', short: '开源小岛', subtitle: '本站用开源 3D 小岛搭建，钓鱼、滑板、拍蚊子都能玩。',
    status: 'GitHub · MIT', url: 'https://github.com/xiaowuzicode/xiaodao-island', cover: '/island/og.jpg',
  },
];

const isSeries = (s: string | undefined): s is Video['series'] => s === undefined || s === 'pencil' || s === 'pi';
const BVID = /^BV\w+$/, DATE = /^\d{4}-\d{2}-\d{2}$/;

/** videos.json 逐条核对，格式不对的丢掉并在构建日志里报出来，不让它把页面带崩。 */
export const RECENT_VIDEOS: Video[] = data.videos.flatMap((v, i) => {
  if (!BVID.test(v.bvid) || !DATE.test(v.date) || !v.title || !isSeries(v.series)) {
    console.error(`[videos] videos.json 第 ${i} 条格式不对，已跳过：${JSON.stringify(v)}`);
    return [];
  }
  return [{ bvid: v.bvid, title: v.title, date: v.date, ...(v.series ? { series: v.series } : {}) }];
});
