import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製茶工場（x=-3〜3, z=0〜13）。揉捻機 junen, 乾燥機 kansouki, 茶葉の山 chaba, 計量台 keiryoudai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506040");
  const wall = b.mat("#708058");
  const ceil = b.mat("#283018");
  b.room("sc", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080c04"), { locked: true, interactive: false });
  b.register("junen", b.box("junen", [1.4, 1.2, 1.4], [-2.0, 0.6, 3.5], b.mat("#708060")));
  b.register("kansouki", b.box("kansouki", [1.0, 1.6, 1.8], [2.2, 0.8, 5.5], b.mat("#808878")));
  b.register("chaba", b.box("chaba", [1.2, 0.7, 1.0], [-2.1, 0.35, 9], b.mat("#305020")));
  b.register("keiryoudai", b.box("keiryoudai", [0.6, 0.9, 0.5], [2.4, 0.45, 9.5], b.mat("#a0a098")));
  b.sign("sc-s", ["製茶工場", "洗浄中　運転禁止"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#406030", fg: "#f0ffe0" });
  b.lamp("sc", [0, 3.1999999999999997, 3.9], "#d0f0a0", 0.09, 6, true);
  b.lamp("sc", [0, 3.1999999999999997, 9.1], "#d0f0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chamusume", [1.6, 0, 10.8], { ...fig, cloth: "#486838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("chamusume2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
