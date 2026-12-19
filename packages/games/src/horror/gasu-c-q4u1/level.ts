import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂の気象観測所の記録室と廊下（x=-2〜2, z=0〜10）。記録用紙 kiroku, 風速計の表示 fusoku, ストーブ stove, 百葉箱 hyakuyo, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8e80");
  const wall = b.mat("#6a6e60");
  const ceil = b.mat("#262a20");
  b.room("ks", [0, 0, 5.0], 4, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020301"), { locked: true, interactive: false });
  b.register("kiroku", b.box("kiroku", [1.0, 0.8, 0.1], [-1.9, 1.5, 2.4], b.mat("#ece8d8")));
  b.register("fusoku", b.box("fusoku", [0.6, 0.5, 0.2], [1.8, 1.6, 4.2], b.mat("#183018")));
  b.register("stove", b.box("stove", [0.8, 0.9, 0.6], [-1.5, 0.45, 6.2], b.mat("#2a2a2a")));
  b.register("hyakuyo", b.box("hyakuyo", [0.8, 1.0, 0.8], [1.4, 0.5, 8.4], b.mat("#f0f0f0")));
  b.sign("ks-s", ["記録室", "風速　〇　十二時間　継続"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#262a20", fg: "#e8f0d8" });
  b.lamp("ks", [0, 2.4, 3.0], "#e8f0d8", 0.09, 6, true);
  b.lamp("ks", [0, 2.4, 7.0], "#e8f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 8.6], { ...fig, cloth: "#040502", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
