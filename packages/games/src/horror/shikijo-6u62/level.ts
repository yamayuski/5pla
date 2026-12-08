import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 結婚式場のチャペル（x=-4〜4, z=0〜22）。中央がバージンロード。長椅子 pew-*。祭壇 altar（interact：誓いのベル）。
 * 参列者 g1〜g6（左右）。花嫁 bride が祭壇前。式次第 program。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  b.room("chapel", [0, 0, 11], 8, 22, 5, { floor: b.mat("#8a7a68"), wall: b.mat("#e8e4dc"), ceiling: b.mat("#d8d4cc") }, []);
  b.box("aisle", [1.4, 0.03, 18], [0, 0.015, 11], b.mat("#a02828"), { collide: false });
  for (let i = 0; i < 5; i++) {
    b.box(`pew-l-${i}`, [2.2, 0.5, 0.6], [-2.4, 0.25, 4 + i * 3], b.mat("#5a4030"));
    b.box(`pew-r-${i}`, [2.2, 0.5, 0.6], [2.4, 0.25, 4 + i * 3], b.mat("#5a4030"));
  }
  b.box("altar", [2.0, 1.0, 0.8], [0, 0.5, 20.8], b.mat("#d8d0c0"));
  b.sign("bell", ["誓いのベル", "鳴らす"], [0.6, 0.3], [0, 1.2, 20.38], Math.PI, { bg: "#d8c060", fg: "#221", glow: 0.6 });
  b.sign("program", ["式次第　リハーサル", "新郎　あなた"], [0.9, 0.35], [0, 1.4, 0.15], Math.PI, { bg: "#f8f4ec", fg: "#322", glow: 0.35 });
  b.lamp("chapel", [0, 4.5, 6], "#fff0d0", 0.5, 12, true);
  b.lamp("chapel", [0, 4.5, 16], "#fff0d0", 0.5, 12, true);
  b.lamp("altar", [0, 4.0, 20], "#ff3020", 0.9, 8, true).light.setEnabled(false);
  const st = { skin: "#9ea29a", cloth: "#2a2a30", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  [[-2.4, 7], [2.4, 7], [-2.4, 13], [2.4, 13], [-2.4, 16], [2.4, 16]].forEach(([x, z], i) => {
    b.figure(`g${i + 1}`, [x ?? 0, 0.5, z ?? 0], { ...st, cloth: ["#202028", "#302028", "#282830"][i % 3] ?? "#222" }, false).rotation.y = Math.PI;
  });
  b.figure("bride", [0, 0, 19.6], { ...st, cloth: "#f0ece4", skin: "#a8aca6" }, false).rotation.y = Math.PI;
  return {};
};
