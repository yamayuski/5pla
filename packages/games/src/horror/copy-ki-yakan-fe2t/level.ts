import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 深夜のオフィス（x=-4〜4, z=0〜12）。複合機 copy2、シュレッダー shred、あなたのデスク desk3、ホワイトボード board4、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8e90");
  const wall = b.mat("#b0b4b8");
  const ceil = b.mat("#606468");
  b.room("cp", [0, 0, 6.0], 8, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1e20"), { locked: true, interactive: false });
  b.register("copy2", b.box("copy2", [0.9, 1.1, 0.7], [-3.2, 0.55, 3], b.mat("#d8d8d0")));
  b.register("shred", b.box("shred", [0.5, 0.7, 0.4], [-3.2, 0.35, 5.5], b.mat("#505860")));
  b.register("desk3", b.box("desk3", [1.6, 0.75, 0.8], [1.5, 0.38, 6], b.mat("#a08060")));
  b.register("board4", b.box("board4", [1.8, 1.0, 0.05], [3.9, 1.5, 9], b.mat("#f0f0ec")));
  b.sign("cp-s", ["総務部", "残業届を提出してください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#406080", fg: "#ffffff" });
  b.lamp("cp", [0, 2.5999999999999996, 3.5999999999999996], "#f0f8ff", 0.09, 6, true);
  b.lamp("cp", [0, 2.5999999999999996, 8.399999999999999], "#f0f8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("joushi", [-1.0, 0, 9.6], { ...fig, cloth: "#303840", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("joushi2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
