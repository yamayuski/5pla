import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病院屋上のヘリポート（x=-3〜3, z=0〜10）。吹き流し fukinagashi, Hマーク hmark, 搬入口 hannyu, 手すり tesuri, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383c44");
  const wall = b.mat("#484c54");
  const ceil = b.mat("#202428");
  b.room("hp", [0, 0, 5.0], 6, 10, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02030a"), { locked: true, interactive: false });
  b.register("fukinagashi", b.box("fukinagashi", [0.1, 2.0, 0.6], [-2.6, 1.0, 3], b.mat("#e06020")));
  b.register("hmark", b.box("hmark", [2.0, 0.04, 2.0], [0, 0.02, 5], b.mat("#e0e0e0")));
  b.register("hannyu", b.box("hannyu", [1.0, 2.0, 0.6], [2.4, 1.0, 2.5], b.mat("#505860")));
  b.register("tesuri", b.box("tesuri", [2.0, 1.0, 0.1], [-2.0, 0.5, 8.5], b.mat("#808890")));
  b.sign("hp-s", ["屋上", "ヘリ離着陸時　立入禁止　（夜間　着陸なし）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#202830", fg: "#e0f0ff" });
  b.lamp("hp", [0, 3.0, 3.0], "#c0d0f0", 0.09, 6, true);
  b.lamp("hp", [0, 3.0, 7.0], "#c0d0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hp-hito", [0.0, 0, 8.0], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hp-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
