import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い一軒家のダイニングと廊下（x=-2〜2, z=0〜10）。共用冷蔵庫 reizoko, ホワイトボード board, ゴミの当番表 touban, 洗面所の鏡 kagami, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b890");
  const wall = b.mat("#a89870");
  const ceil = b.mat("#4a3e2a");
  b.room("sh", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("reizoko", b.box("reizoko", [0.9, 1.8, 0.7], [-1.5, 0.9, 2.8], b.mat("#d8d8d0")));
  b.register("board", b.box("board", [1.2, 0.8, 0.1], [1.9, 1.5, 4.6], b.mat("#f0f0f0")));
  b.register("touban", b.box("touban", [0.6, 0.8, 0.1], [-1.9, 1.5, 6.4], b.mat("#e8e0b0")));
  b.register("kagami", b.box("kagami", [0.7, 1.0, 0.1], [1.9, 1.5, 8.2], b.mat("#a0b0b8")));
  b.sign("sh-s", ["ダイニング", "共用スペースは　使ったら　戻す　六号室より"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#4a3e2a", fg: "#fff0c0" });
  b.lamp("sh", [0, 2.4, 3.0], "#fff0c0", 0.09, 6, true);
  b.lamp("sh", [0, 2.4, 7.0], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [0.0, 0, 8.8], { ...fig, cloth: "#060403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
