import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 寺の宿坊の一室（x=-3〜3, z=0〜12）。テープレコーダー teepu, 仏壇 butsudan, 経本の棚 kyouhon, 障子 shouji2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#6a5a40");
  const ceil = b.mat("#7a6a50");
  b.room("do", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("teepu", b.box("teepu", [0.5, 0.2, 0.4], [2.0, 0.8, 3.5], b.mat("#3a3a3a")));
  b.register("butsudan", b.box("butsudan", [1.2, 1.6, 0.8], [-1.7, 0.8, 5], b.mat("#2a1a10")));
  b.register("kyouhon", b.box("kyouhon", [0.5, 1.8, 1.4], [2.2, 0.9, 7], b.mat("#6a5030")));
  b.register("shouji2", b.box("shouji2", [1.6, 1.8, 0.1], [-1.0, 0.9, 10.5], b.mat("#e8e0c0")));
  b.sign("do-s", ["宿坊", "朝課　午前四時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a4a2a", fg: "#f0e0b0" });
  b.lamp("do", [0, 2.5999999999999996, 3.5999999999999996], "#e8c880", 0.09, 6, true);
  b.lamp("do", [0, 2.5999999999999996, 8.399999999999999], "#e8c880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sou", [1.4, 0, 9.4], { ...fig, cloth: "#1a1a1a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sou2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
