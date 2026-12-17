import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜間保育園の保育室（x=-3〜3, z=0〜10）。靴箱 kutsubako, おもちゃ棚 omocha, 連絡帳 renraku, 昼寝布団 futon, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e0c8a8");
  const wall = b.mat("#f0d8b8");
  const ceil = b.mat("#8a6a4a");
  b.room("yh", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("kutsubako", b.box("kutsubako", [1.4, 1.0, 0.4], [-2.5, 0.5, 2.5], b.mat("#d0a060")));
  b.register("omocha", b.box("omocha", [1.2, 1.0, 0.5], [2.4, 0.5, 4.0], b.mat("#a0c0a0")));
  b.register("renraku", b.box("renraku", [0.4, 0.1, 0.3], [0.0, 0.8, 6.0], b.mat("#e0e0e0")));
  b.register("futon", b.box("futon", [1.0, 0.2, 1.8], [-2.0, 0.1, 7.5], b.mat("#f0a0a0")));
  b.sign("yh-s", ["保育室", "本日の　お預かり　一名　（延長）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#c06040", fg: "#fff8f0" });
  b.lamp("yh", [0, 2.4, 3.0], "#fff0d0", 0.09, 6, true);
  b.lamp("yh", [0, 2.4, 7.0], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yh-hito", [0.0, 0, 8.4], { ...fig, cloth: "#06040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yh-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
