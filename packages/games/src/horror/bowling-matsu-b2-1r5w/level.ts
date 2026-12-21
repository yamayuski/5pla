import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ボウリング場のレーン裏の通路と受付（x=-3〜3, z=0〜13）。貸靴棚 kutsu, スコア表示 score, ボール返却 return, ピン置き場 pin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#503070");
  const wall = b.mat("#604080");
  const ceil = b.mat("#201030");
  b.room("bw", [0, 0, 6.5], 6, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030206"), { locked: true, interactive: false });
  b.register("kutsu", b.box("kutsu", [2.0, 1.4, 0.4], [-2.5, 0.7, 2.5], b.mat("#a08060")));
  b.register("score", b.box("score", [1.4, 0.6, 0.2], [0, 2.2, 5], b.mat("#303050")));
  b.register("return", b.box("return", [0.8, 0.6, 2.0], [2.2, 0.3, 7.5], b.mat("#404040")));
  b.register("pin", b.box("pin", [1.0, 0.8, 0.8], [-2.0, 0.4, 10], b.mat("#e0e0e0")));
  b.sign("bw-s", ["ボウリング場", "本日の営業は　終了しました"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#403060", fg: "#f0e0ff" });
  b.lamp("bw", [0, 3.0, 3.9], "#d0a0ff", 0.09, 6, true);
  b.lamp("bw", [0, 3.0, 9.1], "#d0a0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bw-hito", [0.0, 0, 11.6], { ...fig, cloth: "#08040c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bw-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
