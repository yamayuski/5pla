import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 無人精米所の小屋（x=-3〜3, z=0〜10）。入口側にコイン精米機 mill、投入口 coin、排出口 outlet、米袋 bag、時計 clock。
 * 窓の外（田んぼの暗がり）に人影 out1〜out2、小屋の中の人影 worker（機械の裏）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a80");
  const wall = b.mat("#b8b8a8");
  const mach = b.mat("#6a8a6a");
  b.room("hut", [0, 0, 5], 6, 10, 2.6, { floor, wall, ceiling: b.mat("#8a8a7a") }, []);
  b.door("entrance", [-0.45, 0, 0.1], 0.9, 2.0, 0, b.mat("#6a6a60"), { locked: false, interactive: false });
  b.box("mill-body", [1.6, 2.0, 1.0], [0, 1.0, 8.5], mach);
  const mill = b.box("mill", [0.3, 0.3, 0.3], [0, 1.0, 7.9], mach, { collide: false });
  b.register("mill", mill);
  b.box("bag-stack", [0.8, 0.5, 0.6], [-2.2, 0.25, 6], b.mat("#d8c898"));
  b.sign("coin", ["精米機", "百円　三十キロ"], [0.6, 0.4], [-0.5, 1.5, 7.97], Math.PI, { bg: "#e8e0c8", fg: "#222" });
  b.sign("outlet", ["排出口"], [0.4, 0.2], [0.5, 0.9, 7.97], Math.PI, { bg: "#d8d8d0", fg: "#222" });
  b.sign("clock", ["午前　一時五十分"], [0.7, 0.25], [2.95, 2.0, 5], -Math.PI / 2, { bg: "#f4f0e0", fg: "#222" });
  b.sign("window", ["窓　（田んぼ）"], [1.2, 0.8], [-2.95, 1.6, 4], Math.PI / 2, { bg: "#0a0e18", fg: "#2a3040", glow: 0.25 });
  b.sign("rule", ["使用後は　床を掃除すること"], [1.4, 0.35], [0, 2.1, 0.12], 0, { bg: "#e8e0c8", fg: "#222" });

  b.lamp("hut", [0, 2.4, 3], "#fff0c8", 0.45, 8, true);
  b.lamp("hut", [0, 2.4, 7], "#fff0c8", 0.4, 6, true);

  const fig = { skin: "#b8b4ac", cloth: "#4a4a3a", hair: "#060606", eyes: "#000000", height: 1.0, longHair: true };
  const w = b.figure("worker", [0, 0, 9.3], { ...fig }, false);
  w.rotation.y = Math.PI;
  b.figure("out1", [-3.4, 0, 4], { ...fig }, false);
  b.figure("out2", [-3.4, 0, 6], { ...fig }, false);
  return {};
};
