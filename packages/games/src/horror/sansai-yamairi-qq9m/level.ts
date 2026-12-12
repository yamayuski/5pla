import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山小屋の休憩所（x=-3〜3, z=0〜11）。山菜籠 kago2, 地図 chizu2, ナタ nata, 囲炉裏 irori2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#485040");
  const wall = b.mat("#586050");
  const ceil = b.mat("#242c1c");
  b.room("sy", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a06"), { locked: true, interactive: false });
  b.register("kago2", b.box("kago2", [0.5, 0.5, 0.4], [-2.4, 0.25, 3], b.mat("#806840")));
  b.register("chizu2", b.box("chizu2", [0.9, 0.7, 0.05], [2.8, 1.5, 4.5], b.mat("#d8d0a8")));
  b.register("nata", b.box("nata", [0.1, 0.5, 0.1], [-2.7, 1.2, 7], b.mat("#707070")));
  b.register("irori2", b.box("irori2", [1.0, 0.3, 1.0], [1.8, 0.15, 8.5], b.mat("#3a2c20")));
  b.sign("sy-s", ["山小屋", "霧　視界　十メートル"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#384830", fg: "#f0ffe0" });
  b.lamp("sy", [0, 2.5, 3.3], "#d0e8b0", 0.09, 6, true);
  b.lamp("sy", [0, 2.5, 7.699999999999999], "#d0e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kiri-hito", [1.5, 0, 8.4], { ...fig, cloth: "#c0c8c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kiri-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
