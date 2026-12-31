export type GameCategory = '3d' | '2d';

export interface GameItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  url: string;
  icon: string;
  category: GameCategory;
  tag: string;
  accent: string;
}

/**
 * ゲーム一覧データ
 * 新しいゲームを追加するときは、この配列の先頭に1件追加してください。
 */
export const GAMES: GameItem[] = [
  {
    id: 'zoo-rooms',
    title: 'どうぶつの ヒミツはっけん！',
    subtitle: 'どうぶつえん おせわゲーム',
    description:
      'おそうじ・えさやり・もようがえで動物たちをおせわ。特別な仕草を見つけたらカメラで撮って図鑑を集めるゲーム。',
    url: 'https://zoo-rooms.pages.dev/',
    icon: '/icons/zoo-rooms.svg',
    category: '2d',
    tag: 'おせわ・図鑑',
    accent: '#E27D3B',
  },
  {
    id: 'orbit-loom',
    title: 'Orbit Loom',
    description:
      '角度と強さを決めて発射するだけ。惑星の重力にゆだねて光の軌道を織りなす、まったり宇宙サンドボックス。',
    url: 'https://orbit-loom-sasa-lab-games.pages.dev/',
    icon: '/icons/orbit-loom.svg',
    category: '2d',
    tag: '宇宙サンドボックス',
    accent: '#3A66B0',
  },
  {
    id: 'pocket-fishing',
    title: 'ぽけっと つり',
    subtitle: 'Pocket Fishing',
    description:
      'あさい・まんなか・ふかいをさぐっていろんな魚や色違いを釣ろう。自分だけの水族館をつくるつりゲーム。',
    url: 'https://pocket-fishing-swa.pages.dev/',
    icon: '/icons/pocket-fishing.png',
    category: '2d',
    tag: 'つり・図鑑',
    accent: '#3A66B0',
  },
  {
    id: 'sneaky-sweets',
    title: 'こっそりおやつ',
    description:
      'こっそりつまみ食い（ズル）とコンボ爆発でまんぷくを目指す、ポップでかわいいパズル神経衰弱ゲーム。',
    url: 'https://sneaky-sweets.pages.dev/',
    icon: '/icons/sneaky-sweets.png',
    category: '2d',
    tag: 'パズル神経衰弱',
    accent: '#D44A52',
  },
  {
    id: 'maze-fishing',
    title: 'めいろでフィッシング！',
    subtitle: 'お宝つりあげ大作戦',
    description:
      'いとをのばしておたからを釣り上げよう。直感的に遊べるめいろ＆つりパズル。',
    url: 'https://maze-fishing.pages.dev/',
    icon: '/icons/maze-fishing.png',
    category: '2d',
    tag: 'めいろ＆つり',
    accent: '#2E8B63',
  },
  {
    id: 'slope-drive',
    title: 'Slope Drive',
    description:
      'みちをつないでゴールをめざそう。スロープを組み合わせて走る 3D 立体道路パズル。',
    url: 'https://slope-drive.pages.dev/',
    icon: '/icons/slope-drive.png',
    category: '3d',
    tag: '3D 道路パズル',
    accent: '#E27D3B',
  },
  {
    id: 'pattern-zoo',
    title: 'Woody Pattern Zoo',
    description:
      '木製パターンブロックで動物や模様をつくる、あたたかみのある 3D Cozy パズル。',
    url: 'https://pattern-block-puzzule.pages.dev/',
    icon: '/icons/pattern-zoo.png',
    category: '3d',
    tag: '3D パターンブロック',
    accent: '#E8BF46',
  },
  {
    id: 'loop-blocks',
    title: 'Loop Blocks',
    subtitle: 'ずらして そろえる つみきパズル',
    description:
      'たて・よこにスライドして色をつなぐ、心地よい手触りの 3D 木製積木パズル。',
    url: 'https://loop-blocks.pages.dev/',
    icon: '/icons/loop-blocks.png',
    category: '3d',
    tag: '3D スライドパズル',
    accent: '#3A66B0',
  },
  {
    id: 'tetro-bento',
    title: 'Woody Tetro Bento',
    description:
      '木製のお弁当箱にマットな5色のテトロミノ積木をぴったり詰める Cozy 3D パズル。',
    url: 'https://polyomino-puzzule.pages.dev/',
    icon: '/icons/tetro-bento.png',
    category: '3d',
    tag: '3D お弁当パズル',
    accent: '#E27D3B',
  },
  {
    id: 'woody-cube',
    title: 'Woody Cube',
    description:
      'マットで落ち着いた質感の 3D 木製積木を組み立てて形をつくる立体パズル。',
    url: 'https://cube-puzzle-3ro.pages.dev/',
    icon: '/icons/woody-cube.png',
    category: '3d',
    tag: '3D 積木パズル',
    accent: '#2E8B63',
  },
];
