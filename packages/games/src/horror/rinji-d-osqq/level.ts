import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 林道ゲートの検問小屋と周辺（x=-3〜3, z=0〜11）。記録簿 bo, 遮断機 shadanki, 懐中電灯の棚 tana, 無線 musen, 山側の道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a50");
  const wall = b.mat("#3a3a32");
  const ceil = b.mat("#0a0e0a");
  b.room("rj", [0, 0, 5.5], 6, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000200"), { locked: true, interactive: false });
  b.register("bo", b.box("bo", [0.5, 0.1, 0.4], [-2.0, 0.9, 2.6], b.mat("#e0d8b8")));
  b.register("shadanki", b.box("shadanki", [2.4, 0.2, 0.2], [1.2, 1.0, 5.0], b.mat("#e0e0e0")));
  b.register("tana", b.box("tana", [0.8, 1.4, 0.4], [-2.4, 0.7, 7.0], b.mat("#6a5a40")));
  b.register("musen", b.box("musen", [0.4, 0.3, 0.3], [2.4, 1.0, 8.8], b.mat("#303030")));
  b.sign("rj-s", ["検問小屋", "夜間　通行止　関係者以外　立入禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0a0e0a", fg: "#d0e0b0" });
  b.lamp("rj", [0, 3.0, 3.3], "#d0e0b0", 0.09, 6, true);
  b.lamp("rj", [0, 3.0, 7.699999999999999], "#d0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rj-hito", [0.0, 0, 9.6], { ...fig, cloth: "#020402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rj-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
