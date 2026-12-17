import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 温泉旅館の貸切露天風呂（x=-5〜5, z=0〜16）。脱衣籠 kago, 岩 iwa, 湯船 yubune, 手ぬぐい tenugui, 脱衣所の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6a70");
  const wall = b.mat("#6a7a80");
  const ceil = b.mat("#2a3a40");
  b.room("on", [0, 0, 8.0], 10, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("kago", b.box("kago", [0.6, 0.3, 0.5], [-4, 0.15, 2], b.mat("#a08050")));
  b.register("iwa", b.box("iwa", [2.0, 1.4, 1.6], [3, 0.7, 10], b.mat("#5a5a58")));
  b.register("yubune", b.box("yubune", [5.0, 0.2, 4.0], [0, 0.1, 8], b.mat("#6090a0")));
  b.register("tenugui", b.box("tenugui", [0.4, 0.05, 0.3], [-3, 0.1, 5], b.mat("#e0e0d8")));
  b.sign("on-s", ["露天風呂", "貸切　使用中　（入浴は　お一人様ずつ）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#804020", fg: "#fff0e0" });
  b.lamp("on", [0, 3.8, 4.8], "#c0e0f0", 0.09, 6, true);
  b.lamp("on", [0, 3.8, 11.2], "#c0e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("on-hito", [0.0, 0, 14.4], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("on-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
