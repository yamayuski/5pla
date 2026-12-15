import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の離れの座敷（x=-3〜3, z=0〜13）。布団 futon, 掛け軸 kakejiku, 行灯 andon, 襖 fusuma, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a58");
  const wall = b.mat("#b8a478");
  const ceil = b.mat("#4a3a28");
  b.room("tm", [0, 0, 6.5], 6, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040302"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [1.2, 0.2, 2.0], [0, 0.1, 3.5], b.mat("#e8e0d0")));
  b.register("kakejiku", b.box("kakejiku", [0.6, 1.4, 0.05], [-2.8, 1.6, 6], b.mat("#d8c8a0")));
  b.register("andon", b.box("andon", [0.4, 0.8, 0.4], [2.4, 0.4, 5], b.mat("#c09040")));
  b.register("fusuma", b.box("fusuma", [1.6, 2.0, 0.1], [0, 1.0, 9], b.mat("#c8b890")));
  b.sign("tm-s", ["座敷", "お静かに　お休みください"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#503820", fg: "#ffe8b8" });
  b.lamp("tm", [0, 2.5999999999999996, 3.9], "#ffd890", 0.09, 6, true);
  b.lamp("tm", [0, 2.5999999999999996, 9.1], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tm-hito", [0.0, 0, 11.4], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tm-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
