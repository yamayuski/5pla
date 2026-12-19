import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 企業ビルの地下社員食堂（x=-3〜3, z=0〜12）。食券機 kenbaiki, 配膳口 haizen, 長テーブル table, 返却口 henkyaku, 搬入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a89a");
  const wall = b.mat("#8a8a7c");
  const ceil = b.mat("#1c1c18");
  b.room("sk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("kenbaiki", b.box("kenbaiki", [0.8, 1.6, 0.6], [-2.4, 0.8, 2.4], b.mat("#c8c8d0")));
  b.register("haizen", b.box("haizen", [2.0, 1.0, 0.6], [1.6, 0.5, 4.4], b.mat("#a0a8a0")));
  b.register("table", b.box("table", [0.8, 0.7, 2.4], [-1.0, 0.35, 6.8], b.mat("#9a7a5a")));
  b.register("henkyaku", b.box("henkyaku", [1.0, 1.2, 0.7], [2.4, 0.6, 9.6], b.mat("#808888")));
  b.sign("sk-s", ["食堂", "食べ残しは　返却口へ　お願いします"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#1c1c18", fg: "#f0f0d0" });
  b.lamp("sk", [0, 2.8, 3.5999999999999996], "#f0f0d0", 0.09, 6, true);
  b.lamp("sk", [0, 2.8, 8.399999999999999], "#f0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#030300", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
