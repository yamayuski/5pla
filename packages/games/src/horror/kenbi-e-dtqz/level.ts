import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大学の研究室と無菌室前（x=-2〜2, z=0〜10）。顕微鏡 kenbi, 培養皿の棚 baiyo, 実験ノート labnote, 冷凍庫 reito, 廊下への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8e0e0");
  const wall = b.mat("#b8c4c4");
  const ceil = b.mat("#3a4448");
  b.room("kb", [0, 0, 5.0], 4, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020404"), { locked: true, interactive: false });
  b.register("kenbi", b.box("kenbi", [0.5, 0.6, 0.4], [-1.5, 0.9, 2.6], b.mat("#303840")));
  b.register("baiyo", b.box("baiyo", [1.0, 1.6, 0.5], [1.6, 0.8, 4.4], b.mat("#a8b8b8")));
  b.register("labnote", b.box("labnote", [0.5, 0.1, 0.4], [-1.7, 0.9, 6.2], b.mat("#e8e4d0")));
  b.register("reito", b.box("reito", [0.9, 1.4, 0.7], [1.5, 0.7, 8.2], b.mat("#d0d8d8")));
  b.sign("kb-s", ["研究室", "培養物は　開封禁止　無断持出　厳禁"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#3a4448", fg: "#f0fff8" });
  b.lamp("kb", [0, 2.5, 3.0], "#f0fff8", 0.09, 6, true);
  b.lamp("kb", [0, 2.5, 7.0], "#f0fff8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [0.0, 0, 8.4], { ...fig, cloth: "#040505", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
