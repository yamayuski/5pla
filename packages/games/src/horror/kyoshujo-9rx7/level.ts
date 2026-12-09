import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 教習所のコース（x=-8〜8, z=0〜40）。教習車の運転席視点を再現するため、コース上の看板を順に通過する。
 * 標識 sign1〜sign4（look/interact）。コース中央に人影 pedestrian、助手席の代わりに instructor が後方に出る。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  b.room("course", [0, 0, 20], 12, 40, 6, { floor: b.mat("#3a3a3c"), wall: b.mat("#2a2a30"), ceiling: b.mat("#1a1a22") }, []);
  b.box("line", [0.15, 0.02, 38], [0, 0.01, 20], b.mat("#e8e8c0"), { collide: false });
  [6, 14, 22, 30].forEach((z, i) => {
    const side = i % 2 ? 1 : -1;
    b.sign(`sign${i + 1}`, [["一時停止", "徐行", "歩行者あり", "行き止まり"][i] ?? ""], [0.7, 0.7], [side * 3.0, 1.4, z], side > 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#c02020", fg: "#fff", glow: 0.6 });
  });
  b.sign("card", ["技能教習原簿", "本日の指導員　未登録"], [1.0, 0.4], [0, 1.4, 0.15], Math.PI, { bg: "#f0ecd8", fg: "#222", glow: 0.35 });
  b.lamp("course", [0, 5.0, 8], "#ffe8c0", 0.6, 14, true);
  b.lamp("course", [0, 5.0, 24], "#ffe8c0", 0.5, 14, true);
  b.lamp("end", [0, 4.0, 36], "#ff2010", 0.9, 10, true).light.setEnabled(false);
  const st = { skin: "#9ea29a", cloth: "#2a2a30", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  b.figure("pedestrian", [0, 0, 18], { ...st, cloth: "#c8c8c0" }, false).rotation.y = Math.PI;
  b.figure("instructor", [0, 0, 34], { ...st, cloth: "#203040", longHair: false }, false).rotation.y = Math.PI;
  return {};
};
