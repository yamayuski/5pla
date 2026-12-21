import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉館後の美術館の展示室（x=-3〜3, z=0〜14）。肖像画 shouzou, 額縁 gakubuchi, 監視員席 kanshi, 順路の看板 junro, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706858");
  const wall = b.mat("#908878");
  const ceil = b.mat("#201c18");
  b.room("bj", [0, 0, 7.0], 6, 14, 4.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060504"), { locked: true, interactive: false });
  b.register("shouzou", b.box("shouzou", [1.0, 1.4, 0.1], [-2.9, 1.8, 4], b.mat("#403020")));
  b.register("gakubuchi", b.box("gakubuchi", [1.2, 0.9, 0.1], [2.9, 1.8, 7], b.mat("#c0a040")));
  b.register("kanshi", b.box("kanshi", [0.5, 0.5, 0.5], [2.0, 0.25, 2], b.mat("#303030")));
  b.register("junro", b.box("junro", [0.4, 1.2, 0.05], [0, 0.6, 10], b.mat("#e8e0d0")));
  b.sign("bj-s", ["展示室", "常設展　順路　→　（立入禁止）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#403830", fg: "#f8f0e0" });
  b.lamp("bj", [0, 4.0, 4.2], "#f0e8d8", 0.09, 6, true);
  b.lamp("bj", [0, 4.0, 9.799999999999999], "#f0e8d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bj-hito", [-2.0, 0, 11.0], { ...fig, cloth: "#0c0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bj-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
