import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 合宿所の大部屋（x=-4〜4, z=0〜12）。布団 futon-1〜6（床に並ぶ）、名簿板 roster、
 * 点呼用の黒板 board、廊下側の襖 exit-door。人影 boy は廊下側の暗がり、teacher は奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a878");
  const wall = b.mat("#d8d0b8");
  const ceil = b.mat("#8a7a60");
  b.room("hall", [0, 0, 6], 8, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.6, [0, 0.9, 2.0], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.0, 0, b.mat("#e0d4b0"), { locked: true, interactive: false });
  for (let i = 0; i < 6; i++) {
    b.box("futon-" + (i + 1), [0.9, 0.12, 1.9], [-3 + (i % 3) * 3, 0.06, 5 + Math.floor(i / 3) * 3.5], b.mat(i === 4 ? "#6a6a8a" : "#a8b8c8"), { collide: false });
  }
  b.register("roster", b.box("roster", [0.9, 1.0, 0.1], [-3.9, 1.4, 3], b.mat("#f4f0d8"), { collide: false }));
  b.sign("board", ["点呼　二十名", "返事のない者は　廊下"], [1.4, 0.6], [0, 1.8, 11.9], Math.PI, { bg: "#1a3a2a", fg: "#f4f4f4" });
  b.sign("rule", ["消灯　二十二時", "廊下に出ない"], [1.0, 0.4], [3.95, 1.6, 4], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("hall", [0, 2.4, 4], "#fff4d8", 0.5, 9, true);
  b.lamp("hall", [0, 2.4, 9], "#fff4d8", 0.5, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("boy", [-3.4, 0, 1.4], { ...fig, cloth: "#8a8aa0", height: 0.8 }, false).rotation.y = 0;
  b.figure("teacher", [0, 0, 11.0], { ...fig, cloth: "#2a2a2a", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
