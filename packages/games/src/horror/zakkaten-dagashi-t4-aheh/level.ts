import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな駄菓子屋（x=-2〜2, z=0〜9）。くじ箱 kuji, 菓子棚 kashi, ラムネ冷蔵庫 ramune, 帳場 chouba, 裏口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0a070");
  const wall = b.mat("#7a5a38");
  const ceil = b.mat("#8a6a48");
  b.room("dg", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040302"), { locked: true, interactive: false });
  b.register("kuji", b.box("kuji", [0.4, 0.4, 0.4], [-1.4, 0.9, 2.5], b.mat("#c04030")));
  b.register("kashi", b.box("kashi", [1.2, 1.4, 0.5], [1.4, 0.7, 4], b.mat("#d0a050")));
  b.register("ramune", b.box("ramune", [0.8, 1.0, 0.6], [-1.4, 0.5, 5.5], b.mat("#80a0c0")));
  b.register("chouba", b.box("chouba", [1.0, 0.9, 0.6], [1.2, 0.45, 7], b.mat("#6a4a30")));
  b.sign("dg-s", ["駄菓子屋", "当たり　もう一本　　（外れ　なし）"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#c03020", fg: "#fff8e0" });
  b.lamp("dg", [0, 2.4, 2.6999999999999997], "#ffd890", 0.09, 6, true);
  b.lamp("dg", [0, 2.4, 6.3], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dg-hito", [0.0, 0, 7.6], { ...fig, cloth: "#0c0804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dg-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
