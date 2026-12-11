import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧鉄道トンネル（x=-2〜2, z=0〜16）。壁の照明 shomei、枕木 makura、避難所の扉 hinan、距離標 kyori、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a44");
  const wall = b.mat("#6a6a62");
  const ceil = b.mat("#2a2a24");
  b.room("tn", [0, 0, 8.0], 4, 16, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("shomei", b.box("shomei", [0.3, 0.3, 0.2], [-1.9, 2.2, 3], b.mat("#e0d080")));
  b.register("makura", b.box("makura", [1.6, 0.1, 0.4], [0, 0.05, 6], b.mat("#403020")));
  b.register("hinan", b.box("hinan", [0.1, 1.8, 0.8], [1.95, 0.9, 9], b.mat("#706850")));
  b.register("kyori", b.box("kyori", [0.4, 0.4, 0.05], [-1.9, 1.4, 12], b.mat("#e0e0d0")));
  b.sign("tn-s", ["旧トンネル", "出口まで　六百メートル"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#706850", fg: "#f0e8c0" });
  b.lamp("tn", [0, 3.1999999999999997, 4.8], "#ffe8a0", 0.09, 6, true);
  b.lamp("tn", [0, 3.1999999999999997, 11.2], "#ffe8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("roufu", [0.0, 0, 13.4], { ...fig, cloth: "#383428", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("roufu2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
