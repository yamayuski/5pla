import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下鉄駅のホーム（x=-3〜3, z=0〜16）。時刻表 jikoku, ベンチ bench, 券売機 kenbai, 非常電話 hijou, 改札 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505858");
  const wall = b.mat("#606868");
  const ceil = b.mat("#202828");
  b.room("ct", [0, 0, 8.0], 6, 16, 3.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010202"), { locked: true, interactive: false });
  b.register("jikoku", b.box("jikoku", [1.0, 0.8, 0.1], [-2.9, 1.6, 3.5], b.mat("#e0e0d0")));
  b.register("bench", b.box("bench", [1.6, 0.5, 0.5], [2.4, 0.25, 6.5], b.mat("#708070")));
  b.register("kenbai", b.box("kenbai", [0.8, 1.6, 0.6], [-2.5, 0.8, 10], b.mat("#8090a0")));
  b.register("hijou", b.box("hijou", [0.3, 0.5, 0.2], [2.8, 1.4, 13], b.mat("#d02020")));
  b.sign("ct-s", ["ホーム", "まもなく　最終電車が　まいります"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#205040", fg: "#d8fff0" });
  b.lamp("ct", [0, 3.5999999999999996, 4.8], "#d0ffe8", 0.09, 6, true);
  b.lamp("ct", [0, 3.5999999999999996, 11.2], "#d0ffe8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ct-hito", [0.0, 0, 14.6], { ...fig, cloth: "#04080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ct-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
