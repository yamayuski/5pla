import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古いアパートの脱衣所と浴室前（x=-2〜2, z=0〜8）。体重計 taiju, 洗濯機 sentaku, 洗面台 senmen, 浴室の扉 yokushitsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8b0a8");
  const wall = b.mat("#b8c0b8");
  const ceil = b.mat("#808880");
  b.room("tj", [0, 0, 4.0], 4, 8, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060806"), { locked: true, interactive: false });
  b.register("taiju", b.box("taiju", [0.5, 0.08, 0.5], [0, 0.04, 3], b.mat("#e0e0e0")));
  b.register("sentaku", b.box("sentaku", [0.6, 0.9, 0.6], [-1.5, 0.45, 1.5], b.mat("#e8e8e8")));
  b.register("senmen", b.box("senmen", [0.8, 0.9, 0.4], [1.4, 0.45, 5], b.mat("#d8d8d0")));
  b.register("yokushitsu", b.box("yokushitsu", [0.8, 2.0, 0.05], [0, 1.0, 7.9], b.mat("#b0c0c8")));
  b.sign("tj-s", ["脱衣所", "体重計　（針が　ゆれています）"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#788078", fg: "#f0fff0" });
  b.lamp("tj", [0, 2.1999999999999997, 2.4], "#f0fff4", 0.09, 6, true);
  b.lamp("tj", [0, 2.1999999999999997, 5.6], "#f0fff4", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tj-hito", [0.0, 0, 6.2], { ...fig, cloth: "#0c100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tj-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
