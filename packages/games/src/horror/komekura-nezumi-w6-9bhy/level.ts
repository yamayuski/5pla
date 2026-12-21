import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 農協の米倉庫（x=-3.5〜3.5, z=0〜13）。米俵 tawara, 計量台 keiryo, 籾摺り機 momi, 事務所の窓 mado, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605038");
  const wall = b.mat("#706048");
  const ceil = b.mat("#302818");
  b.room("km", [0, 0, 6.5], 7, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("tawara", b.box("tawara", [2.4, 1.6, 1.4], [-2.2, 0.8, 3.5], b.mat("#c0a060")));
  b.register("keiryo", b.box("keiryo", [1.0, 0.2, 1.0], [2.4, 0.1, 5.5], b.mat("#808080")));
  b.register("momi", b.box("momi", [1.0, 1.6, 0.8], [-2.4, 0.8, 9], b.mat("#506040")));
  b.register("mado", b.box("mado", [1.0, 0.8, 0.05], [3.3, 1.4, 11], b.mat("#303830")));
  b.sign("km-s", ["米倉庫", "出荷分　三百俵　（数量　再確認）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#403828", fg: "#fff0c8" });
  b.lamp("km", [0, 3.1999999999999997, 3.9], "#f0d898", 0.09, 6, true);
  b.lamp("km", [0, 3.1999999999999997, 9.1], "#f0d898", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("km-hito", [0.0, 0, 11.6], { ...fig, cloth: "#0a0804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("km-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
