import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 産院の廊下と新生児室の窓前（x=-2〜2, z=0〜12）。ガラス窓 garasu, 面会札 menkai, ベビーベッド bed, 手洗い台 arai, 病棟扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0b0a8");
  const wall = b.mat("#808078");
  const ceil = b.mat("#060808");
  b.room("nr", [0, 0, 6.0], 4, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000202"), { locked: true, interactive: false });
  b.register("garasu", b.box("garasu", [3.0, 1.2, 0.1], [0.0, 1.4, 3.2], b.mat("#203038")));
  b.register("menkai", b.box("menkai", [0.8, 0.5, 0.1], [-1.8, 1.5, 5.0], b.mat("#e0e0e0")));
  b.register("bed", b.box("bed", [1.0, 0.6, 0.6], [1.5, 0.3, 7.0], b.mat("#e8d8e0")));
  b.register("arai", b.box("arai", [0.8, 0.9, 0.6], [-1.6, 0.45, 9.0], b.mat("#a0a8a8")));
  b.sign("nr-s", ["新生児室", "面会時間　終了"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#060808", fg: "#e8f0e8" });
  b.lamp("nr", [0, 2.5999999999999996, 3.5999999999999996], "#e8f0e8", 0.09, 6, true);
  b.lamp("nr", [0, 2.5999999999999996, 8.399999999999999], "#e8f0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nr-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020303", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nr-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
