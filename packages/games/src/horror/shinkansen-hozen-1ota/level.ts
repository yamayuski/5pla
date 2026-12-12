import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 新幹線の保守基地（x=-3〜3, z=0〜13）。車両 sharyo, 工具箱 kogu, 点検ピット pit, 作業指示板 shiji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5058");
  const wall = b.mat("#6a7078");
  const ceil = b.mat("#30343a");
  b.room("sh", [0, 0, 6.5], 6, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0c10"), { locked: true, interactive: false });
  b.register("sharyo", b.box("sharyo", [1.8, 2.4, 4.0], [-1.8, 1.2, 5], b.mat("#e8e8f0")));
  b.register("kogu", b.box("kogu", [0.6, 0.5, 0.4], [2.5, 0.25, 3.5], b.mat("#c04030")));
  b.register("pit", b.box("pit", [1.0, 0.05, 2.0], [2.0, 0.03, 8], b.mat("#202428")));
  b.register("shiji", b.box("shiji", [0.6, 0.8, 0.1], [-2.8, 1.4, 9], b.mat("#e8e8d0")));
  b.sign("sh-s", ["保守基地", "夜間作業中　関係者以外立入禁止"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#1a5a9a", fg: "#ffffff" });
  b.lamp("sh", [0, 3.4, 3.9], "#e0f0ff", 0.09, 6, true);
  b.lamp("sh", [0, 3.4, 9.1], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("josha", [1.6, 0, 10.2], { ...fig, cloth: "#303840", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("josha2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
