import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 献血ルームの採血室（x=-3〜3, z=0〜10）。採血ベッド bed, 冷蔵庫 reizoko, 問診票 monshin, 回収箱 kaishu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#e0d0d0");
  const wall = b.mat("#ecdcdc");
  const ceil = b.mat("#a08888");
  b.room("kk", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060404"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [0.9, 0.5, 2.0], [-2.0, 0.25, 3.5], b.mat("#d0b0b0")));
  b.register("reizoko", b.box("reizoko", [0.9, 1.8, 0.7], [2.5, 0.9, 2.5], b.mat("#e8e8e8")));
  b.register("monshin", b.box("monshin", [0.4, 0.05, 0.3], [0.4, 0.95, 5.5], b.mat("#f0ece0")));
  b.register("kaishu", b.box("kaishu", [0.6, 0.7, 0.5], [2.4, 0.35, 8], b.mat("#a03030")));
  b.sign("kk-s", ["採血室", "本日の受付は　終了しました　（採血中の方は　その場でお待ちください）"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a04040", fg: "#fff0f0" });
  b.lamp("kk", [0, 2.4, 3.0], "#ffe8e8", 0.09, 6, true);
  b.lamp("kk", [0, 2.4, 7.0], "#ffe8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [0.0, 0, 8.8], { ...fig, cloth: "#0c0606", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
