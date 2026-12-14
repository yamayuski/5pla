import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山寺の鐘楼と境内（x=-3〜3, z=0〜12）。鐘 kane, 撞木 shumoku, 数取り器 kazu, 灯籠 tourou, 山門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707068");
  const wall = b.mat("#808078");
  const ceil = b.mat("#3a3a34");
  b.room("jk", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("kane", b.box("kane", [1.2, 1.6, 1.2], [0, 2.0, 5], b.mat("#5a4a2a")));
  b.register("shumoku", b.box("shumoku", [0.3, 0.3, 2.4], [0, 1.2, 3.5], b.mat("#6a4a30")));
  b.register("kazu", b.box("kazu", [0.3, 0.3, 0.2], [-2.2, 0.9, 3], b.mat("#303030")));
  b.register("tourou", b.box("tourou", [0.5, 1.2, 0.5], [2.4, 0.6, 8], b.mat("#808078")));
  b.sign("jk-s", ["鐘楼", "除夜の鐘　（百八つ）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#40403a", fg: "#f0f0e0" });
  b.lamp("jk", [0, 3.8, 3.5999999999999996], "#e0e8f0", 0.09, 6, true);
  b.lamp("jk", [0, 3.8, 8.399999999999999], "#e0e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jk-hito", [0.0, 0, 10.5], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
