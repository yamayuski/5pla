import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 住宅街の一本道（x=-5〜5, z=0〜30）。道の両側に家の壁、玄関は東西に三軒ずつ。
 * 表札 plate-1〜plate-4、玄関 door-1〜door-3、街灯 street（group）、人影 neighbor（家の戸口）、last（最後の家の主）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const road = b.mat("#3a3c40");
  const hedge = b.mat("#243a28");
  const wallM = b.mat("#8a8470");
  const sky = b.mat("#06080e");
  const doorM = b.mat("#6a4a30");

  b.room("street", [0, 0, 15], 10, 30, 6, { floor: road, wall: b.mat("#10141a"), ceiling: sky }, []);
  const hs: Array<[number, number]> = [[-3.5, 6], [3.5, 14], [-3.5, 21], [3.5, 28]];
  hs.forEach(([x, z], i) => {
    b.box("house-" + (i + 1), [3, 3.6, 5], [x ?? 0, 1.8, z ?? 0], wallM);
  });
  b.door("door-1", [-1.95, 0, 5.5], 0.9, 2.0, -Math.PI / 2, doorM, { locked: true, interactive: false });
  b.door("door-2", [1.95, 0, 14.45], 0.9, 2.0, Math.PI / 2, doorM, { locked: true, interactive: false });
  b.door("door-3", [-1.95, 0, 21.45], 0.9, 2.0, Math.PI / 2, doorM, { locked: true, interactive: false });
  b.sign("plate-1", ["田　村"], [0.4, 0.2], [-1.93, 1.6, 6.6], -Math.PI / 2, { bg: "#e8e0c8", fg: "#222" });
  b.sign("plate-2", ["田　村"], [0.4, 0.2], [1.93, 1.6, 13.4], Math.PI / 2, { bg: "#e8e0c8", fg: "#222" });
  b.sign("plate-3", ["田　村"], [0.4, 0.2], [-1.93, 1.6, 20.4], -Math.PI / 2, { bg: "#e8e0c8", fg: "#222" });
  b.sign("plate-4", ["あなたの名前"], [0.7, 0.22], [1.93, 1.6, 27.4], Math.PI / 2, { bg: "#e8e0c8", fg: "#222" });
  b.sign("memo", ["回覧板　三軒目まで", "必ず手渡しのこと"], [0.6, 0.35], [0, 1.4, 0.2], 0, { bg: "#f4f0d8", fg: "#222" });
  b.sign("last-sign", ["突き当たり", "町内会館"], [1.2, 0.35], [0, 2.2, 29.9], Math.PI, { bg: "#d8d4c0", fg: "#222" });

  b.lamp("street", [0, 4.5, 4], "#ffe0a0", 0.7, 10, true);
  b.lamp("street", [0, 4.5, 14], "#ffe0a0", 0.7, 10, true);
  b.lamp("street", [0, 4.5, 24], "#ffe0a0", 0.7, 10, true);

  const fig = { skin: "#b8b4ac", cloth: "#3a3a44", hair: "#080808", eyes: "#000000", height: 1.0 };
  const n = b.figure("neighbor", [-1.2, 0, 10], { ...fig, cloth: "#6a5a4a" }, false);
  n.rotation.y = -Math.PI / 2;
  b.figure("last", [0, 0, 28.5], { ...fig, longHair: true }, false);
  return {};
};
