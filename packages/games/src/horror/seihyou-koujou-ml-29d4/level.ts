import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製氷工場の氷室（x=-3〜3, z=0〜11）。氷柱の列 koori、出荷伝票 denpyo、冷却機 reikyaku、温度表示 hyouji、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8cb0c0");
  const wall = b.mat("#b0d0dc");
  const ceil = b.mat("#6c90a0");
  b.room("sh", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#203038"), { locked: true, interactive: false });
  b.register("koori", b.box("koori", [1.0, 1.6, 0.6], [-2.2, 0.8, 5], b.mat("#c8e8f4")));
  b.register("denpyo", b.box("denpyo", [0.5, 0.04, 0.4], [1.0, 0.95, 3], b.mat("#f0f0e8")));
  b.register("reikyaku", b.box("reikyaku", [1.2, 1.8, 0.8], [2.3, 0.9, 6.5], b.mat("#708890")));
  b.register("hyouji", b.box("hyouji", [0.6, 0.4, 0.1], [-2.8, 1.6, 8.5], b.mat("#102018")));
  b.sign("sh-s", ["氷室", "室温　マイナス20度"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2070b0", fg: "#ffffff" });
  b.lamp("sh", [0, 2.8, 3.3], "#c0e8f8", 0.09, 6, true);
  b.lamp("sh", [0, 2.8, 7.699999999999999], "#c0e8f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kori-hito", [1.6, 0, 8.6], { ...fig, cloth: "#b0d8e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kori-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
