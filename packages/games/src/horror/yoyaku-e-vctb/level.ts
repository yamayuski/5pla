import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 霊園の管理棟と参道（x=-3〜3, z=0〜13）。受付 uketsuke, 放送卓 housou, 水汲み場 mizu, 墓参名簿 meibo, 管理棟の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808878");
  const wall = b.mat("#505848");
  const ceil = b.mat("#06080a");
  b.room("yy", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("uketsuke", b.box("uketsuke", [1.8, 1.1, 0.8], [-2.0, 0.55, 2.6], b.mat("#706858")));
  b.register("housou", b.box("housou", [1.0, 0.9, 0.6], [2.2, 0.45, 5.0], b.mat("#505050")));
  b.register("mizu", b.box("mizu", [1.0, 0.8, 0.8], [-2.2, 0.4, 8.0], b.mat("#8a9a9a")));
  b.register("meibo", b.box("meibo", [0.5, 0.1, 0.4], [2.0, 1.0, 10.0], b.mat("#e0e0d0")));
  b.sign("yy-s", ["管理棟", "閉園　後　の　立ち入り　禁止　呼び出し　中"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#06080a", fg: "#d0e8d0" });
  b.lamp("yy", [0, 2.8, 3.9], "#d0e8d0", 0.09, 6, true);
  b.lamp("yy", [0, 2.8, 9.1], "#d0e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yy-hito", [0.0, 0, 11.6], { ...fig, cloth: "#010201", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yy-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
