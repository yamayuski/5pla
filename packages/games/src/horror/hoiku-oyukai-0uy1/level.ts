import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃園前日の幼稚園の遊戯室（x=-3〜3, z=0〜10）。絵の掲示 e-keiji、積み木の山 tsumiki、ピアノ piano4、下駄箱 getabako、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7c5c");
  const wall = b.mat("#b0a07c");
  const ceil = b.mat("#6c5e40");
  b.room("ho", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c2414"), { locked: true, interactive: false });
  b.register("e-keiji", b.box("e-keiji", [2.8, 1.2, 0.05], [0, 1.5, 9.8], b.mat("#e0d8b0")));
  b.register("tsumiki", b.box("tsumiki", [1.0, 0.8, 1.0], [-2.2, 0.4, 4], b.mat("#d04040")));
  b.register("piano4", b.box("piano4", [1.4, 1.1, 0.6], [2.2, 0.55, 5.5], b.mat("#202020")));
  b.register("getabako", b.box("getabako", [1.6, 1.0, 0.4], [-2.2, 0.5, 7.5], b.mat("#a08850")));
  b.sign("ho-s", ["遊戯室", "あしたで　おしまい"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#e06080", fg: "#ffffff" });
  b.lamp("ho", [0, 2.5999999999999996, 3.0], "#f8e8b0", 0.09, 6, true);
  b.lamp("ho", [0, 2.5999999999999996, 7.0], "#f8e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("enji", [1.6, 0, 8.4], { ...fig, cloth: "#c0b0a0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("enji2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
