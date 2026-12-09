import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 学童保育室（x=-5〜5, z=0〜14）。入口（z=0）、玩具棚、絵本コーナー、奥に宿題スペース、窓。
 * 折り紙 ori-1〜ori-5（小さな箱）、名簿 roster、出席札 board、子ども kid（窓際）、mother（入口）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b070");
  const wall = b.mat("#f0e8c8");
  const ceil = b.mat("#f4efe0");
  b.room("room", [0, 0, 7], 10, 14, 2.6, { floor, wall, ceiling: ceil }, []);
  b.door("entrance", [-0.45, 0, 0.1], 0.9, 2.0, 0, b.mat("#d8b878"), { locked: false, interactive: false });
  for (let i = 0; i < 3; i++) {
    b.box("desk-" + i, [1.8, 0.55, 0.9], [-2.6 + i * 2.6, 0.28, 10], b.mat("#d8a868"));
  }
  b.box("toy-shelf", [3.0, 1.2, 0.5], [3.2, 0.6, 0.4], b.mat("#e8a838"));
  const colors = ["#e84a4a", "#4aa8e8", "#e8d84a", "#4ae87a", "#c84ae8"];
  colors.forEach((c, i) => {
    const o = b.box("ori-" + (i + 1), [0.25, 0.2, 0.25], [4.2, 0.1 + 0.0, 3 + i * 1.8], b.mat(c), { collide: false });
    b.register("ori-" + (i + 1), o);
    o.setEnabled(i < 1);
  });
  b.sign("roster", ["本日の利用　１名", "お迎え　母　１７時"], [1.2, 0.5], [0, 1.9, 13.9], Math.PI, { bg: "#fff8e0", fg: "#3a2a1a" });
  b.sign("board", ["出席札　１", "帰宅札　０"], [0.8, 0.4], [-4.95, 1.5, 6], Math.PI / 2, { bg: "#e8f4e0", fg: "#2a4a2a" });
  b.sign("clock", ["午前　一時"], [0.7, 0.3], [4.95, 2.0, 8], -Math.PI / 2, { bg: "#f4f0e0", fg: "#222" });
  b.sign("paper", ["おりがみ　のこり　５まい"], [0.7, 0.3], [4.4, 0.8, 11], -Math.PI / 2, { bg: "#f8f4d8", fg: "#222" });

  b.lamp("room", [-2, 2.4, 4], "#fff0c8", 0.5, 8, true);
  b.lamp("room", [2, 2.4, 10], "#fff0c8", 0.5, 8, true);

  const fig = { skin: "#c8c4ba", cloth: "#e8a8b8", hair: "#060606", eyes: "#000000", height: 0.7 };
  const k = b.figure("kid", [-4.4, 0, 10], { ...fig }, false);
  k.rotation.y = Math.PI / 2;
  const m = b.figure("mother", [0, 0, 1.2], { ...fig, height: 1.0, cloth: "#2a2a34", longHair: true }, false);
  m.rotation.y = Math.PI;
  return {};
};
