import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 路面電車の車庫（x=-3〜3, z=0〜12）。運転台 untendai、行先表示 yukisaki、吊り革 tsurikawa、制御盤 seigyo、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4038");
  const wall = b.mat("#505848");
  const ceil = b.mat("#2c3028");
  b.room("sd", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101410"), { locked: true, interactive: false });
  b.register("untendai", b.box("untendai", [1.2, 1.0, 0.8], [0, 0.5, 4], b.mat("#384038")));
  b.register("yukisaki", b.box("yukisaki", [1.2, 0.3, 0.1], [0, 2.4, 3.5], b.mat("#d0a020")));
  b.register("tsurikawa", b.box("tsurikawa", [0.1, 0.3, 2.4], [-1.5, 1.9, 7], b.mat("#a0a090")));
  b.register("seigyo", b.box("seigyo", [0.9, 1.6, 0.3], [2.7, 0.8, 9], b.mat("#505850")));
  b.sign("sd-s", ["車庫　立入禁止", "最終点検済"], [0.9, 0.5], [0, 2.3, 11.9], Math.PI, { bg: "#d8c020", fg: "#101010" });
  b.lamp("sd", [0, 3.0, 4], "#d8e0c8", 0.1, 7, true);
  b.lamp("sd", [0, 3.0, 9], "#d0d8c0", 0.08, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("joukyaku", [-1.6, 0, 8.6], { ...fig, cloth: "#383830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("joukyaku2", [0, 0, 11.0], { ...fig, cloth: "#0c100c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
