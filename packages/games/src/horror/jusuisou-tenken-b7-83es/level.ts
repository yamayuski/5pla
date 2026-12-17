import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンション地下の受水槽室（x=-2〜2, z=0〜10）。水槽 suisou, 点検蓋 futa, 配管 haikan, 水位計 suii, 機械室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7a7a");
  const wall = b.mat("#7a8a8a");
  const ceil = b.mat("#2a3a3a");
  b.room("js", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020303"), { locked: true, interactive: false });
  b.register("suisou", b.box("suisou", [2.4, 1.6, 2.4], [-0.5, 0.8, 5], b.mat("#8a9aa0")));
  b.register("futa", b.box("futa", [0.6, 0.1, 0.6], [-0.5, 1.65, 5], b.mat("#505a5a")));
  b.register("haikan", b.box("haikan", [0.2, 2.0, 0.2], [1.8, 1.0, 3], b.mat("#608090")));
  b.register("suii", b.box("suii", [0.3, 0.4, 0.1], [-1.9, 1.4, 7.5], b.mat("#e0e0d0")));
  b.sign("js-s", ["受水槽室", "点検記録　（蓋の開閉は　二名以上で）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2060a0", fg: "#f0f8ff" });
  b.lamp("js", [0, 2.4, 3.0], "#c0f0f0", 0.09, 6, true);
  b.lamp("js", [0, 2.4, 7.0], "#c0f0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("js-hito", [0.0, 0, 8.6], { ...fig, cloth: "#040a0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("js-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
