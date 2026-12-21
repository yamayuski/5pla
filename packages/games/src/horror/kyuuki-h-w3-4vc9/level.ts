import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古いアパートの一室と玄関（x=-2〜2, z=0〜9）。給気口 kyuuki, 食卓 shokutaku, 押入れ oshiire, 壁掛け時計 tokei, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09880");
  const wall = b.mat("#b0a890");
  const ceil = b.mat("#40382a");
  b.room("kh", [0, 0, 4.5], 4, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("kyuuki", b.box("kyuuki", [0.3, 0.3, 0.1], [-1.9, 1.8, 2.5], b.mat("#303028")));
  b.register("shokutaku", b.box("shokutaku", [1.0, 0.5, 0.8], [0.8, 0.25, 4], b.mat("#7a5a38")));
  b.register("oshiire", b.box("oshiire", [1.0, 1.8, 0.1], [-1.0, 0.9, 8.8], b.mat("#a08860")));
  b.register("tokei", b.box("tokei", [0.3, 0.3, 0.1], [1.9, 2.0, 6], b.mat("#d0c8a0")));
  b.sign("kh-s", ["玄関", "隣の声に　返事を　しないこと"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#383028", fg: "#f0e0b8" });
  b.lamp("kh", [0, 2.3, 2.6999999999999997], "#f0e0b0", 0.09, 6, true);
  b.lamp("kh", [0, 2.3, 6.3], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kh-hito", [0.0, 0, 7.4], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kh-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
