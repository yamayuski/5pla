import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山里の神楽殿（x=-3〜3, z=0〜12）。太鼓 taiko, 面 omen, 幕 maku, 録音機 rokuon, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a4c38");
  const wall = b.mat("#8a5c46");
  const ceil = b.mat("#301c12");
  b.room("kgr", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0604"), { locked: true, interactive: false });
  b.register("taiko", b.box("taiko", [0.8, 0.8, 0.8], [-2.0, 0.4, 3.5], b.mat("#a05030")));
  b.register("omen", b.box("omen", [0.4, 0.5, 0.1], [2.9, 1.6, 5], b.mat("#e8e0d0")));
  b.register("maku", b.box("maku", [2.0, 2.2, 0.1], [0, 1.1, 10.2], b.mat("#802020")));
  b.register("rokuon", b.box("rokuon", [0.4, 0.2, 0.3], [-2.5, 0.9, 7.5], b.mat("#303030")));
  b.sign("kgr-s", ["神楽殿", "神楽　稽古　前夜"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#582c20", fg: "#ffe8d0" });
  b.lamp("kgr", [0, 3.1999999999999997, 3.5999999999999996], "#ffc880", 0.09, 6, true);
  b.lamp("kgr", [0, 3.1999999999999997, 8.399999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kagura-hito", [-1.6, 0, 9.2], { ...fig, cloth: "#100808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kagura-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
