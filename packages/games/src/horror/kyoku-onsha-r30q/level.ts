import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 音楽室（x=-3.5〜3.5, z=0〜12）。ピアノ piano, 肖像画 shouzou, 音叉 onsa, 譜面台 fumen, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#483c30");
  const wall = b.mat("#7c6c58");
  const ceil = b.mat("#5c4c3c");
  b.room("ko2", [0, 0, 6.0], 7, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#241810"), { locked: true, interactive: false });
  b.register("piano", b.box("piano", [1.6, 1.2, 0.8], [0, 0.6, 7], b.mat("#101010")));
  b.register("shouzou", b.box("shouzou", [0.8, 1.0, 0.05], [-3.45, 2.2, 5], b.mat("#8a7858")));
  b.register("onsa", b.cylinder("onsa", 0.04, 0.3, [2.2, 1.0, 4], b.mat("#c0c0c0")));
  b.register("fumen", b.box("fumen", [0.5, 0.4, 0.05], [0, 1.6, 7.5], b.mat("#f0f0e0")));
  b.sign("ko2-s", ["使用後は　鍵を閉める", "無断で　弾かない"], [0.9, 0.5], [0, 2.4, 11.9], Math.PI, { bg: "#e8e0c8", fg: "#302018" });
  b.lamp("ko2", [0, 2.8, 4], "#f0e0c0", 0.12, 7, true);
  b.lamp("ko2", [0, 2.8, 9], "#e8d8b8", 0.1, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seito3", [-2.4, 0, 9.5], { ...fig, cloth: "#2c2418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaizuya", [0, 0, 10.8], { ...fig, cloth: "#100c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
