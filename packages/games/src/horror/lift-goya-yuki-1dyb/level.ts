import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** スキー場のリフト小屋（x=-3〜3, z=0〜10）。制御盤 panel2、無線機 radio、椅子の窓 chairs、ストーブ stove、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#504840");
  const wall = b.mat("#a09888");
  const ceil = b.mat("#807868");
  b.room("lf", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#383028"), { locked: true, interactive: false });
  b.register("panel2", b.box("panel2", [1.0, 1.0, 0.2], [-2.8, 1.2, 4], b.mat("#505860")));
  b.register("radio", b.box("radio", [0.4, 0.3, 0.3], [2.5, 0.95, 5], b.mat("#303030")));
  b.register("chairs", b.box("chairs", [2.0, 1.2, 0.05], [0, 1.5, 9.9], b.mat("#a8c0d0")));
  b.register("stove", b.cylinder("stove", 0.35, 0.9, [2.4, 0.45, 8], b.mat("#383838")));
  b.sign("lift-s", ["第三リフト", "運転停止中"], [0.8, 0.4], [-2.95, 2.0, 7], Math.PI / 2, { bg: "#080c10", fg: "#ff6050" });
  b.lamp("lf", [0, 2.5, 3.5], "#ffe0b0", 0.2, 7, true);
  b.lamp("lf", [0, 2.5, 7.5], "#ffd8a0", 0.18, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rider", [0.0, 0, 9.0], { ...fig, cloth: "#c8d0e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("snowman", [0, 0, 9.4], { ...fig, cloth: "#e8f0f8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
