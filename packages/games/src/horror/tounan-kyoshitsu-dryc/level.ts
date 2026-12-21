import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 茶道教室の水屋と茶室（x=-3〜3, z=0〜10）。釜 kama、茶碗 chawan、茶筅 chasen、床の間の花 hana、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706040");
  const wall = b.mat("#907c54");
  const ceil = b.mat("#4c4028");
  b.room("tn", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#18120a"), { locked: true, interactive: false });
  b.register("kama", b.box("kama", [0.7, 0.6, 0.7], [-2.0, 0.3, 3.5], b.mat("#303030")));
  b.register("chawan", b.box("chawan", [0.3, 0.2, 0.3], [0.5, 0.9, 4], b.mat("#a08060")));
  b.register("chasen", b.box("chasen", [0.1, 0.2, 0.1], [1.0, 0.9, 4], b.mat("#c0a060")));
  b.register("hana", b.box("hana", [0.3, 0.6, 0.3], [2.5, 0.3, 8], b.mat("#e0e0d0")));
  b.sign("tn-s", ["茶室", "お稽古　夜の部"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#608050", fg: "#ffffff" });
  b.lamp("tn", [0, 2.4, 3.0], "#e0d0a0", 0.09, 6, true);
  b.lamp("tn", [0, 2.4, 7.0], "#e0d0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ofuji", [0.8, 0, 8.4], { ...fig, cloth: "#503040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ofuji2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
