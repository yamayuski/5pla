import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 送電鉄塔の足場（x=-4〜4, z=0〜12）。無線機 radio（register）、碍子 insulator（register）、はしご ladder（register）、
 * 点検表 checklist（register）、出口 exit-door。人影 partner は上の足場、cable は鉄塔の梁の陰。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5e66");
  const wall = b.mat("#1a1e28");
  const ceil = b.mat("#06080e");
  b.room("tower", [0, 0, 6.0], 8, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#8a8a30"), { locked: true, interactive: false });
  b.register("radio", b.box("radio", [0.4, 0.3, 0.2], [-3.5, 1.0, 3], b.mat("#202020")));
  b.register("insulator", b.cylinder("insulator", 0.25, 1.2, [3.5, 1.2, 6], b.mat("#c8d8d0")));
  b.register("ladder", b.box("ladder", [0.6, 2.8, 0.1], [0, 1.4, 11.5], b.mat("#8a8a8e")));
  b.register("checklist", b.box("checklist", [0.5, 0.7, 0.05], [-3.9, 1.4, 7], b.mat("#e8e4d0")));
  b.sign("warn", ["高電圧", "充電中"], [1.0, 0.6], [3.95, 2.2, 3], -Math.PI / 2, { bg: "#d02020", fg: "#fff" });
  b.lamp("tower", [0, 3.4, 4], "#c0c8ff", 0.25, 9, true);
  b.lamp("tower", [0, 3.4, 9], "#b8c0f8", 0.2, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("partner", [0, 0, 10.5], { ...fig, cloth: "#e0a020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cable", [3.5, 0, 9.5], { ...fig, cloth: "#080808", height: 1.3 }, false).rotation.y = Math.PI;
  return {};
};
