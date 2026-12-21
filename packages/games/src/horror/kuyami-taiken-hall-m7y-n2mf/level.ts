import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 完全暗闇の体験施設（x=-3〜3, z=0〜14）。手すりロープ rope, 手触りの壁 kabe, 鈴 suzu, 案内の椅子 isu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303030");
  const wall = b.mat("#383838");
  const ceil = b.mat("#101010");
  b.room("ky", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("rope", b.box("rope", [0.05, 0.05, 3.0], [-1.5, 1.0, 3], b.mat("#c0a060")));
  b.register("kabe", b.box("kabe", [0.1, 2.0, 2.0], [2.9, 1.0, 6], b.mat("#605040")));
  b.register("suzu", b.box("suzu", [0.1, 0.1, 0.1], [0, 1.6, 9], b.mat("#d0c060")));
  b.register("isu", b.box("isu", [0.4, 0.5, 0.4], [-2.2, 0.25, 10], b.mat("#504030")));
  b.sign("ky-s", ["暗闇", "暗闇体験　所要　約五分"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#202020", fg: "#b0b0ff" });
  b.lamp("ky", [0, 2.8, 4.2], "#c0c0ff", 0.09, 6, true);
  b.lamp("ky", [0, 2.8, 9.799999999999999], "#c0c0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ky-hito", [-0.5, 0, 12.0], { ...fig, cloth: "#000000", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ky-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
