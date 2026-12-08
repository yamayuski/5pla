import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 事務所の奥のコピー室（x=-3〜3, z=0〜8）と、その手前の執務室（z=8〜20）。
 * 複合機 copier、排紙トレイ tray、枚数表示 count、紙 sheet-1〜sheet-3（看板）、人影 staff（執務室の席）、shade（複合機の裏）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8088");
  const wall = b.mat("#d8dad8");
  const ceil = b.mat("#eceeee");
  const desk = b.mat("#a89a82");
  const gray = b.mat("#8a8e92");
  b.room("office", [0, 0, 14], 8, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.room("copy", [0, 0, 4], 6, 8, 2.7, { floor, wall: b.mat("#b8bcbc"), ceiling: ceil }, ["n"]);
  b.wallWithGap("cn", "x", [0, 0, 8], 6, 2.7, [0, 1.0, 2.1], wall);
  b.door("copy-door", [-0.5, 0, 8], 1.0, 2.1, 0, b.mat("#8a8e92"), { locked: false, interactive: false, open: true });
  const cp = b.box("copier", [1.4, 1.2, 0.8], [-1.8, 0.6, 1.0], gray);
  b.register("copier", cp);
  b.box("tray-body", [0.6, 0.1, 0.5], [-1.8, 1.25, 1.5], b.mat("#4a4e52"), { collide: false });
  for (let i = 0; i < 4; i++) {
    b.box("desk-" + i, [1.4, 0.75, 0.8], [-2.4 + (i % 2) * 4.8, 0.38, 11 + Math.floor(i / 2) * 4], desk);
  }
  b.sign("count", ["コピー枚数　０", "待機中"], [0.5, 0.3], [-1.8, 1.4, 1.42], 0, { bg: "#0a1a1a", fg: "#7fe0c0", glow: 0.6 });
  b.sign("tray", ["排紙トレイ"], [0.4, 0.2], [-1.8, 1.1, 1.5], 0, { bg: "#d8d8d0", fg: "#222" });
  b.sign("sheet-1", ["黒い　頭の　影"], [0.3, 0.4], [-1.8, 1.45, 1.4], 0, { bg: "#f4f4ee", fg: "#222" }).setEnabled(false);
  b.sign("sheet-2", ["黒い　肩まで　の影"], [0.3, 0.4], [-1.6, 1.45, 1.38], 0, { bg: "#f0f0e8", fg: "#222" }).setEnabled(false);
  b.sign("sheet-3", ["全身　の　影　こちらを向く"], [0.3, 0.4], [-2.0, 1.45, 1.36], 0, { bg: "#ececdc", fg: "#822" }).setEnabled(false);
  b.sign("notice", ["最終退出　施錠　確認", "あなたが最後"], [1.2, 0.4], [0, 2.2, 19.9], Math.PI, { bg: "#e8e0c8", fg: "#222" });

  b.lamp("copy", [0, 2.5, 4], "#f0f6ff", 0.5, 7, true);
  b.lamp("office", [0, 2.5, 14], "#f0f6ff", 0.5, 10, true);

  const fig = { skin: "#b8b4ac", cloth: "#2a2a34", hair: "#060606", eyes: "#000000", height: 1.0 };
  const st = b.figure("staff", [-2.4, 0, 14.6], { ...fig }, false);
  st.rotation.y = Math.PI;
  const sh = b.figure("shade", [-1.8, 0, 0.3], { ...fig, longHair: true }, false);
  void sh;
  return {};
};
