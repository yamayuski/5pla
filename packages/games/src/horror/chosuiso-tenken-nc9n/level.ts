import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * マンション屋上の貯水槽エリア（x=-5〜5, z=0〜14）。貯水槽 tank（register）、点検口 hatch（register）、
 * 配管盤 panel（register）、屋上の鉄扉 steel（register）、出口 exit-door。人影 resident は貯水槽の裏、
 * child は給水ポンプの陰。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a7e");
  const wall = b.mat("#2a2e38");
  const ceil = b.mat("#06080e");
  b.room("okujo", [0, 0, 7.0], 10, 14, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  b.register("tank", b.box("tank", [3.0, 2.4, 2.4], [0, 1.2, 9], b.mat("#9aa8b0")));
  b.register("hatch", b.box("hatch", [0.7, 0.1, 0.7], [0, 2.45, 9], b.mat("#3a3a3e")));
  b.register("panel", b.box("panel", [1.2, 1.4, 0.3], [-4.5, 0.7, 5], b.mat("#6a7a6a")));
  b.register("steel", b.box("steel", [1.0, 2.0, 0.15], [4.5, 1.0, 3], b.mat("#5a5a5e")));
  b.sign("floors", ["R階", "給水　立入禁止"], [1.2, 0.6], [4.95, 1.7, 7], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("okujo", [0, 3.2, 5], "#c0d0ff", 0.25, 9, true);
  b.lamp("okujo", [0, 3.2, 11], "#b0c4f0", 0.2, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("resident", [0, 0, 10.8], { ...fig, cloth: "#506070", height: 1.0 }, false).rotation.y = Math.PI;
  b.figure("child", [-3.5, 0, 7.5], { ...fig, cloth: "#c8a0a0", height: 0.65 }, false).rotation.y = -Math.PI / 2;
  return {};
};
