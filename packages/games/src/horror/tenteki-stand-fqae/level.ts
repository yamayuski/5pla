import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 病棟の廊下（x=-2〜2, z=0〜22）。点滴スタンド stand-1〜4（廊下に点在、後半を非表示）、
 * ナースステーション counter、病室札 room-sign、非常口 exit-door。人影 patient は車椅子側、nurse は廊下の奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9aa09a");
  const wall = b.mat("#d8dcd4");
  const ceil = b.mat("#eceeea");
  b.room("ward", [0, 0, 11], 4, 22, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a8a4a"), { locked: true, interactive: false });
  const pole = b.mat("#b8bcc0");
  const bag = b.mat("#c82828");
  for (let i = 0; i < 4; i++) {
    const x = i % 2 === 0 ? -1.3 : 1.3;
    const z = 5 + i * 3.5;
    b.register("stand-" + (i + 1), b.cylinder("stand-" + (i + 1), 1.9, 0.06, [x, 0.95, z], pole, { collide: false }));
    b.box("bag-" + (i + 1), [0.15, 0.3, 0.05], [x, 1.7, z], bag, { collide: false });
  }
  b.register("counter", b.box("counter", [2.2, 1.0, 0.6], [0, 0.5, 12], b.mat("#c8c4b8")));
  b.sign("room-sign", ["四〇四号室", "面会時間　終了"], [0.7, 0.4], [-1.95, 1.8, 9], Math.PI / 2, { bg: "#f0f0e8", fg: "#222" });
  b.sign("count", ["点滴スタンド　使用中　三本"], [1.0, 0.3], [0, 2.3, 21.9], Math.PI, { bg: "#101010", fg: "#6af", glow: 0.7 });
  b.lamp("ward", [0, 2.5, 5], "#e8f4f0", 0.5, 7, true);
  b.lamp("ward", [0, 2.5, 12], "#e8f4f0", 0.5, 7, true);
  b.lamp("ward", [0, 2.5, 18], "#e8f4f0", 0.5, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("patient", [1.0, 0, 16], { ...fig, cloth: "#c8d4e0", longHair: true }, false).rotation.y = Math.PI;
  b.figure("nurse", [0, 0, 20.5], { ...fig, cloth: "#f0f0f0", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
