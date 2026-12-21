import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ワンルーム（x=-3〜3, z=0〜10）。梯子 ladder（register）、ロフト loft（高さ2.0の板）、クローゼット closet（register）、
 * ユニットバスの扉 bath（register）、出口 exit-door。人影 dangle はロフトの縁、visitor は玄関。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8b0a0");
  const wall = b.mat("#eee8dc");
  const ceil = b.mat("#f8f4ea");
  b.room("studio", [0, 0, 5], 6, 10, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#6a6a6a"), { locked: true, interactive: false });
  b.box("loft", [6, 0.15, 3.0], [0, 2.1, 8.5], b.mat("#9a8a6a"));
  b.register("ladder", b.box("ladder", [0.6, 2.1, 0.08], [1.8, 1.05, 6.9], b.mat("#c8c8c0")));
  b.register("closet", b.box("closet", [1.6, 2.0, 0.6], [-2.2, 1.0, 2.6], b.mat("#d8d0c0")));
  b.register("bath", b.box("bath", [0.9, 2.0, 0.06], [2.5, 1.0, 2.4], b.mat("#e8f0f0")));
  b.sign("note", ["内見メモ", "収納　ロフト　○"], [0.9, 0.5], [-2.95, 1.7, 5], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("studio", [0, 3.3, 3], "#fff8e8", 0.4, 8, true);
  b.lamp("studio", [0, 3.3, 7], "#fff8e8", 0.3, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dangle", [0, 0, 7.2], { ...fig, cloth: "#e8e0e8", height: 1.0 }, false).rotation.y = Math.PI;
  b.figure("visitor", [-1.2, 0, 1.2], { ...fig, cloth: "#2a2a30" }, false).rotation.y = 0;
  return {};
};
