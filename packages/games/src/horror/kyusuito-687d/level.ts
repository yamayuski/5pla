import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 給水塔の内部点検通路。塔脚の機械室（z=0〜5）→ 細い階段室（z=5〜17）→ タンク点検室（z=17〜23）。
 * level（水位計）、hatch-sign（タンク点検口）、人影 swimmer（タンク内）、pump-sign。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const conc = b.mat("#7c7e7c");
  const dark = b.mat("#4a4e50");
  const ceil = b.mat("#5a5e5e");
  const wet = b.mat("#3a5058");
  const rust = b.mat("#6a4a3a");
  const plain = { floor: conc, wall: conc, ceiling: ceil };

  b.room("machine", [0, 0, 2.5], 5, 5, 3, plain, ["n"]);
  b.wallWithGap("m-n", "x", [0, 0, 5], 5, 3, [0, 1.0, 2.1], conc);
  b.room("stair", [0, 0, 11], 2.4, 12, 3, { floor: dark, wall: conc, ceiling: ceil }, ["n", "s"]);
  b.wallWithGap("s-n", "x", [0, 0, 17], 2.4, 3, [0, 0.9, 2.0], conc);
  b.door("hatch", [-0.45, 0, 17], 0.9, 2.0, 0, rust, { locked: true, interactive: false });
  b.room("tank", [0, 0, 20], 6, 6, 3, { floor: wet, wall: wet, ceiling: ceil }, ["s"]);
  b.box("pump", [1.6, 1.1, 1.0], [-1.5, 0.55, 1.5], rust);
  b.cylinder("pipe", 3, 0.4, [1.8, 1.5, 3.5], dark);

  b.sign("pump-sign", ["揚水ポンプ　運転中", "異常なし"], [0.9, 0.4], [-1.5, 1.7, 2.02], 0, { bg: "#1c3a1c", fg: "#9fff9f" });
  b.sign("level", ["水位計", "６２％"], [0.8, 0.5], [-1.15, 1.5, 7], Math.PI / 2, { bg: "#0c1c24", fg: "#7fd8ff", glow: 0.6 });
  b.sign("hatch-sign", ["タンク点検口", "立入禁止　単独作業禁止"], [0.8, 0.35], [0, 2.3, 16.9], Math.PI, { bg: "#e8c840", fg: "#111" });
  b.sign("note", ["点検簿", "本日　点検者　一名"], [0.6, 0.4], [1.15, 1.5, 4], -Math.PI / 2, { bg: "#e8e4d8", fg: "#222" });

  b.lamp("machine", [0, 2.8, 2.5], "#d8e0c8", 0.5, 7, true);
  b.lamp("stair", [0, 2.8, 8], "#d8e0c8", 0.45, 6, true);
  b.lamp("stair", [0, 2.8, 14], "#d8e0c8", 0.45, 6, true);
  b.lamp("tank", [0, 2.8, 20], "#a0d8e8", 0.5, 7, true).light.setEnabled(false);

  const fig = { skin: "#aeb8b4", cloth: "#2a3a40", hair: "#06080a", eyes: "#000000", height: 1.0 };
  const sw = b.figure("swimmer", [0, 0, 20.5], { ...fig, longHair: true }, false);
  sw.rotation.y = Math.PI;
  return {};
};
