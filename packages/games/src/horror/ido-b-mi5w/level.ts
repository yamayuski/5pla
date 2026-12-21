import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い民家の庭と井戸（x=-3〜3, z=0〜12）。井戸の蓋 futa, 釣瓶 tsurube, 縁石 ishi, 納屋 naya, 門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a44");
  const wall = b.mat("#2c3a28");
  const ceil = b.mat("#0e1810");
  b.room("id", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("futa", b.box("futa", [1.2, 0.1, 1.2], [0.0, 0.05, 6.0], b.mat("#5a5040")));
  b.register("tsurube", b.box("tsurube", [0.4, 0.5, 0.4], [-1.0, 0.25, 5.2], b.mat("#3a2a1a")));
  b.register("ishi", b.box("ishi", [0.8, 0.4, 0.8], [2.2, 0.2, 3.5], b.mat("#606058")));
  b.register("naya", b.box("naya", [1.4, 2.0, 0.1], [-2.2, 1.0, 9.8], b.mat("#4a3a28")));
  b.sign("id-s", ["庭", "井戸を　覗いては　いけない　祖父"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c3a28", fg: "#c0d8b0" });
  b.lamp("id", [0, 2.8, 3.5999999999999996], "#c0d8b0", 0.09, 6, true);
  b.lamp("id", [0, 2.8, 8.399999999999999], "#c0d8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("id-hito", [0.0, 0, 10.4], { ...fig, cloth: "#050805", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("id-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
