import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製紙工場の巻取り場（x=-3.5〜3.5, z=0〜14）。巻取りロール roll2、制御盤 seigyo、紙の山 kami、乾燥機の窓 kansou、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4c48");
  const wall = b.mat("#9a9c94");
  const ceil = b.mat("#686a64");
  b.room("sk", [0, 0, 7.0], 7, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#303230"), { locked: true, interactive: false });
  b.register("roll2", b.cylinder("roll2", 1.2, 1.4, [-2.5, 0.7, 4], b.mat("#f0f0e8")));
  b.register("seigyo", b.box("seigyo", [1.0, 1.4, 0.4], [3.2, 0.7, 6], b.mat("#586058")));
  b.register("kami", b.box("kami", [1.6, 1.0, 1.2], [-2.8, 0.5, 9.5], b.mat("#e8e8e0")));
  b.register("kansou", b.box("kansou", [0.1, 1.2, 1.6], [3.45, 1.6, 10], b.mat("#c08040")));
  b.sign("sk-s", ["稼働停止中", "巻取り　残り一本"], [0.8, 0.4], [0, 2.6, 13.9], Math.PI, { bg: "#101010", fg: "#ffd060" });
  b.lamp("sk", [0, 3.2, 4], "#e8f0e0", 0.26, 9, true);
  b.lamp("sk", [0, 3.2, 10], "#e0e8d8", 0.24, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kojo", [2.2, 0, 9], { ...fig, cloth: "#404440", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kamimen", [0, 0, 13.0], { ...fig, cloth: "#e8e8e0", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
