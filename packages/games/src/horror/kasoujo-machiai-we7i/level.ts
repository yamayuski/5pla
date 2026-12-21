import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 火葬場の待合室（x=-3〜3, z=0〜10）。順番札の掲示 junban、位牌の置台 ihaidai、茶器 chaki、炉前への扉 rozen、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605c58");
  const wall = b.mat("#807c76");
  const ceil = b.mat("#484440");
  b.room("ks", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1a1816"), { locked: true, interactive: false });
  b.register("junban", b.box("junban", [1.4, 0.8, 0.05], [-2.95, 1.6, 4], b.mat("#e0d8c8")));
  b.register("ihaidai", b.box("ihaidai", [1.0, 0.8, 0.5], [0, 0.4, 3.5], b.mat("#383028")));
  b.register("chaki", b.box("chaki", [0.5, 0.3, 0.4], [2.5, 0.8, 5.5], b.mat("#a08060")));
  b.register("rozen", b.box("rozen", [1.8, 2.2, 0.1], [0, 1.1, 9.8], b.mat("#505050")));
  b.sign("ks-s", ["ご遺族　待合室", "お静かに　お待ちください"], [0.9, 0.5], [0, 2.3, 9.9], Math.PI, { bg: "#e8e4dc", fg: "#303028" });
  b.lamp("ks", [0, 2.5, 3], "#e0dccc", 0.08, 6, true);
  b.lamp("ks", [0, 2.5, 7], "#d8d4c4", 0.06, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ireisha", [2.2, 0, 8.4], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ireisha2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
