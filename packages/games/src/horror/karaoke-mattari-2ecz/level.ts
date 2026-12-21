import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** カラオケ店の廊下（x=-3〜3, z=0〜12）。モニター monitor, マイク mike, 送信機 denmoku, 受付 uketsuke, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#402840");
  const wall = b.mat("#583858");
  const ceil = b.mat("#1c1020");
  b.room("kr", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#08040a"), { locked: true, interactive: false });
  b.register("monitor", b.box("monitor", [1.0, 0.6, 0.1], [-2.8, 1.6, 3], b.mat("#101018")));
  b.register("mike", b.box("mike", [0.1, 0.3, 0.1], [2.5, 0.9, 4.5], b.mat("#303030")));
  b.register("denmoku", b.box("denmoku", [0.4, 0.1, 0.3], [-2.5, 0.9, 7], b.mat("#a0a0b0")));
  b.register("uketsuke", b.box("uketsuke", [1.2, 1.0, 0.5], [2.3, 0.5, 9], b.mat("#604050")));
  b.sign("kr-s", ["カラオケ", "全室　退室済み"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a02080", fg: "#ffe0f8" });
  b.lamp("kr", [0, 2.5, 3.5999999999999996], "#ff80d0", 0.09, 6, true);
  b.lamp("kr", [0, 2.5, 8.399999999999999], "#ff80d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("utau", [-1.7, 0, 9.4], { ...fig, cloth: "#503050", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("utau2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
