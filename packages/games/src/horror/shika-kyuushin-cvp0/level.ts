import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 歯科医院の診療室（x=-3〜3, z=0〜10）。診療台 shinryo, 器具トレイ tray, レントゲン写真 rentogen, うがいの水 ugai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9ca8a8");
  const wall = b.mat("#d8e4e4");
  const ceil = b.mat("#e8f0f0");
  b.room("sk3", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#506060"), { locked: true, interactive: false });
  b.register("shinryo", b.box("shinryo", [0.8, 0.9, 1.8], [0, 0.45, 5], b.mat("#487890")));
  b.register("tray", b.box("tray", [0.5, 0.05, 0.3], [1.6, 1.0, 4], b.mat("#c8c8c8")));
  b.register("rentogen", b.box("rentogen", [0.8, 0.6, 0.05], [-2.95, 1.6, 6], b.mat("#e8f0ff")));
  b.register("ugai", b.cylinder("ugai", 0.2, 0.3, [-1.8, 0.9, 7.5], b.mat("#d0e0e8")));
  b.sign("sk3-s", ["定期検診　半年に一度", "歯は　大切に"], [0.8, 0.4], [0, 2.2, 9.9], Math.PI, { bg: "#d8f0f0", fg: "#206070" });
  b.lamp("sk3", [0, 2.4, 3], "#f4faff", 0.18, 6, true);
  b.lamp("sk3", [0, 2.4, 7], "#eef6ff", 0.16, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja2", [-1.5, 0, 8.5], { ...fig, cloth: "#a0b0b0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ishi", [0, 0, 9.0], { ...fig, cloth: "#d8e4e4", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
