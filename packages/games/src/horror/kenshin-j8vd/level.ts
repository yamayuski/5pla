import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 団地の階段室と共用廊下（x=-1.2〜1.2, z=0〜18）。壁面にメーターボックス m101〜m105（interact）。
 * 空室の扉 vacant の覗き窓。人影 resident は廊下の奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6860");
  const wall = b.mat("#b8b4a4");
  const ceil = b.mat("#c8c4b4");
  b.room("corr", [0, 0, 9], 2.4, 18, 2.5, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("end-wall", "x", [0, 0, 18], 2.4, 2.5, [0, 1.0, 2.1], wall);
  b.door("vacant", [-0.5, 0, 18], 1.0, 2.1, 0, b.mat("#7a6a58"), { locked: true, interactive: false });
  b.sign("vacant-sign", ["空室", "（立入禁止）"], [0.5, 0.3], [0, 1.8, 17.95], 0, { bg: "#d8d0b0", fg: "#222", glow: 0.3 });
  const nums = ["101", "102", "103", "104", "105"];
  nums.forEach((n, i) => {
    const z = 2.5 + i * 3.0;
    const side = i % 2 ? 1 : -1;
    b.box(`mbox-${n}`, [0.12, 0.5, 0.4], [side * 1.14, 1.4, z], b.mat("#8a8a8a"), { collide: false });
    b.sign(`m${n}`, [`${n}`, ["1204", "0877", "9901", "0000", "????"][i] ?? ""], [0.34, 0.24], [side * 1.07, 1.4, z], side > 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#202820", fg: "#80ff90", glow: 0.7 });
  });
  b.sign("memo", ["検針メモ", "全戸　百五　まで"], [0.6, 0.3], [0, 1.6, 0.2], Math.PI, { bg: "#e8e0c8", fg: "#222", glow: 0.15 });
  b.lamp("corr", [0, 2.3, 3], "#d8e8c0", 0.45, 7, true);
  b.lamp("corr", [0, 2.3, 9], "#d8e8c0", 0.45, 7, true);
  b.lamp("corr", [0, 2.3, 15], "#d8e8c0", 0.45, 7, true);
  b.lamp("vac", [0, 2.2, 19.4], "#fff0c0", 0.9, 4, true).light.setEnabled(false);
  b.room("vroom", [0, 0, 19.8], 2.4, 3.6, 2.5, { floor, wall: b.mat("#8a8272"), ceiling: ceil }, ["s"]);
  const st = { skin: "#a8aca4", cloth: "#38302c", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("resident", [0, 0, 14.5], st, false).rotation.y = Math.PI;
  b.figure("vac-fig", [0, 0, 20.6], { ...st, cloth: "#c8c4b8" }, false).rotation.y = Math.PI;
  return {};
};
