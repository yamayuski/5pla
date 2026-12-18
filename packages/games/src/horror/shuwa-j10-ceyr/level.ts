import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の手話教室（x=-3〜3, z=0〜12）。モニター monitor, 指文字の表 hyou, 黒板 kokuban, 机 tsukue。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c4b8");
  const wall = b.mat("#b8bcb0");
  const ceil = b.mat("#586058");
  b.room("sw", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("monitor", b.box("monitor", [1.2, 0.8, 0.1], [0, 1.5, 1.5], b.mat("#181818")));
  b.register("hyou", b.box("hyou", [0.1, 0.9, 1.2], [-2.95, 1.5, 4], b.mat("#f0f0f0")));
  b.register("kokuban", b.box("kokuban", [1.8, 1.0, 0.1], [0, 1.6, 11.8], b.mat("#204030")));
  b.register("tsukue", b.box("tsukue", [1.0, 0.7, 0.5], [2.0, 0.35, 7], b.mat("#a08860")));
  b.sign("sw-s", ["手話教室", "ここでは　音を　立てない"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#405040", fg: "#f0f8e8" });
  b.lamp("sw", [0, 2.8, 3.5999999999999996], "#e8f0e0", 0.09, 6, true);
  b.lamp("sw", [0, 2.8, 8.399999999999999], "#e8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sw-hito", [0.0, 0, 10.2], { ...fig, cloth: "#060806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sw-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
