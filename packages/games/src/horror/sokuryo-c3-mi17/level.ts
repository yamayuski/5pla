import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山林の測量地（x=-3〜3, z=0〜14）。測量杭 kui, トランシット toranshitto, 赤白ポール pole, 古い祠 hokora。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#384430");
  const wall = b.mat("#303c2c");
  const ceil = b.mat("#222a1c");
  b.room("sk", [0, 0, 7.0], 6, 14, 4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("kui", b.box("kui", [0.15, 0.5, 0.15], [-1.5, 0.25, 3], b.mat("#c0a870")));
  b.register("toranshitto", b.box("toranshitto", [0.4, 1.4, 0.4], [1.8, 0.7, 5], b.mat("#e0a020")));
  b.register("pole", b.box("pole", [0.1, 2.0, 0.1], [-2.2, 1.0, 8], b.mat("#e04040")));
  b.register("hokora", b.box("hokora", [0.9, 1.0, 0.9], [2.2, 0.5, 10.5], b.mat("#807868")));
  b.sign("sk-s", ["測量基準点", "境界を　越えた者は　帰れない"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#282c20", fg: "#e0e0c0" });
  b.lamp("sk", [0, 3.8, 4.2], "#d0e0b0", 0.09, 6, true);
  b.lamp("sk", [0, 3.8, 9.799999999999999], "#d0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 12.3], { ...fig, cloth: "#050703", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
