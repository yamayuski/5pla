import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 銀行の貸金庫室（x=-3〜3, z=0〜12）。金庫の壁 kinko, 鍵束 kagi, 台帳 daichou, 閲覧ブース booth2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a70");
  const wall = b.mat("#4a4a50");
  const ceil = b.mat("#3a3a40");
  b.room("kn", [0, 0, 6.0], 5, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040406"), { locked: true, interactive: false });
  b.register("kinko", b.box("kinko", [0.6, 2.0, 2.4], [-2.2, 1.0, 4], b.mat("#5a5a60")));
  b.register("kagi", b.box("kagi", [0.3, 0.1, 0.3], [2.0, 0.95, 5], b.mat("#d0b040")));
  b.register("daichou", b.box("daichou", [0.5, 0.1, 0.4], [-2.0, 0.9, 8], b.mat("#3a2a20")));
  b.register("booth2", b.box("booth2", [1.0, 1.8, 1.0], [2.0, 0.9, 8.5], b.mat("#4a4a5a")));
  b.sign("kn-s", ["貸金庫室", "立会人　二名以上"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a4a5a", fg: "#e0e0e0" });
  b.lamp("kn", [0, 2.8, 3.5999999999999996], "#c8d0e0", 0.09, 6, true);
  b.lamp("kn", [0, 2.8, 8.399999999999999], "#c8d0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku7", [1.4, 0, 9.8], { ...fig, cloth: "#2a2a30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku8", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
