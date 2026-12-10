import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 麻雀荘（x=-3〜3, z=0〜12）。雀卓 taku、点棒入れ tenbou、灰皿 haizara、壁の時計 tokei、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c3828");
  const wall = b.mat("#585048");
  const ceil = b.mat("#403830");
  b.room("mj", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201810"), { locked: true, interactive: false });
  b.register("taku", b.box("taku", [1.4, 0.8, 1.4], [0, 0.4, 5], b.mat("#183820")));
  b.register("tenbou", b.box("tenbou", [0.4, 0.2, 0.3], [-2.5, 0.9, 7], b.mat("#c8b890")));
  b.register("haizara", b.cylinder("haizara", 0.2, 0.1, [2.5, 0.8, 7], b.mat("#383838")));
  b.register("tokei", b.cylinder("tokei", 0.3, 0.05, [0, 2.1, 11.9], b.mat("#d0d0c0")));
  b.sign("mj-s", ["禁煙", "ではありません"], [0.8, 0.4], [-2.95, 2.2, 9], Math.PI / 2, { bg: "#201408", fg: "#ffd080" });
  b.lamp("mj", [0, 2.5, 5], "#ffe0a0", 0.22, 6, true);
  b.lamp("mj", [0, 2.5, 9.5], "#ffd890", 0.16, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyakumj", [2.2, 0, 4], { ...fig, cloth: "#383028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oyaji", [0, 0, 11.0], { ...fig, cloth: "#201818", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
