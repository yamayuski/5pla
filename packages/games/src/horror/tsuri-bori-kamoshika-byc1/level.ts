import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山間の管理釣り堀の事務小屋（x=-3〜3, z=0〜12）。釣り竿 sao, 生簀 isu, 餌箱 esa, 魚拓 gyotaku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4c48");
  const wall = b.mat("#4a5a56");
  const ceil = b.mat("#141c1a");
  b.room("tb", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040808"), { locked: true, interactive: false });
  b.register("sao", b.box("sao", [0.06, 2.0, 0.06], [-2.6, 1.0, 3], b.mat("#706040")));
  b.register("isu", b.box("isu", [1.8, 0.1, 1.4], [1.6, 0.05, 5.5], b.mat("#204040")));
  b.register("esa", b.box("esa", [0.4, 0.3, 0.3], [-2.4, 0.15, 8.5], b.mat("#807050")));
  b.register("gyotaku", b.box("gyotaku", [0.6, 0.4, 0.04], [2.9, 1.5, 10.4], b.mat("#e8e0d0")));
  b.sign("tb-s", ["事務小屋", "本日の釣果　未集計"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#243630", fg: "#d8fff0" });
  b.lamp("tb", [0, 2.5999999999999996, 3.5999999999999996], "#b0e0d0", 0.09, 6, true);
  b.lamp("tb", [0, 2.5999999999999996, 8.399999999999999], "#b0e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tsuri-hito", [1.6, 0, 9.6], { ...fig, cloth: "#0c1412", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tsuri-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
