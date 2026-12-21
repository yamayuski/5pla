import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 運動部の部室（x=-2.5〜2.5, z=0〜10）。寄せ書き色紙 irogami、ロッカー locker7、ホワイトボード board3、ユニフォーム掛け unif、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6860");
  const wall = b.mat("#8a8878");
  const ceil = b.mat("#504e44");
  b.room("yb", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201e18"), { locked: true, interactive: false });
  b.register("irogami", b.box("irogami", [0.6, 0.6, 0.03], [2.45, 1.5, 4], b.mat("#e8d870")));
  b.register("locker7", b.box("locker7", [0.5, 1.8, 3.0], [-2.3, 0.9, 5], b.mat("#586870")));
  b.register("board3", b.box("board3", [1.4, 0.9, 0.04], [0, 1.6, 9.85], b.mat("#f0f0e8")));
  b.register("unif", b.box("unif", [1.2, 1.2, 0.1], [2.4, 1.3, 7], b.mat("#304878")));
  b.sign("yb-s", ["卒業生　ありがとう", "3年間　お疲れ様"], [0.9, 0.5], [0, 2.3, 9.9], Math.PI, { bg: "#f8e8e0", fg: "#c04040" });
  b.lamp("yb", [0, 2.4, 3], "#e8e0c8", 0.1, 5, true);
  b.lamp("yb", [0, 2.4, 7], "#e0d8c0", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("buin", [1.7, 0, 8.6], { ...fig, cloth: "#303438", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("buin2", [0, 0, 9.2], { ...fig, cloth: "#0c1014", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
