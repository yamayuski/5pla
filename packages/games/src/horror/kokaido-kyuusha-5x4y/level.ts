import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公会堂の舞台袖（x=-3〜3, z=0〜13）。緞帳スイッチ switch2, プロンプター席 prompt, 譜面台 fumen, 楽屋の鏡 kagami, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#583030");
  const wall = b.mat("#784848");
  const ceil = b.mat("#281414");
  b.room("kk", [0, 0, 6.5], 6, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080404"), { locked: true, interactive: false });
  b.register("switch2", b.box("switch2", [0.4, 0.6, 0.2], [-2.7, 1.2, 3], b.mat("#404040")));
  b.register("prompt", b.box("prompt", [0.8, 0.9, 0.6], [2.4, 0.45, 4.5], b.mat("#303030")));
  b.register("fumen", b.box("fumen", [0.5, 1.2, 0.4], [-2.5, 0.6, 7.5], b.mat("#202020")));
  b.register("kagami", b.box("kagami", [0.9, 1.4, 0.1], [2.8, 1.4, 9], b.mat("#c0c8d0")));
  b.sign("kk-s", ["舞台袖", "本日　最終リハ"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#401818", fg: "#f8e0b0" });
  b.lamp("kk", [0, 3.4, 3.9], "#f0c080", 0.09, 6, true);
  b.lamp("kk", [0, 3.4, 9.1], "#f0c080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kouen-kyaku", [1.6, 0, 11], { ...fig, cloth: "#181010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kouen-kyaku2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
