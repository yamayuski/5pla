import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 縫製工場の作業フロア（x=-6〜6, z=0〜18）。ミシン mishin, 裁断台 saidan, ボビン棚 bobin, 検品台 kenpin, 搬入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a70");
  const wall = b.mat("#8a8a80");
  const ceil = b.mat("#3a3a30");
  b.room("hs", [0, 0, 9.0], 12, 18, 4.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 4.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("mishin", b.box("mishin", [1.0, 0.9, 0.6], [-3, 0.45, 5], b.mat("#506070")));
  b.register("saidan", b.box("saidan", [2.4, 0.9, 1.2], [2, 0.45, 8], b.mat("#a09070")));
  b.register("bobin", b.box("bobin", [0.4, 1.8, 1.6], [-5, 0.9, 11], b.mat("#8a6a4a")));
  b.register("kenpin", b.box("kenpin", [1.6, 0.9, 0.8], [3, 0.45, 13], b.mat("#c0c0b8")));
  b.sign("hs-s", ["縫製工場", "納期厳守　本日中　あと一着"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#a02020", fg: "#fff8e0" });
  b.lamp("hs", [0, 4.3, 5.3999999999999995], "#f0f0c0", 0.09, 6, true);
  b.lamp("hs", [0, 4.3, 12.6], "#f0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hs-hito", [0.0, 0, 16.6], { ...fig, cloth: "#07070a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hs-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
