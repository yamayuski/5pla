import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 停車中の移動図書館バス（x=-1.2〜1.2, z=0〜8）。本棚 hondana, 返却ボックス henkyaku, 貸出機 kashidashi, 読書灯 dokusho, 後部扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a6a48");
  const wall = b.mat("#a08060");
  const ceil = b.mat("#3a2a1c");
  b.room("id", [0, 0, 4.0], 2.6, 8, 2.1, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 2.6, 2.1, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("hondana", b.box("hondana", [0.4, 1.6, 1.4], [-1.0, 0.8, 2.5], b.mat("#6a4a2a")));
  b.register("henkyaku", b.box("henkyaku", [0.6, 0.9, 0.5], [0.9, 0.45, 3.8], b.mat("#305030")));
  b.register("kashidashi", b.box("kashidashi", [0.4, 0.4, 0.3], [-0.9, 1.0, 5.2], b.mat("#303030")));
  b.register("dokusho", b.box("dokusho", [0.2, 1.2, 0.2], [0.9, 0.6, 6.4], b.mat("#c0a040")));
  b.sign("id-s", ["移動図書館", "最終運行　本日をもちまして　廃止"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#403020", fg: "#ffe8c0" });
  b.lamp("id", [0, 1.9000000000000001, 2.4], "#ffe0a8", 0.09, 6, true);
  b.lamp("id", [0, 1.9000000000000001, 5.6], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("id-hito", [0.0, 0, 7.0], { ...fig, cloth: "#08060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("id-hito2", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
