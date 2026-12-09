import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 祖父の家の居間（x=-2.5〜2.5, z=0〜5）。北の壁にブラウン管テレビ（画面 tv-a/b/c/d）とビデオデッキ vcr（調べる）、
 * 南寄り（プレイヤーの背後）にソファ sofa（z=1.0）。南壁の玄関戸 front-door（x=1.5 付近）。
 * ソファには sofaman（座って背を向けている。最初は非表示）。灯り group room（居間）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4632");
  const wall = b.mat("#b8a888");
  const wood = b.mat("#4a3020");
  const sofaMat = b.mat("#4a5a3a");

  b.room("living", [0, 0, 2.5], 5, 5, 2.4, { floor, wall, ceiling: wall }, ["s"]);
  b.wallWithGap("south", "x", [0, 0, 0], 5, 2.4, [1.2, 1.0, 2.0], wall);
  b.door("front-door", [0.7, 0, 0], 1.0, 2.0, 0, wood, { open: true, interactive: false });
  b.box("tv-stand", [1.6, 0.5, 0.6], [0, 0.25, 4.6], wood);
  b.box("tv-body", [1.1, 0.8, 0.7], [0, 0.9, 4.6], b.mat("#2a2a2c"));
  b.sign("tv-a", ["ザーーーー", "（砂嵐）"], [0.8, 0.6], [0, 0.9, 4.24], Math.PI, { bg: "#383c40", fg: "#d0d8e0", glow: 0.6 });
  const tvB = b.sign("tv-b", ["▶ 再生  23:12", "無人の居間"], [0.8, 0.6], [0, 0.9, 4.23], Math.PI, { bg: "#202830", fg: "#a0d0ff", glow: 0.7 });
  const tvC = b.sign("tv-c", ["▶ 23:12:44", "ソファに 誰か座っている"], [0.8, 0.6], [0, 0.9, 4.22], Math.PI, { bg: "#282018", fg: "#ffd080", glow: 0.7 });
  const tvD = b.sign("tv-d", ["◀◀ 23:12:44", "ソファの人が こちらを向いた"], [0.8, 0.6], [0, 0.9, 4.21], Math.PI, { bg: "#200808", fg: "#ff5040", glow: 0.9 });
  tvB.setEnabled(false);
  tvC.setEnabled(false);
  tvD.setEnabled(false);
  const vcr = b.box("vcr", [0.5, 0.12, 0.35], [-0.8, 0.56, 4.55], b.mat("#202020"));
  b.register("vcr", vcr);
  b.sign("vcr-tag", ["VHS", "巻き戻し"], [0.3, 0.12], [-0.8, 0.5, 4.36], Math.PI, { bg: "#101010", fg: "#ffffff", glow: 0.5 });
  b.box("sofa", [2.2, 0.5, 0.9], [0, 0.25, 1.0], sofaMat);
  b.box("sofa-back", [2.2, 0.55, 0.2], [0, 0.78, 0.6], sofaMat, { collide: false });
  b.box("table", [1.2, 0.35, 0.6], [0, 0.18, 2.0], wood);
  b.sign("note", ["おじいちゃんの ビデオ", "ひとりで 見ないこと"], [0.7, 0.4], [-2.44, 1.5, 3], -Math.PI / 2, { bg: "#f0ecd8", fg: "#301808", glow: 0.2 });
  b.lamp("room", [0, 2.2, 2.5], "#ffe0b0", 0.6, 6, true);
  const man = b.figure("sofaman", [0, 0.25, 1.0], { skin: "#bcc0b8", cloth: "#2a2a30", hair: "#e8e8e8", eyes: "#000000", longHair: false, height: 0.85 }, false);
  man.rotation.y = 0;
  return {};
};
