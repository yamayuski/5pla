import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の集会所と廊下（x=-2〜2, z=0〜10）。放送機 housou, 郵便受け post, 掲示板 keiji, 折りたたみ椅子 isu, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9a90");
  const wall = b.mat("#6a6a60");
  const ceil = b.mat("#0a0a0a");
  b.room("dn", [0, 0, 5.0], 4, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("housou", b.box("housou", [0.6, 0.4, 0.4], [-1.4, 0.9, 2.2], b.mat("#404040")));
  b.register("post", b.box("post", [1.0, 1.0, 0.3], [1.6, 1.0, 4.2], b.mat("#808890")));
  b.register("keiji", b.box("keiji", [1.2, 0.8, 0.1], [-1.8, 1.5, 6.2], b.mat("#c8b890")));
  b.register("isu", b.box("isu", [1.6, 0.9, 0.5], [1.4, 0.45, 8.0], b.mat("#506070")));
  b.sign("dn-s", ["集会所", "避難訓練　点呼中"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#0a0a0a", fg: "#e0e8d0" });
  b.lamp("dn", [0, 2.5999999999999996, 3.0], "#e0e8d0", 0.09, 6, true);
  b.lamp("dn", [0, 2.5999999999999996, 7.0], "#e0e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dn-hito", [0.0, 0, 8.6], { ...fig, cloth: "#020202", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dn-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
