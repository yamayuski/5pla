import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 築古の借家（平屋）。居間（x=-4〜4, z=0〜6）、廊下（z=6〜12）、奥の寝室（z=12〜18）。
 * 窓 win-1〜win-3（看板）、結露の文字 msg-1〜msg-3（最初は非表示）、押入れ closet-sign、人影 pale（窓の外／寝室）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const tatami = b.mat("#a8a060");
  const wall = b.mat("#d8cca8");
  const ceil = b.mat("#b8ac88");
  const wood = b.mat("#6a5038");
  const fusuma = b.mat("#d0c8b0");

  b.room("living", [0, 0, 3], 8, 6, 2.4, { floor: tatami, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("ln", "x", [0, 0, 6], 8, 2.4, [0, 0.9, 1.9], wall);
  b.door("hall-door", [-0.45, 0, 6], 0.9, 1.9, 0, fusuma, { locked: false, interactive: false, open: true });
  b.room("hall", [0, 0, 9], 2.4, 6, 2.4, { floor: wood, wall, ceiling: ceil }, ["n", "s"]);
  b.wallWithGap("hn", "x", [0, 0, 12], 2.4, 2.4, [0, 0.9, 1.9], wall);
  b.door("bed-door", [-0.45, 0, 12], 0.9, 1.9, 0, fusuma, { locked: false, interactive: false });
  b.room("bed", [0, 0, 15], 6, 6, 2.4, { floor: tatami, wall, ceiling: ceil }, ["s"]);
  b.box("kotatsu", [1.2, 0.4, 1.2], [-1.5, 0.2, 2.5], wood);
  b.box("futon", [1.0, 0.15, 2.0], [1.5, 0.08, 15], b.mat("#8a98a8"), { collide: false });

  const glassHex = { bg: "#2a3a46", fg: "#2a3a46", glow: 0.35 };
  b.sign("win-1", ["　"], [1.6, 1.0], [0, 1.5, 0.04], 0, glassHex);
  b.sign("win-2", ["　"], [0.8, 1.0], [-1.18, 1.5, 9], Math.PI / 2, glassHex);
  b.sign("win-3", ["　"], [1.6, 1.0], [0, 1.5, 17.95], Math.PI, glassHex);
  b.sign("msg-1", ["あ"], [0.5, 0.5], [0, 1.5, 0.06], 0, { bg: "#7a8a96", fg: "#e8f0f4", glow: 0.4 });
  b.sign("msg-2", ["け"], [0.4, 0.4], [-1.17, 1.5, 9], Math.PI / 2, { bg: "#7a8a96", fg: "#e8f0f4", glow: 0.4 });
  b.sign("msg-3", ["て"], [0.5, 0.5], [0, 1.5, 17.93], Math.PI, { bg: "#7a8a96", fg: "#e8f0f4", glow: 0.4 });
  b.sign("closet-sign", ["押入れ"], [0.6, 0.2], [2.8, 1.9, 17.95], Math.PI, { bg: "#d0c8b0", fg: "#222" });
  b.sign("calendar", ["十二月", "三十一日に　×"], [0.5, 0.7], [3.95, 1.5, 3], -Math.PI / 2, { bg: "#f8f4e8", fg: "#822" });

  b.lamp("living", [0, 2.2, 3], "#ffd890", 0.4, 7, true);
  b.lamp("hall", [0, 2.2, 9], "#ffd890", 0.3, 5, true);
  b.lamp("bed", [0, 2.2, 15], "#ffd890", 0.3, 7, true);

  const fig = { skin: "#d8d8d0", cloth: "#e8e8e8", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  const pale = b.figure("pale", [0, 0, 16.2], { ...fig }, false);
  pale.rotation.y = Math.PI;
  const out = b.figure("outside", [0, 0, -0.9], { ...fig }, false);
  void out;
  return {};
};
