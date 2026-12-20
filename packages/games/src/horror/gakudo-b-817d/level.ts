import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小学校の学童クラブの部屋と下駄箱（x=-2.5〜2.5, z=0〜10）。出席簿 shusseki, 積み木 tsumiki, 絵 e, ロッカー locker, 昇降口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0c0a0");
  const wall = b.mat("#b0a080");
  const ceil = b.mat("#161008");
  b.room("gd", [0, 0, 5.0], 5, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("shusseki", b.box("shusseki", [0.5, 0.1, 0.4], [-2.0, 0.95, 2.4], b.mat("#e8e0c0")));
  b.register("tsumiki", b.box("tsumiki", [0.8, 0.6, 0.8], [1.6, 0.3, 4.0], b.mat("#d04030")));
  b.register("e", b.box("e", [1.4, 0.9, 0.1], [-2.4, 1.4, 6.0], b.mat("#f0d060")));
  b.register("locker", b.box("locker", [1.4, 1.2, 0.4], [1.8, 0.6, 8.0], b.mat("#6080a0")));
  b.sign("gd-s", ["学童室", "本日の　お迎え　お待ちください"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#161008", fg: "#ffe8b0" });
  b.lamp("gd", [0, 2.5999999999999996, 3.0], "#ffe8b0", 0.09, 6, true);
  b.lamp("gd", [0, 2.5999999999999996, 7.0], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gd-hito", [0.0, 0, 8.4], { ...fig, cloth: "#030200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gd-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
