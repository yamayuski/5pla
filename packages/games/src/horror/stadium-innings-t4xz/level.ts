import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 夜の草野球場（グラウンド x=-25〜25, z=-6〜50。本塁 z=0、投手板 z=18、センター奥 z=48）。
 * プレイヤーは三塁側ベンチ（x=-8, z=-2）から始まる。バックネット裏にスコアボード scoreboard（scoreboard-b/c は後半、回の表示）。
 * 野手の人影 field1〜6（投手 z=18、一・二・三塁、遊撃、センター）と、本塁の打者 batter（最初は非表示）。灯り group flood（ナイター照明 3 基）。
 * フック：なし（すべてトリガーで制御）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const grass = b.mat("#14281a");
  const dirt = b.mat("#4a3a28");
  const white = b.mat("#d8d8d0", { emissive: "#303030" });
  const post = b.mat("#3a3c40");
  const wood = b.mat("#5a4030");

  b.box("outfield", [50, 0.2, 60], [0, -0.1, 24], grass);
  b.box("infield", [20, 0.04, 20], [0, 0.02, 12], dirt, { collide: false });
  b.box("mound", [3, 0.2, 3], [0, 0.1, 18], dirt, { collide: false });
  for (const [n, x, z] of [["home", 0, 0], ["first", 12, 12], ["second", 0, 24], ["third", -12, 12]] as const) {
    b.box(`base-${n}`, [0.7, 0.08, 0.7], [x, 0.06, z], white, { collide: false });
  }
  b.box("fence-n", [50, 3, 0.2], [0, 1.5, 52], post);
  for (const [n, size, pos] of [
    ["edge-w", [0.2, 4, 60], [-25, 2, 24]],
    ["edge-e", [0.2, 4, 60], [25, 2, 24]],
    ["edge-s", [50, 4, 0.2], [0, 2, -6]],
  ] as const) {
    b.box(n, size, pos, post).isVisible = false;
  }
  b.box("backstop", [8, 4, 0.1], [0, 2, -3.5], b.mat("#101010", { alpha: 0.5 }), { collide: false });
  b.box("dugout-roof", [4, 0.15, 2], [-8, 2.3, -2], post, { collide: false });
  b.box("dugout-bench", [3.4, 0.45, 0.5], [-8, 0.22, -2.6], wood, { collide: false });
  b.sign("scoreboard", ["第 1 回 表", "味方 0  　　 相手 0"], [3.0, 0.9], [0, 5.5, 52.0], Math.PI, { bg: "#08140a", fg: "#80ff80", glow: 0.9 });
  const sb = b.sign("scoreboard-b", ["第 9 回 裏", "味方 0  　　 相手 9"], [3.0, 0.9], [0, 5.5, 51.98], Math.PI, { bg: "#08140a", fg: "#ffd060", glow: 0.9 });
  const sc = b.sign("scoreboard-c", ["第 13 回 裏", "味方 　　　 相手 　　　"], [3.0, 0.9], [0, 5.5, 51.96], Math.PI, { bg: "#200808", fg: "#ff4040", glow: 1.0 });
  sb.setEnabled(false);
  sc.setEnabled(false);
  b.box("scoreboard-post", [0.4, 5.5, 0.4], [0, 2.75, 52.3], post, { collide: false });
  b.sign("rules", ["球場使用心得", "試合は 九回まで", "十回以降は 参加しないこと"], [1.0, 0.6], [-9.4, 1.6, -2.7], Math.PI, { bg: "#f0ecd8", fg: "#301808", glow: 0.25 });
  for (const [i, x] of [[1, -20], [2, 0], [3, 20]] as const) {
    b.box(`flood-pole-${i}`, [0.3, 14, 0.3], [x, 7, 40], post, { collide: false });
    b.lamp("flood", [x, 13, 38], "#f4f8ff", 1.2, 40, true);
  }
  const st = { skin: "#aab0aa", cloth: "#e0e0d8", hair: "#060606", eyes: "#000000", longHair: false, height: 1.0 };
  const spots: Array<[string, number, number]> = [["field1", 0, 18], ["field2", 12, 14], ["field3", 0, 25], ["field4", -12, 14], ["field5", -6, 22], ["field6", 0, 44]];
  for (const [n, x, z] of spots) {
    const f = b.figure(n, [x, 0, z], st, false);
    f.rotation.y = Math.atan2(-x - 8, -z + 2);
  }
  const batter = b.figure("batter", [0.5, 0, 1.0], { ...st, cloth: "#202838", height: 1.05 }, false);
  batter.rotation.y = Math.PI / 2;
  b.box("bat", [0.06, 0.9, 0.06], [-0.0, 0.5, 1.0], wood, { collide: false }).setEnabled(false);
  return {};
};
