import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い家の居間と、神棚（x=-3〜3, z=0〜11）。神棚 kamidana, 古い札 fuda2, 榊 sakaki, 脚立 kyatatsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706858");
  const wall = b.mat("#887a68");
  const ceil = b.mat("#2c2418");
  b.room("ks", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("kamidana", b.box("kamidana", [1.6, 0.5, 0.5], [-1.6, 2.0, 3], b.mat("#b09060")));
  b.register("fuda2", b.box("fuda2", [0.2, 0.4, 0.05], [2.6, 1.7, 5], b.mat("#f0e8d0")));
  b.register("sakaki", b.box("sakaki", [0.4, 0.6, 0.4], [-2.5, 0.95, 7.5], b.mat("#406030")));
  b.register("kyatatsu", b.box("kyatatsu", [0.6, 1.6, 0.6], [2.4, 0.8, 9], b.mat("#909090")));
  b.sign("ks-s", ["居間", "煤払い　十二月二十八日"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503c20", fg: "#fff0d0" });
  b.lamp("ks", [0, 2.5999999999999996, 3.3], "#ffe0a0", 0.09, 6, true);
  b.lamp("ks", [0, 2.5999999999999996, 7.699999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kami-onna", [1.6, 0, 8.8], { ...fig, cloth: "#e8e0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kami-onna2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
