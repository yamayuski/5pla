import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 救急待機所（x=-3〜3, z=0〜10）。出動記録 shutsudo, 無線 kyuumusen, 救急車 ambu, ストレッチャー stretcher, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505860");
  const wall = b.mat("#707880");
  const ceil = b.mat("#40484f");
  b.room("am", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c2024"), { locked: true, interactive: false });
  b.register("shutsudo", b.box("shutsudo", [0.5, 0.05, 0.4], [-0.8, 0.92, 3], b.mat("#f0e8d0")));
  b.register("kyuumusen", b.box("kyuumusen", [0.4, 0.3, 0.25], [-2.7, 1.3, 5], b.mat("#303030")));
  b.register("ambu", b.box("ambu", [1.8, 1.8, 4.0], [1.4, 0.9, 7.5], b.mat("#e8e8e8")));
  b.register("stretcher", b.box("stretcher", [0.7, 0.5, 1.9], [-1.6, 0.25, 6.5], b.mat("#909090")));
  b.sign("am-s", ["出動　0件", "本日の隊員　3名"], [0.8, 0.4], [-1.5, 2.3, 9.9], Math.PI, { bg: "#c02020", fg: "#ffffff" });
  b.lamp("am", [0, 2.8, 3], "#e8f0f8", 0.1, 6, true);
  b.lamp("am", [0, 2.8, 7], "#d8e4f0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("taiin", [-2.2, 0, 8.6], { ...fig, cloth: "#c0c8d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanja2", [0, 0, 9.2], { ...fig, cloth: "#e0e0e0", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
