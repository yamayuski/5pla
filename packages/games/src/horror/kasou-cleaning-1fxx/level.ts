import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 火葬場の待合室（x=-3〜3, z=0〜10）。給湯器 kyuutou、座席の列 seki、案内板 annai、位牌 ihai、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#78746c");
  const wall = b.mat("#98948c");
  const ceil = b.mat("#605c54");
  b.room("ka", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201c18"), { locked: true, interactive: false });
  b.register("kyuutou", b.box("kyuutou", [0.8, 1.0, 0.5], [-2.5, 0.5, 3], b.mat("#a0a8a8")));
  b.register("seki", b.box("seki", [3.0, 0.5, 0.6], [0, 0.25, 5.5], b.mat("#706858")));
  b.register("annai", b.box("annai", [1.2, 0.8, 0.1], [2.5, 1.6, 3], b.mat("#202830")));
  b.register("ihai", b.box("ihai", [0.3, 0.5, 0.1], [-2.5, 1.2, 8], b.mat("#403020")));
  b.sign("ka-s", ["待合室", "ご遺族　お待合い"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#303840", fg: "#e0e0e0" });
  b.lamp("ka", [0, 2.4, 3.0], "#e8e0d0", 0.09, 6, true);
  b.lamp("ka", [0, 2.4, 7.0], "#e8e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("goizoku", [1.6, 0, 8.8], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("goizoku2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
