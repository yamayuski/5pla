import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 図書館の閉架書庫（x=-3〜3, z=0〜11）。返却ポスト post、書棚 stack、貸出機 kiosk、閲覧席 desk3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4038");
  const wall = b.mat("#8a8070");
  const ceil = b.mat("#706858");
  b.room("lib", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#403428"), { locked: true, interactive: false });
  b.register("post", b.box("post", [0.7, 1.0, 0.6], [-2.5, 0.5, 3], b.mat("#304860")));
  b.register("stack", b.box("stack", [0.5, 2.2, 3.0], [2.6, 1.1, 6], b.mat("#503828")));
  b.register("kiosk", b.box("kiosk", [0.6, 1.2, 0.5], [-2.5, 0.6, 8], b.mat("#586068")));
  b.register("desk3", b.box("desk3", [1.4, 0.8, 0.8], [0, 0.4, 9.5], b.mat("#6a5030")));
  b.sign("due", ["返却期限", "昨日"], [0.8, 0.4], [0, 2.2, 10.9], Math.PI, { bg: "#181008", fg: "#ffd890" });
  b.lamp("lib", [0, 2.6, 3.5], "#ffe8b0", 0.2, 7, true);
  b.lamp("lib", [0, 2.6, 8], "#ffd890", 0.18, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("reader", [0, 0, 8.6], { ...fig, cloth: "#383028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shelf", [0, 0, 10.4], { ...fig, cloth: "#201810", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
