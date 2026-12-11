import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 百貨店の屋上遊園地（x=-3〜3, z=0〜10）。コイン式パンダ panda、小さな観覧車 kanransha、ベンチ benchi4、鳥かご torikago、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5c64");
  const wall = b.mat("#7a7c84");
  const ceil = b.mat("#3c3e48");
  b.room("hk", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#12121a"), { locked: true, interactive: false });
  b.register("panda", b.box("panda", [0.8, 0.9, 0.5], [-2.2, 0.45, 3], b.mat("#e8e8e8")));
  b.register("kanransha", b.box("kanransha", [1.6, 2.0, 0.4], [2.0, 1.0, 5.5], b.mat("#c04060")));
  b.register("benchi4", b.box("benchi4", [1.6, 0.5, 0.5], [-1.5, 0.25, 7], b.mat("#6a5030")));
  b.register("torikago", b.box("torikago", [0.5, 0.8, 0.5], [2.4, 0.4, 8.5], b.mat("#a09060")));
  b.sign("hk-s", ["屋上遊園地", "本日で閉園　ご来園ありがとう"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#e08030", fg: "#ffffff" });
  b.lamp("hk", [0, 2.8, 3.0], "#c0d0f0", 0.09, 6, true);
  b.lamp("hk", [0, 2.8, 7.0], "#c0d0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kodomo3", [1.4, 0, 8.4], { ...fig, cloth: "#c0a0a0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kodomo4", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
