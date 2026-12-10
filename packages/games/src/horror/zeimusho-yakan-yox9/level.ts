import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 税務署の相談窓口（x=-4〜4, z=0〜13）。番号札機 bangou、窓口 madoguchi、書類棚 shorui、申告書 shinkoku、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505850");
  const wall = b.mat("#c0c8c0");
  const ceil = b.mat("#d8e0d8");
  b.room("zm", [0, 0, 6.5], 8, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#303430"), { locked: true, interactive: false });
  b.register("bangou", b.box("bangou", [0.5, 1.2, 0.4], [-3.6, 0.6, 3.5], b.mat("#a8b0a8")));
  b.register("madoguchi", b.box("madoguchi", [2.4, 1.0, 0.6], [2.4, 0.5, 6], b.mat("#889088")));
  b.register("shorui", b.box("shorui", [1.8, 2.0, 0.5], [-3.5, 1.0, 9], b.mat("#6a706a")));
  b.register("shinkoku", b.box("shinkoku", [0.7, 0.05, 0.5], [2.4, 1.05, 6.1], b.mat("#f0f0f0")));
  b.sign("zm-s", ["お待ちの番号", "九九九"], [0.8, 0.4], [0, 2.6, 12.9], Math.PI, { bg: "#080808", fg: "#ff3030" });
  b.lamp("zm", [0, 2.8, 4], "#f0f8f0", 0.28, 9, true);
  b.lamp("zm", [0, 2.8, 10], "#e8f0e8", 0.25, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nokyaku", [-2.4, 0, 10], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shokuin", [0, 0, 12.2], { ...fig, cloth: "#484c48", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
