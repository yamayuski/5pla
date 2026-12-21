import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い社員寮の共用キッチン（x=-3〜3, z=0〜10）。ガスコンロ konro, 鍋 nabe, 冷蔵庫の名札 nafuda, 食卓 shokutaku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#a09070");
  const ceil = b.mat("#5a5040");
  b.room("dk", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("konro", b.box("konro", [0.8, 0.8, 0.6], [-2.2, 0.4, 2], b.mat("#a0a0a8")));
  b.register("nabe", b.box("nabe", [0.4, 0.3, 0.4], [-2.2, 0.95, 2], b.mat("#404040")));
  b.register("nafuda", b.box("nafuda", [0.6, 0.5, 0.05], [2.9, 1.2, 5], b.mat("#f0f0e0")));
  b.register("shokutaku", b.box("shokutaku", [1.6, 0.7, 0.9], [0.5, 0.35, 6], b.mat("#8a6a40")));
  b.sign("dk-s", ["共用キッチン", "冷蔵庫の中身は　名前を　書いてください"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#605840", fg: "#fff0c0" });
  b.lamp("dk", [0, 2.4, 3.0], "#ffe8b0", 0.09, 6, true);
  b.lamp("dk", [0, 2.4, 7.0], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dk-hito", [1.8, 0, 8.4], { ...fig, cloth: "#14100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
