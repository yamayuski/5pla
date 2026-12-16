import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 標本室（x=-3〜3, z=0〜11）。ホルマリン瓶の棚 hin, 標本台帳 daichou, 顕微鏡 kenbikyo, 冷凍庫 reitou, 研究棟の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8b0a0");
  const wall = b.mat("#b8c0b0");
  const ceil = b.mat("#586050");
  b.room("dh", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020302"), { locked: true, interactive: false });
  b.register("hin", b.box("hin", [1.6, 1.6, 0.5], [-2.0, 0.8, 3.0], b.mat("#80a080")));
  b.register("daichou", b.box("daichou", [0.5, 0.1, 0.4], [1.5, 0.9, 4.5], b.mat("#d0d0c0")));
  b.register("kenbikyo", b.box("kenbikyo", [0.4, 0.6, 0.4], [-2.5, 0.9, 6.5], b.mat("#202020")));
  b.register("reitou", b.box("reitou", [1.2, 1.0, 0.8], [2.2, 0.5, 8.5], b.mat("#d0d8e0")));
  b.sign("dh-s", ["標本室", "標本の　持ち出し　厳禁"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#206040", fg: "#f0fff0" });
  b.lamp("dh", [0, 2.8, 3.3], "#e0ffd0", 0.09, 6, true);
  b.lamp("dh", [0, 2.8, 7.699999999999999], "#e0ffd0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dh-hito", [0.0, 0, 9.6], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dh-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
