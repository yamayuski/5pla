import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 一人暮らしのアパート（x=-2〜2, z=0〜10）。掃除機 souji, ソファ sofa, 充電台 juuden, スマホ sumaho, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09890");
  const wall = b.mat("#6a5c50");
  const ceil = b.mat("#c0b8b0");
  b.room("hn", [0, 0, 5.0], 4, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("souji", b.box("souji", [0.5, 0.12, 0.5], [0.0, 0.06, 3], b.mat("#303030")));
  b.register("sofa", b.box("sofa", [1.6, 0.7, 0.8], [-1.0, 0.35, 5], b.mat("#506070")));
  b.register("juuden", b.box("juuden", [0.3, 0.1, 0.2], [1.8, 0.05, 6.5], b.mat("#d0d0d0")));
  b.register("sumaho", b.box("sumaho", [0.15, 0.02, 0.3], [1.2, 0.5, 8], b.mat("#101010")));
  b.sign("hn-s", ["部屋", "お掃除ルート　深夜モード　　稼働中"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#604040", fg: "#fff0f0" });
  b.lamp("hn", [0, 2.3, 3.0], "#ffe8d0", 0.09, 6, true);
  b.lamp("hn", [0, 2.3, 7.0], "#ffe8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hn-hito", [0.0, 0, 8.6], { ...fig, cloth: "#0a0808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hn-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
