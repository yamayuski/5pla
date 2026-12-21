import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 古民家の居間（x=-5〜5, z=0〜12）。囲炉裏 irori（register）、自在鉤 kagi（register）、鉄瓶 kettle（register）、
 * 床の間の掛け軸 scroll、出口 exit-door。人影 granny は囲炉裏の向こう、child は縁側。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a2a");
  const wall = b.mat("#8a7a5a");
  const ceil = b.mat("#3a2a1a");
  b.room("minka", [0, 0, 6], 10, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a3a2a"), { locked: true, interactive: false });
  b.register("irori", b.box("irori", [1.4, 0.15, 1.4], [0, 0.08, 6], b.mat("#3a3a3a")));
  b.register("kagi", b.cylinder("kagi", 2.4, 0.06, [0, 2.0, 6], b.mat("#2a2a2a")));
  b.register("kettle", b.cylinder("kettle", 0.3, 0.3, [0, 0.9, 6], b.mat("#1a1a1a")));
  b.sign("scroll", ["　無事　"], [0.6, 1.4], [0, 1.8, 11.94], Math.PI, { bg: "#e8dcc0", fg: "#222" });
  b.sign("rule", ["火の元　注意"], [1.0, 0.3], [-4.95, 1.8, 5], Math.PI / 2, { bg: "#f4f0d8", fg: "#c02020" });
  b.lamp("minka", [0, 1.0, 6], "#ff9040", 0.7, 7, true);
  b.lamp("minka", [0, 3.0, 2], "#ffd8a0", 0.2, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("granny", [0, 0, 8.4], { ...fig, cloth: "#6a5a4a", height: 0.85 }, false).rotation.y = Math.PI;
  b.figure("child", [4.4, 0, 8], { ...fig, cloth: "#a82a2a", height: 0.7 }, false).rotation.y = -Math.PI / 2;
  return {};
};
