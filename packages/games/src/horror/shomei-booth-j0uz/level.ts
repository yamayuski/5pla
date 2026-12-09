import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 駅前の屋内通路（x=-3〜3, z=0〜14）。証明写真ボックス booth（奥 z=11）、写真排出口 slot、
 * 料金表示 price、出口 exit-door。人影 shade はボックスのカーテンの奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9690");
  const wall = b.mat("#d0ccc0");
  const ceil = b.mat("#e0ddd4");
  b.room("hall", [0, 0, 7], 6, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a6a7a"), { locked: true, interactive: false });
  b.register("booth", b.box("booth", [1.4, 2.2, 1.4], [0, 1.1, 12.2], b.mat("#e8e8ec")));
  b.box("curtain", [1.0, 1.5, 0.05], [0, 1.3, 11.45], b.mat("#2a2a60"), { collide: false });
  b.register("slot", b.box("slot", [0.5, 0.3, 0.2], [0.9, 1.0, 11.5], b.mat("#444444"), { collide: false }));
  b.sign("price", ["証明写真　800円", "4枚綴り　お取りください"], [1.0, 0.4], [0, 2.0, 11.45], Math.PI, { bg: "#f8f8f0", fg: "#222", glow: 0.4 });
  b.sign("closed", ["この機械は故障中です"], [1.0, 0.25], [2.95, 1.4, 6], -Math.PI / 2, { bg: "#f4e060", fg: "#a00" });
  b.lamp("hall", [0, 2.6, 5], "#f0f4ff", 0.5, 8, true);
  b.lamp("hall", [0, 2.6, 10], "#f0f4ff", 0.5, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shade", [0, 0, 12.0], { ...fig, cloth: "#101018" }, false).rotation.y = Math.PI;
  return {};
};
