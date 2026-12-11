import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 消防署の指令室（x=-3〜3, z=0〜10）。通報の受付台 uketsuke、出動指令盤 shirei、無線 musen7、車庫への扉 shako、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585c60");
  const wall = b.mat("#787c80");
  const ceil = b.mat("#40444a");
  b.room("sk3", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#16181c"), { locked: true, interactive: false });
  b.register("uketsuke", b.box("uketsuke", [1.2, 0.9, 0.7], [-1.5, 0.45, 4], b.mat("#404850")));
  b.register("shirei", b.box("shirei", [1.6, 1.0, 0.1], [0, 1.6, 9.85], b.mat("#102028")));
  b.register("musen7", b.box("musen7", [0.4, 0.3, 0.2], [2.5, 1.1, 5], b.mat("#303030")));
  b.register("shako", b.box("shako", [1.4, 2.2, 0.1], [2.9, 1.1, 8], b.mat("#c02020")));
  b.sign("sh3-s", ["指令室", "119　受付中"], [0.8, 0.4], [-2.9, 2.2, 6], Math.PI/2, { bg: "#c02020", fg: "#ffffff" });
  b.lamp("sk3", [0, 2.5, 3], "#e8f0f8", 0.1, 6, true);
  b.lamp("sk3", [0, 2.5, 7], "#e0e8f0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsuuhousha", [-2.2, 0, 8.6], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shoubou", [0, 0, 9.2], { ...fig, cloth: "#101010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
