import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅の地下コインロッカー室（x=-2〜2, z=0〜10）。ロッカーの壁 locker, 精算機 seisan, 案内板 annai, ベンチ bench, 改札への階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a8a8");
  const wall = b.mat("#808888");
  const ceil = b.mat("#2a3030");
  b.room("cl", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020303"), { locked: true, interactive: false });
  b.register("locker", b.box("locker", [2.4, 1.8, 0.5], [-1.4, 0.9, 2.8], b.mat("#608898")));
  b.register("seisan", b.box("seisan", [0.6, 1.2, 0.4], [1.6, 0.6, 4.6], b.mat("#303840")));
  b.register("annai", b.box("annai", [1.0, 0.5, 0.1], [-1.9, 2.0, 6.2], b.mat("#2050a0")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.5], [1.4, 0.25, 8.0], b.mat("#6a5a48")));
  b.sign("cl-s", ["ロッカー室", "ご利用は　二十四時間まで　超過は　処分いたします"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2a3030", fg: "#e8fff0" });
  b.lamp("cl", [0, 2.4, 3.0], "#e8fff0", 0.09, 6, true);
  b.lamp("cl", [0, 2.4, 7.0], "#e8fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cl-hito", [0.0, 0, 8.4], { ...fig, cloth: "#030404", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cl-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
