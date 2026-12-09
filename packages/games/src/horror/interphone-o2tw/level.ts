import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 一人暮らしの部屋（x=-3〜3, z=0〜10）。玄関（z=9〜10）、モニター付きインターホン intercom（看板）。
 * 玄関ドア front-door（z=10、北）、のぞき穴 peep、郵便受け mail、人影 v1〜v3（モニターの映像ではなくドアの外）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0a080");
  const wall = b.mat("#e0dccc");
  const ceil = b.mat("#eeeadc");
  b.room("flat", [0, 0, 5], 6, 10, 2.5, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("front-wall", "x", [0, 0, 10], 6, 2.5, [0, 0.9, 2.0], wall);
  b.door("front-door", [-0.45, 0, 10], 0.9, 2.0, 0, b.mat("#7a7a78"), { locked: true, interactive: false });
  b.room("corridor", [0, 0, 12], 6, 4, 2.5, { floor: b.mat("#6a6a68"), wall: b.mat("#a8a8a0"), ceiling: ceil }, ["s"]);
  b.box("bed", [1.4, 0.4, 2.0], [-2, 0.2, 1.5], b.mat("#6a7a9a"));
  b.box("table", [1.2, 0.7, 0.7], [1.8, 0.35, 3.5], b.mat("#8a6a40"));

  b.sign("intercom", ["インターホン", "来客：なし"], [0.5, 0.4], [1.2, 1.4, 9.95], Math.PI, { bg: "#0a1a1a", fg: "#7fe0c0", glow: 0.7 });
  b.sign("peep", ["のぞき穴"], [0.3, 0.2], [-0.2, 1.6, 9.95], Math.PI, { bg: "#d8d4c0", fg: "#222" });
  b.sign("mail", ["郵便受け　０通"], [0.4, 0.2], [0.6, 0.9, 9.95], Math.PI, { bg: "#c8c8c0", fg: "#222" });
  b.sign("calendar", ["今日　不在　不在　不在"], [0.8, 0.5], [-2.95, 1.5, 5], Math.PI / 2, { bg: "#f8f4e0", fg: "#222" });

  b.lamp("flat", [0, 2.3, 3], "#ffe8c0", 0.4, 8, true);
  b.lamp("flat", [0, 2.3, 8], "#ffe8c0", 0.4, 6, true);
  b.lamp("corr", [0, 2.3, 12], "#d0e0ff", 0.4, 6, true);

  const fig = { skin: "#b8b4ac", cloth: "#2a2a32", hair: "#060606", eyes: "#000000", height: 1.0 };
  const v = (n: string, z: number) => {
    const f = b.figure(n, [0, 0, z], { ...fig }, false);
    f.rotation.y = Math.PI;
  };
  v("v1", 15);
  v("v2", 14);
  v("v3", 12.6);
  return {};
};
