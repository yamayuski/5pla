import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 保健室（x=-3〜3, z=0〜10）。体重計 taijuu, ベッド bed, 薬品棚 kusuri, 記録簿 kiroku, 廊下の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e0e8e0");
  const wall = b.mat("#f0f8f0");
  const ceil = b.mat("#90a090");
  b.room("hk", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030403"), { locked: true, interactive: false });
  b.register("taijuu", b.box("taijuu", [0.5, 0.1, 0.5], [-2.0, 0.05, 3], b.mat("#e0e0e0")));
  b.register("bed", b.box("bed", [1.0, 0.5, 2.0], [2.0, 0.25, 5], b.mat("#e8f0f8")));
  b.register("kusuri", b.box("kusuri", [0.5, 1.6, 1.0], [-2.7, 0.8, 7], b.mat("#c0d0c0")));
  b.register("kiroku", b.box("kiroku", [0.4, 0.1, 0.3], [2.2, 0.9, 8.5], b.mat("#f0f0e0")));
  b.sign("hk-s", ["保健室", "本日の来室　記録のとおり　（無断利用禁止）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#308050", fg: "#f0fff4" });
  b.lamp("hk", [0, 2.5999999999999996, 3.0], "#e8fff0", 0.09, 6, true);
  b.lamp("hk", [0, 2.5999999999999996, 7.0], "#e8fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 8.6], { ...fig, cloth: "#08100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
