import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 温泉街の路地の射的場（x=-3〜3, z=0〜10）。射的の棚 tana, コルク銃 juu, 景品の人形 ningyo, 提灯 chouchin, 路地への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a38");
  const wall = b.mat("#7a5a48");
  const ceil = b.mat("#3a2820");
  b.room("sj", [0, 0, 5.0], 6, 10, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050302"), { locked: true, interactive: false });
  b.register("tana", b.box("tana", [2.4, 1.6, 0.6], [0, 1.0, 9.3], b.mat("#7a5a3a")));
  b.register("juu", b.box("juu", [0.5, 0.1, 0.1], [-1.0, 0.95, 3], b.mat("#8a6a40")));
  b.register("ningyo", b.box("ningyo", [0.3, 0.5, 0.3], [1.2, 1.5, 9], b.mat("#d0b090")));
  b.register("chouchin", b.box("chouchin", [0.4, 0.5, 0.4], [2.4, 2.4, 5], b.mat("#d84020")));
  b.sign("sj-s", ["射的場", "射的　一回　百円　（弾は　五発）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#704838", fg: "#ffe0a0" });
  b.lamp("sj", [0, 3.0, 3.0], "#ffc880", 0.09, 6, true);
  b.lamp("sj", [0, 3.0, 7.0], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sj-hito", [0.0, 0, 8.0], { ...fig, cloth: "#0c0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sj-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
