import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 貯水池の岸の野鳥観察小屋（x=-2〜2, z=0〜10）。覗き窓 nozoki, 双眼鏡 sogan, 観察ノート note, 長椅子 isu, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7060");
  const wall = b.mat("#4a5040");
  const ceil = b.mat("#0a0c0e");
  b.room("ik", [0, 0, 5.0], 4, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000204"), { locked: true, interactive: false });
  b.register("nozoki", b.box("nozoki", [2.0, 0.4, 0.1], [0.0, 1.3, 5.0], b.mat("#2a2a2a")));
  b.register("sogan", b.box("sogan", [0.3, 0.2, 0.2], [-1.5, 1.0, 3.0], b.mat("#303030")));
  b.register("note", b.box("note", [0.4, 0.1, 0.3], [1.5, 0.9, 6.4], b.mat("#c0b080")));
  b.register("isu", b.box("isu", [1.8, 0.5, 0.5], [-0.6, 0.25, 2.0], b.mat("#6a5a40")));
  b.sign("ik-s", ["観察小屋", "野鳥観察小屋　日没後　閉鎖"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#0a0c0e", fg: "#e0f0e8" });
  b.lamp("ik", [0, 2.5999999999999996, 3.0], "#e0f0e8", 0.09, 6, true);
  b.lamp("ik", [0, 2.5999999999999996, 7.0], "#e0f0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ik-hito", [0.0, 0, 8.4], { ...fig, cloth: "#010202", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ik-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
