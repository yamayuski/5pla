import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 貸し会議室（x=-4〜4, z=0〜10）。長机 table、椅子 chair-1〜6、スクリーン screen-1〜3（奥壁）。
 * 入口 exit-door。人影 chair-man（上座＝奥）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4e58");
  const wall = b.mat("#d4d4d0");
  const ceil = b.mat("#eceae4");
  const seat = b.mat("#2a2e3a");
  b.room("mtg", [0, 0, 5], 8, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#6a6e74"), { locked: true, interactive: false });
  b.box("table", [1.4, 0.05, 6], [0, 0.75, 5], b.mat("#8a7a68"));
  for (let i = 0; i < 6; i++) {
    const side = i % 2 === 0 ? -1.2 : 1.2;
    b.register("chair-" + (i + 1), b.box("chair-" + (i + 1), [0.5, 0.9, 0.5], [side, 0.45, 2.8 + Math.floor(i / 2) * 2], seat));
  }
  b.sign("screen-1", ["本日の議題", "出席者の確認"], [3.0, 1.6], [0, 1.7, 9.95], 0, { bg: "#2a4a8a", fg: "#ffffff", glow: 0.8 });
  b.sign("screen-2", ["出席者  5名", "山田　佐藤　鈴木　高橋　伊藤"], [3.0, 1.6], [0, 1.7, 9.95], 0, { bg: "#2a4a8a", fg: "#ffffff", glow: 0.8 });
  b.sign("screen-3", ["出席者  6名", "山田　佐藤　鈴木　高橋　伊藤　あなた"], [3.0, 1.6], [0, 1.7, 9.95], 0, { bg: "#7a1a1a", fg: "#ffffff", glow: 0.9 });
  b.sign("rule", ["会議は定刻で終了します", "退室は議長の許可後"], [1.2, 0.5], [-3.95, 1.7, 4], -Math.PI / 2, { bg: "#f4f0e0", fg: "#222" });
  b.lamp("mtg", [0, 2.6, 3], "#f0f4ff", 0.6, 9, true);
  b.lamp("mtg", [0, 2.6, 7], "#f0f4ff", 0.6, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chair-man", [0, 0, 8.6], { ...fig, cloth: "#202028" }, false).rotation.y = Math.PI;
  return {};
};
