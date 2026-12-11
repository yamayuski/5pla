import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** コミュニティFMのスタジオ（x=-3〜3, z=0〜10）。ミキサー mixer、マイク mic、リクエスト箱 request、ON AIRランプ onair、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3a3a");
  const wall = b.mat("#6a5656");
  const ceil = b.mat("#2a1c1c");
  b.room("fm", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0606"), { locked: true, interactive: false });
  b.register("mixer", b.box("mixer", [1.2, 0.3, 0.6], [-1.6, 0.9, 3], b.mat("#202020")));
  b.register("mic", b.box("mic", [0.1, 0.3, 0.1], [-1.0, 1.2, 3.4], b.mat("#a0a0a0")));
  b.register("request", b.box("request", [0.5, 0.4, 0.4], [2.4, 0.9, 4], b.mat("#c0a060")));
  b.register("onair", b.box("onair", [0.6, 0.2, 0.05], [0, 2.2, 9.8], b.mat("#e02020")));
  b.sign("fm-s", ["ON AIR", "生放送中"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#e02020", fg: "#ffffff" });
  b.lamp("fm", [0, 2.4, 3.0], "#ffd0b0", 0.09, 6, true);
  b.lamp("fm", [0, 2.4, 7.0], "#ffd0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("guest", [1.6, 0, 7.8], { ...fig, cloth: "#302028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("guest2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
