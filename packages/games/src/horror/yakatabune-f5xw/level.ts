import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 屋形船の座敷（x=-1.8〜1.8, z=0〜14 の細長い船内）。膳 zen-1〜4（register）、座布団、
 * 提灯 lantern、船首の戸 bow-door、船尾の乗降口 exit-door。人影 guest-1/2、captain は船首。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89060");
  const wall = b.mat("#6a4a30");
  const ceil = b.mat("#4a3020");
  b.room("cabin", [0, 0, 7], 3.6, 14, 2.3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3.6, 2.3, [0, 0.9, 2.0], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.0, 0, b.mat("#8a6a40"), { locked: true, interactive: false });
  for (let i = 0; i < 4; i++) {
    const z = 3 + i * 2.5;
    b.register("zen-" + (i + 1), b.box("zen-" + (i + 1), [0.8, 0.35, 0.5], [i % 2 === 0 ? -1.0 : 1.0, 0.18, z], b.mat("#2a1a14"), { collide: false }));
    b.box("cushion-" + i, [0.5, 0.08, 0.5], [i % 2 === 0 ? -1.0 : 1.0, 0.05, z + 0.6], b.mat("#8a2a2a"), { collide: false });
  }
  b.sign("lantern", ["貸切　一名様"], [0.6, 0.3], [0, 2.0, 13.9], Math.PI, { bg: "#e8b050", fg: "#401800", glow: 0.9 });
  b.sign("roster", ["乗船名簿", "本日　一名"], [0.7, 0.4], [-1.75, 1.5, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("cabin", [0, 2.1, 4], "#ffc880", 0.45, 7, true);
  b.lamp("cabin", [0, 2.1, 10], "#ffb870", 0.4, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("guest-1", [1.0, 0, 5.5], { ...fig, cloth: "#7a5a5a" }, false).rotation.y = -Math.PI / 2;
  b.figure("guest-2", [-1.0, 0, 8.0], { ...fig, cloth: "#4a4a6a", longHair: true }, false).rotation.y = Math.PI / 2;
  b.figure("captain", [0, 0, 13.3], { ...fig, cloth: "#101820" }, false).rotation.y = Math.PI;
  return {};
};
