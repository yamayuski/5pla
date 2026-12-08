import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 神社の参道（x=-3〜3, z=0〜46）。両側にロープ柵と屋台のテント。賽銭箱 saisen は最奥（z=44）。
 * 列の人影 q1〜q5（前方に並ぶ）。数字看板 num0〜num3（列の人数、切り替え）。鈴 suzu（interact）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const gravel = b.mat("#4a463e");
  const wood = b.mat("#5a2a20");
  b.box("path", [6, 0.1, 50], [0, -0.05, 22], gravel);
  for (const sx of [-1, 1]) {
    b.box(`rope-${sx}`, [0.1, 1.0, 50], [sx * 2.4, 0.5, 22], b.mat("#e8e0c8"), { collide: true });
    b.box(`tent-${sx}`, [3, 2.6, 50], [sx * 5, 1.3, 22], b.mat("#c8b890"), { collide: true });
  }
  b.box("end", [6, 3, 0.4], [0, 1.5, 47], b.mat("#241812"));
  b.box("start", [6, 3, 0.4], [0, 1.5, -2], b.mat("#241812"));
  for (let i = 0; i < 4; i++) {
    b.box(`torii-${i}`, [4.6, 0.3, 0.3], [0, 3.2, 10 + i * 10], wood, { collide: false });
    b.box(`tp-l${i}`, [0.3, 3.2, 0.3], [-2.3, 1.6, 10 + i * 10], wood, { collide: false });
    b.box(`tp-r${i}`, [0.3, 3.2, 0.3], [2.3, 1.6, 10 + i * 10], wood, { collide: false });
  }
  b.box("saisen", [1.8, 0.8, 1.0], [0, 0.4, 44], b.mat("#4a3020"));
  b.sign("suzu", ["鈴を鳴らす"], [0.5, 0.18], [0, 1.6, 43.4], Math.PI, { bg: "#c8a040", fg: "#331", glow: 0.55 });
  const nm = (n: string, t: string, on: boolean) => { const s = b.sign(n, ["最後尾の方の数", t], [0.9, 0.3], [-2.3, 1.7, 3], Math.PI / 2, { bg: "#101010", fg: "#ffcc30", glow: 0.85 }); s.setEnabled(on); };
  nm("num0", "1 2 0 名", true);
  nm("num1", "7 3 名", false);
  nm("num2", "2 名", false);
  nm("num3", "後ろは　0 名", false);
  for (let i = 0; i < 6; i++) b.lamp("lan", [0, 3.0, 4 + i * 8], "#ffb060", 0.4, 8, true);
  b.lamp("shrine", [0, 2.6, 45], "#ff4020", 1.0, 8, true).light.setEnabled(false);
  const st = { skin: "#a8a8a2", cloth: "#c8c0b0", hair: "#050505", eyes: "#000000", height: 1.0 };
  [[-0.6, 9], [0.8, 14], [-0.8, 19], [0.6, 25], [0, 32]].forEach(([x, z], i) => {
    b.figure(`q${i + 1}`, [x ?? 0, 0, z ?? 0], { ...st, longHair: i % 2 === 0, cloth: i % 2 ? "#a83030" : "#d0c8b0" }, false).rotation.y = 0;
  });
  b.figure("back", [0, 0, 1.0], { ...st, cloth: "#101014", longHair: true, height: 1.1 }, false).rotation.y = 0;
  return {};
};
