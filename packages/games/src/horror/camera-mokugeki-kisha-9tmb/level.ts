import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃病院の取材ルート（x=-2〜2, z=0〜14）。三脚 tripod、ファインダー view、廃棄された担架 tanka、非常口標識 hijou、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a3a");
  const wall = b.mat("#4a5c4a");
  const ceil = b.mat("#1e2a1e");
  b.room("cm", [0, 0, 7.0], 4, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a06"), { locked: true, interactive: false });
  b.register("tripod", b.box("tripod", [0.2, 1.2, 0.2], [-1.4, 0.6, 3], b.mat("#202020")));
  b.register("view", b.box("view", [0.5, 0.4, 0.1], [1.5, 1.2, 4.5], b.mat("#101810")));
  b.register("tanka", b.box("tanka", [0.6, 0.3, 1.8], [-1.4, 0.15, 7], b.mat("#506050")));
  b.register("hijou", b.box("hijou", [0.6, 0.3, 0.05], [1.9, 2.2, 9], b.mat("#20c060")));
  b.sign("cm-s", ["取材", "REC　　撮影中"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#c02020", fg: "#ffffff" });
  b.lamp("cm", [0, 2.5999999999999996, 4.2], "#a0ffa0", 0.09, 6, true);
  b.lamp("cm", [0, 2.5999999999999996, 9.799999999999999], "#a0ffa0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsuma", [1.0, 0, 11.0], { ...fig, cloth: "#a0b0a0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tsuma2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
