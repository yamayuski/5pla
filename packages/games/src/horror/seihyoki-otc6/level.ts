import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ホテルの廊下（x=-1.5〜1.5, z=0〜30）。自室 room-5（z=3）、客室扉 door-1〜door-5、突き当たりに製氷機コーナー ice-corner。
 * 部屋番号 plate-1〜plate-5、製氷機 ice-machine、人影 guest（廊下の奥）、housekeeper（製氷機の前）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const carpet = b.mat("#6a3a3a");
  const wall = b.mat("#d8d0b8");
  const ceil = b.mat("#e8e4d4");
  const doorM = b.mat("#7a5a3a");
  b.room("corr", [0, 0, 15], 3, 30, 2.6, { floor: carpet, wall, ceiling: ceil }, []);
  for (let i = 0; i < 5; i++) {
    const z = 6 + i * 4.5;
    const side = i % 2 === 0 ? 1 : -1;
    b.door("door-" + (i + 1), [side * 1.5, 0, z - 0.45], 0.9, 2.0, side > 0 ? -Math.PI / 2 : Math.PI / 2, doorM, { locked: true, interactive: false });
    b.sign("plate-" + (i + 1), ["50" + (i + 1)], [0.3, 0.15], [side * 1.48, 1.6, z + 0.5], side > 0 ? -Math.PI / 2 : Math.PI / 2, { bg: "#c8b888", fg: "#222" });
  }
  const ice = b.box("ice-machine", [1.0, 1.8, 0.6], [0, 0.9, 29.5], b.mat("#8a8e92"));
  b.register("ice-machine", ice);
  b.sign("rule", ["製氷機コーナー", "ご自由に　お使いください"], [1.0, 0.4], [0, 2.0, 29.18], Math.PI, { bg: "#d8e8f0", fg: "#222" });
  b.sign("note", ["お泊まりのお客様", "本日　あなた一名"], [0.8, 0.4], [0, 1.5, 0.12], 0, { bg: "#f4f0d8", fg: "#222" });

  b.lamp("corr", [0, 2.4, 4], "#ffe8c8", 0.4, 8, true);
  b.lamp("corr", [0, 2.4, 13], "#ffe8c8", 0.4, 8, true);
  b.lamp("corr", [0, 2.4, 22], "#ffe8c8", 0.4, 8, true);

  const fig = { skin: "#b8b4ac", cloth: "#3a3a44", hair: "#060606", eyes: "#000000", height: 1.0 };
  const g = b.figure("guest", [0, 0, 20], { ...fig }, false);
  g.rotation.y = 0;
  const h = b.figure("housekeeper", [0, 0, 28.3], { ...fig, cloth: "#e8e8e0", longHair: true }, false);
  h.rotation.y = Math.PI;
  return {};
};
