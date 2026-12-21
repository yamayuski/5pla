import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな歯科技工所（x=-3〜3, z=0〜12）。石膏型の棚 katagata, 作業台 dai, 研磨機 kenma, 注文票 chumon, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8078");
  const wall = b.mat("#68706a");
  const ceil = b.mat("#303632");
  b.room("gs", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("katagata", b.box("katagata", [0.5, 1.6, 2.0], [-2.6, 0.8, 4], b.mat("#d8d4c8")));
  b.register("dai", b.box("dai", [1.8, 0.9, 0.8], [1.2, 0.45, 3], b.mat("#7a8078")));
  b.register("kenma", b.box("kenma", [0.6, 0.8, 0.5], [2.4, 0.4, 7], b.mat("#505860")));
  b.register("chumon", b.box("chumon", [0.4, 0.3, 0.05], [-1.8, 1.2, 9], b.mat("#e8e0d0")));
  b.sign("gs-s", ["技工所", "型は　持ち主の　もの　返却不可"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303632", fg: "#e8f0f0" });
  b.lamp("gs", [0, 2.5999999999999996, 3.5999999999999996], "#e8f0f0", 0.09, 6, true);
  b.lamp("gs", [0, 2.5999999999999996, 8.399999999999999], "#e8f0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gs-hito", [0.0, 0, 10.6], { ...fig, cloth: "#080a0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gs-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
