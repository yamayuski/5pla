import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 囲碁会館の対局室（x=-3〜3, z=0〜12）。碁盤 goban, 碁笥 goke, 時計 tokei4, 掛け軸 kakejiku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#907850");
  const wall = b.mat("#b09870");
  const ceil = b.mat("#483820");
  b.room("ig", [0, 0, 6.0], 6, 12, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#140e06"), { locked: true, interactive: false });
  b.register("goban", b.box("goban", [1.0, 0.5, 1.0], [-1.6, 0.25, 4], b.mat("#c8a050")));
  b.register("goke", b.box("goke", [0.4, 0.3, 0.4], [2.4, 0.15, 4.5], b.mat("#6a4828")));
  b.register("tokei4", b.box("tokei4", [0.4, 0.4, 0.1], [-2.9, 2.0, 8], b.mat("#d8d0b0")));
  b.register("kakejiku", b.box("kakejiku", [0.7, 1.4, 0.05], [2.9, 1.6, 9], b.mat("#e0d0a0")));
  b.sign("ig-s", ["対局室", "対局中　静粛に"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#605030", fg: "#fff8e0" });
  b.lamp("ig", [0, 2.6999999999999997, 3.5999999999999996], "#ffe8b8", 0.09, 6, true);
  b.lamp("ig", [0, 2.6999999999999997, 8.399999999999999], "#ffe8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("taikyokusha", [1.6, 0, 9.6], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("taikyokusha2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
