import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 1LDKの部屋（x=-4〜4, z=0〜14）。寝室（z=0〜6）と居間（z=6〜14）の間に扉 mid-door。
 * 目覚まし clock-1〜clock-6（看板）、枕元の時計 bedside、窓 win、人影 shade（寝室の窓際）、tall（居間の隅）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8906a");
  const wall = b.mat("#d8d4c4");
  const ceil = b.mat("#e8e4d4");
  const bedM = b.mat("#6a7a9a");
  b.room("bed", [0, 0, 3], 8, 6, 2.5, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("mid", "x", [0, 0, 6], 8, 2.5, [0, 0.9, 2.0], wall);
  b.door("mid-door", [-0.45, 0, 6], 0.9, 2.0, 0, b.mat("#8a7a60"), { locked: false, interactive: false, open: true });
  b.room("living", [0, 0, 10], 8, 8, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.box("bed-frame", [1.8, 0.4, 2.0], [-2.5, 0.2, 1.5], bedM);
  b.box("shelf", [2.0, 1.6, 0.5], [2.5, 0.8, 0.5], b.mat("#6a4a30"));
  b.box("sofa", [2.2, 0.5, 0.9], [2, 0.25, 12.8], b.mat("#8a5a4a"));

  const names = [["clock-1", -3.9, 4, Math.PI / 2], ["clock-2", 3.9, 2, -Math.PI / 2], ["clock-3", 0, 5.9, Math.PI], ["clock-4", -3.9, 9, Math.PI / 2], ["clock-5", 3.9, 10, -Math.PI / 2], ["clock-6", 0, 13.9, Math.PI]] as Array<[string, number, number, number]>;
  names.forEach(([n, x, z, r]) => {
    b.sign(n, ["２：００", "ＡＬＡＲＭ"], [0.4, 0.25], [x, 1.3, z], r, { bg: "#101010", fg: "#ff5a3c", glow: 0.6 });
  });
  b.sign("bedside", ["２：００", "ＡＬＡＲＭ　オフ"], [0.4, 0.25], [-2.5, 0.8, 2.6], Math.PI, { bg: "#101010", fg: "#7a7a7a", glow: 0.2 });
  b.sign("win", ["窓"], [1.0, 0.8], [0, 1.5, 0.05], 0, { bg: "#0a0e18", fg: "#2a3040", glow: 0.25 });

  b.lamp("bed", [0, 2.3, 3], "#e8d8b0", 0.3, 7, true).light.setEnabled(false);
  b.lamp("living", [0, 2.3, 10], "#e8d8b0", 0.3, 8, true).light.setEnabled(false);

  const fig = { skin: "#b8b4ac", cloth: "#2a2a30", hair: "#060606", eyes: "#000000", height: 1.0, longHair: true };
  const s = b.figure("shade", [0, 0, 0.7], { ...fig }, false);
  s.rotation.y = 0;
  const t = b.figure("tall", [-3, 0, 13.3], { ...fig, height: 1.15 }, false);
  t.rotation.y = Math.PI;
  return {};
};
