import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * テレビ局の小さなニューススタジオ（x=-5〜5, z=0〜14）。キャスター席 desk、カメラ cam、プロンプター prompt0〜prompt3（切り替え）。
 * 副調整室のガラス窓 booth（奥）。人影 floor1 / floor2 はスタジオ内、director は副調整室。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a2c30", { specular: 0.4 });
  const wall = b.mat("#101418");
  const ceil = b.mat("#08090c");
  b.room("studio", [0, 0, 7], 10, 14, 4.2, { floor, wall, ceiling: ceil }, []);
  b.box("desk", [3.2, 0.9, 0.9], [0, 0.45, 8.0], b.mat("#4a5a6a"));
  b.box("backdrop", [8, 3, 0.1], [0, 1.6, 13.7], b.mat("#183a5a", { emissive: "#0a2040" }), { collide: false });
  b.box("cam", [0.5, 0.5, 0.8], [0, 1.4, 2.4], b.mat("#222"));
  b.box("cam-leg", [0.1, 1.2, 0.1], [0, 0.6, 2.4], b.mat("#222"));
  const pr = (n: string, lines: string[], on: boolean) => { const s = b.sign(n, lines, [1.2, 0.7], [0, 1.1, 2.0], Math.PI, { bg: "#000000", fg: "#f0f0f0", glow: 0.95 }); s.setEnabled(on); };
  pr("prompt0", ["本日のニュースです。", "市内の　橋の工事は　来月まで"], true);
  pr("prompt1", ["今、スタジオには", "あなたしかいません。"], false);
  pr("prompt2", ["あなたの、すぐ後ろに", "もう一人。カメラには映っていません。"], false);
  pr("prompt3", ["続いて、速報です。", "あなたは、今から、振り向きます。"], false);
  pr("promptx", ["（原稿終わり）"], false);
  b.sign("read", ["原稿を読み上げる"], [0.6, 0.2], [0, 1.0, 7.5], Math.PI, { bg: "#204030", fg: "#c0ffd0", glow: 0.55 });
  b.sign("onair", ["ON AIR"], [0.6, 0.2], [-4.9, 3.0, 5], Math.PI / 2 * -1 + Math.PI, { bg: "#a01010", fg: "#fff", glow: 0.95 });
  b.lamp("studio", [0, 3.8, 6], "#ffffff", 0.9, 12, true);
  b.lamp("studio", [0, 3.8, 11], "#cce0ff", 0.4, 8, true);
  b.lamp("back", [0, 3.0, 13], "#4080ff", 0.4, 8, true);
  const st = { skin: "#a4a8a8", cloth: "#202830", hair: "#050505", eyes: "#000000", height: 1.0 };
  b.figure("floor1", [3.0, 0, 4.0], st, false).rotation.y = Math.PI * 1.5;
  b.figure("floor2", [-3.0, 0, 9.0], { ...st, longHair: true }, false).rotation.y = Math.PI / 2;
  b.figure("anchor", [0, 0, 1.2], { ...st, cloth: "#d8d8e0", longHair: true, height: 1.05 }, false).rotation.y = Math.PI;
  return {};
};
