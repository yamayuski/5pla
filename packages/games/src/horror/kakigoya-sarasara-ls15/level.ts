import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海辺の牡蠣の作業小屋（x=-3〜3, z=0〜11）。剥き台 mukidai, 殻の山 kara, 氷の箱 koori, 出荷伝票 denpyo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506066");
  const wall = b.mat("#687a80");
  const ceil = b.mat("#242c30");
  b.room("kk", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a0c"), { locked: true, interactive: false });
  b.register("mukidai", b.box("mukidai", [1.4, 0.9, 0.7], [-2.0, 0.45, 3], b.mat("#708088")));
  b.register("kara", b.box("kara", [1.2, 0.7, 1.2], [2.4, 0.35, 5], b.mat("#a0a090")));
  b.register("koori", b.box("koori", [1.0, 0.6, 0.8], [-2.3, 0.3, 7.5], b.mat("#c8e0e8")));
  b.register("denpyo", b.box("denpyo", [0.4, 0.05, 0.3], [2.5, 0.95, 9], b.mat("#e0d8c0")));
  b.sign("kk-s", ["作業小屋", "本日出荷　三百個"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#305058", fg: "#e8fcff" });
  b.lamp("kk", [0, 2.4, 3.3], "#c0e8f0", 0.09, 6, true);
  b.lamp("kk", [0, 2.4, 7.699999999999999], "#c0e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaki-ama", [1.6, 0, 8.8], { ...fig, cloth: "#1c2830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaki-ama2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
