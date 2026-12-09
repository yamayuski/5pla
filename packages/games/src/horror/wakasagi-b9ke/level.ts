import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 結氷した湖（x=-12〜12, z=0〜40）。氷上にテント tent（z=14）と釣り穴 hole1〜3。岸の灯り group shore。
 * 穴の看板 hole1〜3（interact）。氷の下の人影 under1〜3 は氷面の下（y=-0.6）。氷上の人影 walker。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const ice = b.mat("#a8c0d0", { alpha: 0.85, specular: 0.9 });
  const under = b.mat("#03070c");
  b.box("ice", [26, 0.3, 44], [0, -0.15, 20], ice);
  b.box("under", [26, 0.1, 44], [0, -1.0, 20], under, { collide: false });
  for (const sx of [-1, 1]) b.box(`wall-${sx}`, [0.3, 3, 44], [sx * 13, 1.5, 20], b.mat("#101418"));
  b.box("wall-n", [26, 3, 0.3], [0, 1.5, 42], b.mat("#101418"));
  b.box("wall-s", [26, 3, 0.3], [0, 1.5, -2], b.mat("#101418"));
  b.box("tent-back", [3, 2, 0.1], [0, 1, 16], b.mat("#3a5a8a"));
  b.box("tent-l", [0.1, 2, 3], [-1.5, 1, 14.5], b.mat("#3a5a8a"));
  b.box("tent-r", [0.1, 2, 3], [1.5, 1, 14.5], b.mat("#3a5a8a"));
  b.box("tent-roof", [3.2, 0.1, 3.2], [0, 2.0, 14.5], b.mat("#3a5a8a"), { collide: false });
  [[-0.7, 14.6], [0.7, 14.6], [0, 8]].forEach(([x, z], i) => {
    b.cylinder(`holering${i + 1}`, 0.05, 0.5, [x ?? 0, 0.03, z ?? 0], b.mat("#05080c"), { collide: false });
    b.sign(`hole${i + 1}`, [`穴 ${i + 1}`, "糸が引いている"], [0.45, 0.2], [x ?? 0, 0.5, (z ?? 0) - 0.35], 0, { bg: "#103050", fg: "#a0e0ff", glow: 0.6 });
  });
  b.sign("rule", ["氷厚 15cm", "穴のそばでは静かに"], [1.2, 0.5], [-3, 1.2, 4], 0, { bg: "#f0f0e8", fg: "#223", glow: 0.3 });
  b.lamp("shore", [0, 3, 2], "#ffe8c0", 0.6, 10, true);
  b.lamp("tent", [0, 1.6, 14.5], "#ffd890", 0.8, 5, true).light.setEnabled(false);
  const st = { skin: "#98a4a8", cloth: "#202838", hair: "#050505", eyes: "#000000", height: 1.0, longHair: true };
  [[-0.7, 14.6], [0.7, 14.6], [0, 8]].forEach(([x, z], i) => {
    b.figure(`under${i + 1}`, [x ?? 0, -0.8, z ?? 0], { ...st, height: 0.45 }, false);
  });
  b.figure("walker", [3, 0, 24], st, false).rotation.y = Math.PI;
  b.figure("tentman", [0, 0, 15.4], { ...st, cloth: "#d86a20" }, false).rotation.y = Math.PI;
  return {};
};
