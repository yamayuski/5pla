import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ブライダルサロン（x=-3〜3, z=0〜10）。ドレスの列 doresu、試着室 shichaku、鏡 kagami10、予約台帳 yoyaku、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a898a0");
  const wall = b.mat("#d0c0c8");
  const ceil = b.mat("#887880");
  b.room("bd", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#302830"), { locked: true, interactive: false });
  b.register("doresu", b.box("doresu", [3.0, 1.8, 0.5], [-0.5, 0.9, 4], b.mat("#f0f0f0")));
  b.register("shichaku", b.box("shichaku", [1.2, 2.2, 1.2], [2.2, 1.1, 6], b.mat("#c0a8b0")));
  b.register("kagami10", b.box("kagami10", [1.4, 2.0, 0.05], [-2.8, 1.0, 8], b.mat("#b0c0c8")));
  b.register("yoyaku", b.box("yoyaku", [0.5, 0.04, 0.4], [-2.0, 0.95, 3], b.mat("#f0e8e0")));
  b.sign("bd-s", ["サロン", "運命の一着　見つけます"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#e080a0", fg: "#ffffff" });
  b.lamp("bd", [0, 2.8, 3.0], "#f8e8f0", 0.09, 6, true);
  b.lamp("bd", [0, 2.8, 7.0], "#f8e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hanayome", [1.6, 0, 8.4], { ...fig, cloth: "#f0f0f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hanayome2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
