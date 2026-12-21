import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅構内の立ち食いそば店（x=-2〜2, z=0〜9）。券売機 kenbai, カウンター counter, 麺茹で釜 kama, 丼の山 donburi, 改札側の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0b8a0");
  const wall = b.mat("#7a7260");
  const ceil = b.mat("#d0c8b0");
  b.room("ts", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("kenbai", b.box("kenbai", [0.7, 1.5, 0.5], [-1.5, 0.75, 2.5], b.mat("#a0a0a0")));
  b.register("counter", b.box("counter", [2.4, 0.9, 0.5], [0.8, 0.45, 5], b.mat("#6a5030")));
  b.register("kama", b.box("kama", [0.8, 0.9, 0.8], [1.5, 0.45, 7], b.mat("#808080")));
  b.register("donburi", b.box("donburi", [0.6, 0.6, 0.6], [-1.5, 0.3, 6.5], b.mat("#e0e0d0")));
  b.sign("ts-s", ["店", "本日の営業　終了　　食券　お買い求め　不可"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#503010", fg: "#fff0c0" });
  b.lamp("ts", [0, 2.4, 2.6999999999999997], "#fff4d0", 0.09, 6, true);
  b.lamp("ts", [0, 2.4, 6.3], "#fff4d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ts-hito", [0.0, 0, 7.6], { ...fig, cloth: "#0a0804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ts-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
