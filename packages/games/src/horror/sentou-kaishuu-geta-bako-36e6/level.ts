import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 温泉施設の玄関ロビーの下駄箱（x=-3〜3, z=0〜13）。下駄箱 getabako, 番号札 fuda, 受付 uketsuke, 自販機 jihanki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#7a6a52");
  const ceil = b.mat("#241c12");
  b.room("sg", [0, 0, 6.5], 6, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("getabako", b.box("getabako", [2.0, 1.4, 0.4], [-1.6, 0.7, 3.5], b.mat("#a08060")));
  b.register("fuda", b.box("fuda", [0.1, 0.2, 0.02], [2.9, 1.4, 5.5], b.mat("#d0b060")));
  b.register("uketsuke", b.box("uketsuke", [1.2, 1.0, 0.5], [-2.0, 0.5, 9], b.mat("#806848")));
  b.register("jihanki", b.box("jihanki", [0.6, 1.7, 0.6], [2.4, 0.85, 10.8], b.mat("#a03030")));
  b.sign("sg-s", ["玄関ロビー", "本日の入館　三百二十名"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#382c1c", fg: "#ffe8c8" });
  b.lamp("sg", [0, 2.5999999999999996, 3.9], "#ffe0b0", 0.09, 6, true);
  b.lamp("sg", [0, 2.5999999999999996, 9.1], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("geta-hito", [1.7, 0, 10.4], { ...fig, cloth: "#14100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("geta-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
