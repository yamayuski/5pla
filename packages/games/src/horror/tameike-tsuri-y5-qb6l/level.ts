import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 農村のため池の堤（x=-5〜5, z=0〜18）。水門 suimon, 麦わら帽子 boushi, 小屋 goya, 案内板 annai2, 農道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a5a40");
  const wall = b.mat("#4a6a50");
  const ceil = b.mat("#0a2a10");
  b.room("tt", [0, 0, 9.0], 10, 18, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000100"), { locked: true, interactive: false });
  b.register("suimon", b.box("suimon", [1.6, 1.4, 0.6], [0, 0.7, 5], b.mat("#707870")));
  b.register("boushi", b.box("boushi", [0.6, 0.1, 0.6], [-2, 0.1, 10], b.mat("#d0b060")));
  b.register("goya", b.box("goya", [1.8, 2.0, 1.6], [4, 1.0, 8], b.mat("#6a5a40")));
  b.register("annai2", b.box("annai2", [0.8, 1.0, 0.1], [-4, 1.0, 3], b.mat("#a09050")));
  b.sign("tt-s", ["ため池", "危険　ため池　近づくな　（水深　三メートル）"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#c02020", fg: "#fff8f0" });
  b.lamp("tt", [0, 5.8, 5.3999999999999995], "#a0d0ff", 0.09, 6, true);
  b.lamp("tt", [0, 5.8, 12.6], "#a0d0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tt-hito", [0.0, 0, 16.4], { ...fig, cloth: "#04080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tt-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
