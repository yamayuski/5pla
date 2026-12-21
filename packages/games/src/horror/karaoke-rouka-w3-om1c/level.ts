import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** カラオケ店の廊下（x=-2〜2, z=0〜18）。ルームの扉 room2, 予約パネル yoyaku, 忘れ物箱 wasure, マイク mic, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a3a5a");
  const wall = b.mat("#7a4a6a");
  const ceil = b.mat("#2a102a");
  b.room("kr2", [0, 0, 9.0], 4, 18, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010001"), { locked: true, interactive: false });
  b.register("room2", b.box("room2", [0.1, 2.0, 1.0], [1.9, 1.0, 5], b.mat("#4a4a58")));
  b.register("yoyaku", b.box("yoyaku", [0.6, 0.8, 0.1], [-1.9, 1.5, 8], b.mat("#206080")));
  b.register("wasure", b.box("wasure", [0.6, 0.5, 0.5], [-1.5, 0.25, 11], b.mat("#a08050")));
  b.register("mic", b.box("mic", [0.1, 0.3, 0.1], [1.5, 1.0, 14], b.mat("#303030")));
  b.sign("kr2-s", ["廊下", "営業時間　終了　（残りの　ご利用時間　〇分）"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#a02080", fg: "#fff0ff" });
  b.lamp("kr2", [0, 2.4, 5.3999999999999995], "#ff90ff", 0.09, 6, true);
  b.lamp("kr2", [0, 2.4, 12.6], "#ff90ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr2-hito", [0.0, 0, 16.4], { ...fig, cloth: "#08040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr2-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
