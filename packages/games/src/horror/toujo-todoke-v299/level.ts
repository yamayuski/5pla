import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 登山口の無人小屋（x=-3〜3, z=0〜9）。登山届ノート note-1〜3 を机 desk に置く。
 * 山側の戸 trail-door（奥 z=9）、入口 exit-door。時計 clock、入山者数の黒板 count。人影 hiker。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a38");
  const wall = b.mat("#6a5a44");
  const ceil = b.mat("#4a3e30");
  b.room("hut", [0, 0, 4.5], 6, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a2e22"), { locked: true, interactive: false });
  b.box("desk", [2.0, 0.8, 0.8], [0, 0.4, 4], b.mat("#8a6a40"));
  for (let i = 0; i < 3; i++) {
    b.sign("note-" + (i + 1), ["登山届 " + (i + 1) + "冊目", "ご記入ください"], [0.5, 0.35], [-0.6 + i * 0.6, 0.85, 4], 0, { bg: "#e8e0c8", fg: "#222" });
  }
  b.sign("count", ["本日の入山 0 名", "下山 0 名"], [1.2, 0.6], [-2.95, 1.6, 5], -Math.PI / 2, { bg: "#1c2a1c", fg: "#e8e8d0" });
  b.sign("count2", ["本日の入山 1 名", "下山 0 名"], [1.2, 0.6], [-2.95, 1.6, 5], -Math.PI / 2, { bg: "#1c2a1c", fg: "#e8e8d0" });
  b.sign("clock", ["22:40", ""], [0.5, 0.3], [0, 2.1, 8.95], 0, { bg: "#101010", fg: "#ff7a3a", glow: 0.7 });
  b.register("trail-gate", b.box("trail-gate", [1.6, 2.4, 0.15], [0, 1.2, 8.9], b.mat("#2a2018")));
  b.lamp("hut", [0, 2.4, 3], "#ffd8a0", 0.5, 7, true);
  b.lamp("hut", [0, 2.4, 7], "#ffd8a0", 0.4, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hiker", [0, 0, 8.2], { ...fig, cloth: "#6a2a20" }, false).rotation.y = Math.PI;
  return {};
};
