import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 炭鉱の坑口詰所（x=-2.5〜2.5, z=0〜11）。入坑札の掛け板 fudaita、安全灯 lamp7、トロッコ torokko、坑道の暗がり kodo、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383430");
  const wall = b.mat("#4c4844");
  const ceil = b.mat("#2c2824");
  b.room("tn", [0, 0, 5.5], 5, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#100e0c"), { locked: true, interactive: false });
  b.register("fudaita", b.box("fudaita", [1.4, 1.0, 0.1], [-2.4, 1.5, 4], b.mat("#503820")));
  b.register("lamp7", b.cylinder("lamp7", 0.1, 0.3, [0.6, 0.95, 3.5], b.mat("#c0a040")));
  b.register("torokko", b.box("torokko", [1.0, 0.7, 1.6], [1.4, 0.35, 7], b.mat("#403830")));
  b.register("kodo", b.box("kodo", [1.8, 2.0, 0.05], [0, 1.0, 10.85], b.mat("#040404")));
  b.sign("tk2-s", ["入坑　出坑", "必ず札を返すこと"], [0.8, 0.4], [0, 2.2, 10.9], Math.PI, { bg: "#c0a030", fg: "#201808" });
  b.lamp("tn", [0, 2.3, 3], "#d8b878", 0.1, 5, true);
  b.lamp("tn", [0, 2.3, 8], "#c8a868", 0.07, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kofu", [-1.6, 0, 9.4], { ...fig, cloth: "#181410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kofu2", [0, 0, 10.2], { ...fig, cloth: "#080604", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
