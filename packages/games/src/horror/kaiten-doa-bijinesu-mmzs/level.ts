import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** オフィスビルのエントランスの回転ドア（x=-3〜3, z=0〜12）。回転ドア kaiten, 受付 uketsuke2, 案内板 annai, エレベーター ev, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7078");
  const wall = b.mat("#8a9098");
  const ceil = b.mat("#4a5058");
  b.room("kb2", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04050a"), { locked: true, interactive: false });
  b.register("kaiten", b.box("kaiten", [2.0, 2.4, 2.0], [0.0, 1.2, 2.0], b.mat("#a0c0d0")));
  b.register("uketsuke2", b.box("uketsuke2", [2.0, 1.0, 0.6], [-1.8, 0.5, 5.5], b.mat("#6a5a4a")));
  b.register("annai", b.box("annai", [0.8, 1.6, 0.1], [2.8, 1.2, 6], b.mat("#3a4a5a")));
  b.register("ev", b.box("ev", [1.2, 2.2, 0.2], [0.0, 1.1, 11.6], b.mat("#a8b0b8")));
  b.sign("kb2-s", ["ロビー", "本日の　退館時刻　二十二時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a5a6a", fg: "#ffffff" });
  b.lamp("kb2", [0, 3.8, 3.5999999999999996], "#d0e0f0", 0.09, 6, true);
  b.lamp("kb2", [0, 3.8, 8.399999999999999], "#d0e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hokkyaku", [0, 0, 10.2], { ...fig, cloth: "#1a1a20", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hokkyaku2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
