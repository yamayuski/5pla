import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 釣り堀（x=-6〜6, z=0〜16）。池 pond（isPickable=false）、釣り座 seat-0〜2、竿 rod（register）、バケツ bucket（register）、
 * 受付小屋の壁 hut、出口 exit-door。人影 angler は対岸、diver は池の中央。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a5a");
  const wall = b.mat("#4a5a4a");
  const ceil = b.mat("#14181a");
  b.room("pondside", [0, 0, 8], 12, 16, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a4a3a"), { locked: true, interactive: false });
  const pond = b.box("pond", [8, 0.05, 9], [0, 0.04, 9.5], b.mat("#0a1a24"));
  pond.isPickable = false;
  for (let i = 0; i < 3; i++) {
    b.box("seat-" + i, [1.0, 0.4, 0.8], [-3 + i * 3, 0.2, 3.2], b.mat("#8a7a5a"));
  }
  b.register("rod", b.cylinder("rod", 1.6, 0.04, [0, 0.9, 3.8], b.mat("#2a2a2a")));
  b.register("bucket", b.cylinder("bucket", 0.4, 0.3, [1.6, 0.2, 3.2], b.mat("#2a6a9a")));
  b.sign("rule", ["釣果は 持ち帰り自由", "夜間 二十四時まで"], [1.4, 0.5], [-5.95, 1.8, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("pondside", [-3, 3.2, 4], "#ffe8c0", 0.4, 9, true);
  b.lamp("pondside", [3, 3.2, 12], "#ffe8c0", 0.3, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("angler", [0, 0, 14.5], { ...fig, cloth: "#3a4a3a" }, false).rotation.y = Math.PI;
  b.figure("diver", [0, 0, 9.5], { ...fig, skin: "#a8b0b0", cloth: "#10202a" }, false).rotation.y = Math.PI;
  return {};
};
