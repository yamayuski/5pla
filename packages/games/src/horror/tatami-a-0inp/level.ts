import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 取り壊し前の古民家の和室（x=-3〜3, z=0〜13）。畳の山 tatami, 床板 yukaita, 仏壇 butsudan, 畳針 hari, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#907850");
  const wall = b.mat("#604828");
  const ceil = b.mat("#0a0604");
  b.room("ta", [0, 0, 6.5], 6, 13, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010000"), { locked: true, interactive: false });
  b.register("tatami", b.box("tatami", [1.8, 0.6, 0.9], [-1.8, 0.3, 3.0], b.mat("#a09050")));
  b.register("yukaita", b.box("yukaita", [1.8, 0.1, 1.8], [1.6, 0.05, 5.4], b.mat("#604020")));
  b.register("butsudan", b.box("butsudan", [1.0, 1.4, 0.6], [-2.4, 0.7, 8.2], b.mat("#201010")));
  b.register("hari", b.box("hari", [0.2, 0.2, 0.8], [2.0, 0.4, 9.8], b.mat("#a0a0a0")));
  b.sign("ta-s", ["和室", "解体　前　畳　は　上げ　て　も　戻す　な"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#0a0604", fg: "#ffd090" });
  b.lamp("ta", [0, 2.5, 3.9], "#ffd090", 0.09, 6, true);
  b.lamp("ta", [0, 2.5, 9.1], "#ffd090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ta-hito", [0.0, 0, 11.4], { ...fig, cloth: "#020100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ta-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
