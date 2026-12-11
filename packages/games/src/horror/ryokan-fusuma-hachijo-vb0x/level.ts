import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い旅館の客室（x=-3〜3, z=0〜11）。襖 fusuma、座卓 zataku、床の間の掛軸 kakejiku、布団 futon、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7650");
  const wall = b.mat("#b09a68");
  const ceil = b.mat("#503c24");
  b.room("ry", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14100a"), { locked: true, interactive: false });
  b.register("fusuma", b.box("fusuma", [2.0, 1.8, 0.1], [1.0, 0.9, 9.8], b.mat("#d8c8a0")));
  b.register("zataku", b.box("zataku", [1.2, 0.4, 0.8], [-1.5, 0.2, 4], b.mat("#503820")));
  b.register("kakejiku", b.box("kakejiku", [0.6, 1.2, 0.05], [-2.9, 1.6, 6.5], b.mat("#e0d0b0")));
  b.register("futon", b.box("futon", [1.0, 0.2, 2.0], [1.5, 0.1, 4.5], b.mat("#d0d8e0")));
  b.sign("ry-s", ["旅館", "お客様　一名様"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503020", fg: "#ffe0a0" });
  b.lamp("ry", [0, 2.4, 3.3], "#ffe0a0", 0.09, 6, true);
  b.lamp("ry", [0, 2.4, 7.699999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nakai", [0.6, 0, 7.4], { ...fig, cloth: "#705040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nakai2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
