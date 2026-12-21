import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 高層ビルの屋上ゴンドラ乗り場（x=-3〜3, z=0〜10）。ゴンドラ操作盤 gondolakan、命綱 inochi、窓拭き道具 mado7、点検窓 tenkenmado、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505860");
  const wall = b.mat("#707880");
  const ceil = b.mat("#343a40");
  b.room("ky2", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1014"), { locked: true, interactive: false });
  b.register("gondolakan", b.box("gondolakan", [0.8, 1.2, 0.5], [-2.4, 0.6, 3], b.mat("#406080")));
  b.register("inochi", b.box("inochi", [0.1, 1.0, 0.1], [2.4, 1.0, 4], b.mat("#c04040")));
  b.register("mado7", b.box("mado7", [0.5, 0.3, 0.3], [2.4, 0.15, 6], b.mat("#c0c0c0")));
  b.register("tenkenmado", b.box("tenkenmado", [1.6, 1.2, 0.1], [0, 1.5, 9.8], b.mat("#203040")));
  b.sign("ky2-s", ["屋上", "強風時　作業禁止"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#d0a020", fg: "#201808" });
  b.lamp("ky2", [0, 2.4, 3.0], "#a0c0e0", 0.09, 6, true);
  b.lamp("ky2", [0, 2.4, 7.0], "#a0c0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shain", [0.8, 0, 8.4], { ...fig, cloth: "#202830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shain2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
