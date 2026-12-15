import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 耳鼻科の待合室（x=-3〜3, z=0〜11）。受付 uketsuke, 番号表示 bangou, 雑誌棚 zasshi, 水槽 suisou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d8d4");
  const wall = b.mat("#dce8e4");
  const ceil = b.mat("#7a8a86");
  b.room("jt", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040605"), { locked: true, interactive: false });
  b.register("uketsuke", b.box("uketsuke", [1.6, 1.0, 0.5], [0, 0.5, 1.2], b.mat("#a0b0a8")));
  b.register("bangou", b.box("bangou", [0.8, 0.3, 0.05], [0, 2.2, 1.0], b.mat("#101010")));
  b.register("zasshi", b.box("zasshi", [0.9, 1.2, 0.3], [-2.5, 0.6, 5], b.mat("#8a7a60")));
  b.register("suisou", b.box("suisou", [1.0, 0.7, 0.4], [2.4, 0.9, 7], b.mat("#203840")));
  b.sign("jt-s", ["待合室", "お呼びします　診察券を　ご用意ください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#306858", fg: "#e8fff0" });
  b.lamp("jt", [0, 2.5999999999999996, 3.3], "#e8fff8", 0.09, 6, true);
  b.lamp("jt", [0, 2.5999999999999996, 7.699999999999999], "#e8fff8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jt-hito", [0.0, 0, 9.4], { ...fig, cloth: "#0a0c0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jt-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
