import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜間救急の待合室（x=-3〜3, z=0〜11）。受付 uketsuke, 長椅子 isu, 血圧計 ketsuatsu, 呼び出し表示 hyouji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8c4");
  const wall = b.mat("#d0d8d4");
  const ceil = b.mat("#7a8480");
  b.room("sm", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030505"), { locked: true, interactive: false });
  b.register("uketsuke", b.box("uketsuke", [1.8, 1.0, 0.5], [-2.0, 0.5, 2.5], b.mat("#a0a8a4")));
  b.register("isu", b.box("isu", [2.0, 0.5, 0.5], [1.5, 0.25, 5], b.mat("#406078")));
  b.register("ketsuatsu", b.box("ketsuatsu", [0.4, 1.0, 0.4], [-2.6, 0.5, 7.5], b.mat("#d0d0c8")));
  b.register("hyouji", b.box("hyouji", [1.2, 0.4, 0.1], [0.5, 2.3, 10.8], b.mat("#101810")));
  b.sign("sm-s", ["待合室", "夜間救急　受付　（問診票を　ご記入ください）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#305048", fg: "#e0fff0" });
  b.lamp("sm", [0, 2.5, 3.3], "#e8fff0", 0.09, 6, true);
  b.lamp("sm", [0, 2.5, 7.699999999999999], "#e8fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sm-hito", [0.0, 0, 9.6], { ...fig, cloth: "#080a0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sm-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
