import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の電柱沿いの高所作業車（x=-1.5〜1.5, z=0〜14）。電柱 pole, 変圧器 trans, バケット bucket, 工具袋 tool, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3c48");
  const wall = b.mat("#484a58");
  const ceil = b.mat("#12141c");
  b.room("dn", [0, 0, 7.0], 4, 14, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040408"), { locked: true, interactive: false });
  b.register("pole", b.box("pole", [0.4, 3.0, 0.4], [-1.4, 1.5, 3.5], b.mat("#807868")));
  b.register("trans", b.box("trans", [0.6, 0.7, 0.6], [1.4, 2.2, 6], b.mat("#707880")));
  b.register("bucket", b.box("bucket", [0.8, 0.8, 0.8], [-1.2, 0.4, 9.5], b.mat("#c0a030")));
  b.register("tool", b.box("tool", [0.4, 0.4, 0.2], [1.4, 0.2, 11], b.mat("#605040")));
  b.sign("dn-s", ["作業車の荷台", "作業　残り　二柱"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#202230", fg: "#d0d8ff" });
  b.lamp("dn", [0, 3.0, 4.2], "#c0c8ff", 0.09, 6, true);
  b.lamp("dn", [0, 3.0, 9.799999999999999], "#c0c8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("denchu-hito", [1.0, 0, 11.4], { ...fig, cloth: "#0c0e18", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("denchu-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
