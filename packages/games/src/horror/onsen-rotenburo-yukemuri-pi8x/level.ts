import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の露天風呂（x=-4〜4, z=0〜14）。湯舟 yubune、手桶 oke、岩の縁 iwa、脱衣所の戸 datsui、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a50");
  const wall = b.mat("#6a7a70");
  const ceil = b.mat("#243028");
  b.room("on", [0, 0, 7.0], 8, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080c0a"), { locked: true, interactive: false });
  b.register("yubune", b.box("yubune", [3.0, 0.3, 3.0], [1.5, 0.1, 6], b.mat("#a0d8e0")));
  b.register("oke", b.box("oke", [0.4, 0.2, 0.4], [-3.2, 0.1, 3], b.mat("#c0a070")));
  b.register("iwa", b.box("iwa", [1.4, 0.8, 1.0], [-3.0, 0.4, 8], b.mat("#58605a")));
  b.register("datsui", b.box("datsui", [1.0, 2.0, 0.1], [-3.0, 1.0, 12], b.mat("#806040")));
  b.sign("on-s", ["露天風呂", "湯加減　四十二度"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#406860", fg: "#ffffff" });
  b.lamp("on", [0, 3.8, 4.2], "#c8f0ff", 0.09, 6, true);
  b.lamp("on", [0, 3.8, 9.799999999999999], "#c8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("onna", [1.0, 0, 9.6], { ...fig, cloth: "#e8e8e8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("onna2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
