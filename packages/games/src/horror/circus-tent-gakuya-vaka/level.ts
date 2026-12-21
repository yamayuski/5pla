import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** サーカスの楽屋テント（x=-3〜3, z=0〜12）。化粧鏡 kagami、衣装掛け isho、道具箱 dougu、ピエロの笑顔看板 egao、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a2830");
  const wall = b.mat("#8a3840");
  const ceil = b.mat("#6a1820");
  b.room("cr", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#301018"), { locked: true, interactive: false });
  b.register("kagami", b.box("kagami", [1.4, 1.4, 0.06], [-2.95, 1.5, 4], b.mat("#a0b0b8")));
  b.register("isho", b.box("isho", [1.6, 1.6, 0.3], [2.6, 0.9, 6], b.mat("#c8a830")));
  b.register("dougu", b.box("dougu", [1.0, 0.7, 0.7], [-2.2, 0.35, 8], b.mat("#304878")));
  b.register("egao", b.box("egao", [1.2, 1.0, 0.08], [0, 1.8, 11.9], b.mat("#e8e0e0")));
  b.sign("cr-s", ["本日千秋楽", "ご来場ありがとう"], [0.8, 0.4], [2.95, 2.6, 9], -Math.PI / 2, { bg: "#300810", fg: "#ffe070" });
  b.lamp("cr", [0, 2.7, 4], "#ffc8a0", 0.2, 7, true);
  b.lamp("cr", [0, 2.7, 9], "#ffb890", 0.18, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("clown", [-1.8, 0, 8], { ...fig, cloth: "#c83030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("uma", [0, 0, 11.0], { ...fig, cloth: "#f0e8e0", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
