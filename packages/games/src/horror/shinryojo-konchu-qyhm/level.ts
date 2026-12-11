import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 昆虫標本室（x=-3〜3, z=0〜11）。標本箱 hyohon2, 顕微鏡 kenbikyo, 標本棚 tana3, 燻蒸機 kunjo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09878");
  const wall = b.mat("#c0b898");
  const ceil = b.mat("#706848");
  b.room("kc", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14120a"), { locked: true, interactive: false });
  b.register("hyohon2", b.box("hyohon2", [1.2, 0.1, 0.8], [-2.2, 0.95, 4], b.mat("#e0d8c0")));
  b.register("kenbikyo", b.box("kenbikyo", [0.4, 0.6, 0.3], [2.4, 0.95, 4], b.mat("#303030")));
  b.register("tana3", b.box("tana3", [0.5, 1.8, 2.0], [2.8, 0.9, 7.5], b.mat("#7a6a48")));
  b.register("kunjo", b.box("kunjo", [0.8, 1.2, 0.8], [-2.3, 0.6, 8.5], b.mat("#808870")));
  b.sign("kc-s", ["標本室", "燻蒸後　換気のこと"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#6a7a3a", fg: "#ffffff" });
  b.lamp("kc", [0, 2.5999999999999996, 3.3], "#fff0c0", 0.09, 6, true);
  b.lamp("kc", [0, 2.5999999999999996, 7.699999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hakase", [1.6, 0, 9.0], { ...fig, cloth: "#383828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hakase2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
