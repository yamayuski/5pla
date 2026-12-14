import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の林道と工事用の詰所（x=-3〜3, z=0〜13）。落石 rakuseki, 通行止め看板 tome, 無線機 musen, 反射鏡 kyoukyo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4438");
  const wall = b.mat("#4a5444");
  const ceil = b.mat("#141a12");
  b.room("rr", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040604"), { locked: true, interactive: false });
  b.register("rakuseki", b.box("rakuseki", [0.8, 0.6, 0.7], [-2.0, 0.3, 3.5], b.mat("#707068")));
  b.register("tome", b.box("tome", [0.7, 0.7, 0.05], [2.6, 1.1, 5.5], b.mat("#d04040")));
  b.register("musen", b.box("musen", [0.2, 0.4, 0.15], [-2.5, 1.1, 9], b.mat("#303030")));
  b.register("kyoukyo", b.box("kyoukyo", [0.4, 0.4, 0.05], [2.9, 1.8, 10.8], b.mat("#c0c0c8")));
  b.sign("rr-s", ["詰所", "本日の巡回　異常なし"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#202818", fg: "#e0f4d0" });
  b.lamp("rr", [0, 3.1999999999999997, 3.9], "#c0d8b0", 0.09, 6, true);
  b.lamp("rr", [0, 3.1999999999999997, 9.1], "#c0d8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rin-hito", [1.8, 0, 10.8], { ...fig, cloth: "#0c120a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rin-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
