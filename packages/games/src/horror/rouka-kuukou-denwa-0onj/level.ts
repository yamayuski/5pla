import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空港の遺失物預かり所（x=-3〜3, z=0〜10）。預かり台帳 azukari、スーツケース suitcase、拾得物の棚 shelf5、館内電話 naisen、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707880");
  const wall = b.mat("#98a0a8");
  const ceil = b.mat("#50585f");
  b.room("rk", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c2024"), { locked: true, interactive: false });
  b.register("azukari", b.box("azukari", [0.5, 0.04, 0.4], [0.5, 0.9, 3.5], b.mat("#e8e8e0")));
  b.register("suitcase", b.box("suitcase", [0.7, 0.5, 0.3], [-2.0, 0.25, 5], b.mat("#304868")));
  b.register("shelf5", b.box("shelf5", [2.4, 2.0, 0.5], [1.5, 1.0, 8], b.mat("#586068")));
  b.register("naisen", b.box("naisen", [0.3, 0.4, 0.2], [-2.9, 1.3, 7.5], b.mat("#c0c0c0")));
  b.sign("rk-s", ["遺失物　預かり所", "保管期間　三ヶ月"], [0.9, 0.5], [0, 2.3, 9.9], Math.PI, { bg: "#205090", fg: "#ffffff" });
  b.lamp("rk", [0, 2.5, 3], "#e8f0f8", 0.1, 6, true);
  b.lamp("rk", [0, 2.5, 7], "#e0e8f0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ryokyaku", [2.4, 0, 8.6], { ...fig, cloth: "#383c48", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ryokyaku2", [0, 0, 9.2], { ...fig, cloth: "#101418", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
