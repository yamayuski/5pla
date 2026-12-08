import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 眼科の暗室（x=-2.5〜2.5, z=0〜8）。奥の壁に視力表 chart0〜chart3（切り替え）。手前に椅子 chair。
 * 検査員 doctor は部屋の隅。待合室側の扉 exit は施錠される。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a2a2c");
  const wall = b.mat("#3a3a3c");
  const ceil = b.mat("#1c1c1e");
  b.room("dark", [0, 0, 4], 5, 8, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("exit-wall", "x", [0, 0, 0], 5, 2.6, [1.2, 1.0, 2.1], wall);
  b.door("exit", [0.7, 0, 0], 1.0, 2.1, 0, b.mat("#4a4a50"), { locked: false, interactive: false });
  b.box("chair", [0.6, 0.5, 0.6], [0, 0.25, 2.5], b.mat("#202428"));
  const ch = (n: string, lines: string[], on: boolean) => { const s = b.sign(n, lines, [1.6, 2.0], [0, 1.5, 7.9], 0, { bg: "#f4f4ec", fg: "#101010", glow: 0.8 }); s.setEnabled(on); };
  ch("chart0", ["E", "F P", "T O Z", "L P E D", "P E C F D"], true);
  ch("chart1", ["あ", "う え", "お か き", "く け こ さ", "し す せ そ た"], false);
  ch("chart2", ["こ", "ち ら", "を み る", "う し ろ に い る", "ず っ と ま え か ら"], false);
  ch("chart3", ["あ", "な た", "の な ま え", "は", "＿＿＿＿＿"], false);
  b.sign("read", ["読み上げる"], [0.5, 0.2], [0, 1.1, 2.9], 0, { bg: "#204030", fg: "#c0ffd0", glow: 0.5 });
  b.sign("memo", ["視力検査", "右目→左目"], [0.7, 0.3], [-2.45, 1.6, 4], Math.PI / 2, { bg: "#d8d4c0", fg: "#222", glow: 0.1 });
  b.lamp("chart", [0, 2.0, 7.0], "#ffffff", 0.9, 7, true);
  b.lamp("dark", [0, 2.5, 2.0], "#80a0ff", 0.18, 5, true);
  const st = { skin: "#a8aaa8", cloth: "#f0f0f0", hair: "#050505", eyes: "#000000", height: 1.0 };
  b.figure("doctor", [1.8, 0, 5.6], st, false).rotation.y = Math.PI * 1.5;
  b.figure("behind", [0, 0, 1.2], { ...st, cloth: "#202028", longHair: true }, false).rotation.y = Math.PI;
  b.figure("front", [0, 0, 6.2], { ...st, cloth: "#e8e8e8", longHair: true, height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
