import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 養殖いかだ（x=-3〜3, z=0〜16 の細長い浮き桟橋）。生簀 net-1〜4（register、水面の枠）、餌箱 feed（register）、
 * 小屋 hut、桟橋への渡り板 gate。人影 diver は生簀の端、standing は小屋の陰。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#2a3038");
  b.room("raft", [0, 0, 8], 6, 16, 3.0, { floor, wall, ceiling: b.mat("#05060e") }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.0], wall);
  b.door("gate", [-0.45, 0, 0], 0.9, 2.0, 0, b.mat("#4a5a5a"), { locked: true, interactive: false });
  for (let i = 0; i < 4; i++) {
    const x = i % 2 === 0 ? -1.7 : 1.7;
    b.register("net-" + (i + 1), b.box("net-" + (i + 1), [1.4, 0.05, 1.6], [x, 0.03, 4 + Math.floor(i / 2) * 4.5 + (i % 2) * 1.2], b.mat("#0a1820"), { collide: false }));
  }
  b.register("feed", b.box("feed", [0.8, 0.6, 0.6], [0, 0.3, 2.5], b.mat("#8a7a60")));
  b.box("hut", [1.4, 2.2, 1.4], [2.2, 1.1, 13.5], b.mat("#8a8a7a"));
  b.sign("count", ["生簀　四面", "給餌　夜間一回"], [1.0, 0.4], [-2.95, 1.6, 3], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("memo", ["いかだ　渡り板は満潮時に外れます"], [1.2, 0.3], [0, 1.8, 15.9], Math.PI, { bg: "#d03030", fg: "#fff" });
  b.lamp("raft", [0, 2.8, 4], "#fff0c0", 0.4, 10, true);
  b.lamp("raft", [0, 2.8, 11], "#fff0c0", 0.4, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("diver", [-1.7, 0, 9], { ...fig, cloth: "#0a1418", longHair: true }, false).rotation.y = Math.PI / 2;
  b.figure("standing", [1.4, 0, 12.5], { ...fig, cloth: "#202830", height: 1.3 }, false).rotation.y = Math.PI;
  return {};
};
