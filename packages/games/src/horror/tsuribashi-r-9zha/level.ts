import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 工事現場の仮設トイレ（x=-2〜2, z=0〜11）。個室ドア doa1, 手洗い tearai, 順番待ちのコーン cone, 掲示 keiji, 現場の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7480");
  const wall = b.mat("#525c68");
  const ceil = b.mat("#1e262e");
  b.room("kt2", [0, 0, 5.5], 4, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("doa1", b.box("doa1", [0.9, 2.0, 0.1], [-1.0, 1.0, 4], b.mat("#306090")));
  b.register("tearai", b.box("tearai", [0.6, 0.9, 0.4], [1.5, 0.45, 5.5], b.mat("#a0a8b0")));
  b.register("cone", b.box("cone", [0.3, 0.6, 0.3], [-1.4, 0.3, 7.5], b.mat("#d06020")));
  b.register("keiji", b.box("keiji", [0.9, 0.6, 0.1], [1.0, 1.5, 10.9], b.mat("#d0d0c0")));
  b.sign("kt2-s", ["仮設トイレ", "使用中　順番を　お守りください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#1e262e", fg: "#c8e0f0" });
  b.lamp("kt2", [0, 2.4, 3.3], "#c8e0f0", 0.09, 6, true);
  b.lamp("kt2", [0, 2.4, 7.699999999999999], "#c8e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt2-hito", [0.0, 0, 9.4], { ...fig, cloth: "#030406", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt2-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
