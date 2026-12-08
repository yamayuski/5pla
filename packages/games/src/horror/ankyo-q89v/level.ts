import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 暗渠（雨水の大きな管）。細長いトンネル（x=-1.6〜1.6, z=0〜36）。足元に浅い水、天井にマンホールの光 shaft-1〜shaft-5。
 * 点検札 tag-1〜tag-3、人影 walker（先の暗がり）、follower（背後）、梯子口 ladder-sign（出口）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const conc = b.mat("#5a5e5a");
  const wet = b.mat("#2a3a3a");
  const ceil = b.mat("#484c48");
  b.room("culvert", [0, 0, 18], 3.2, 36, 2.8, { floor: wet, wall: conc, ceiling: ceil }, []);
  b.box("ledge", [0.5, 0.25, 34], [1.1, 0.13, 18], conc, { collide: false });

  for (let i = 1; i <= 5; i++) {
    b.lamp("shaft-" + i, [0, 2.5, i * 6], "#a8c8e0", 0.6, 6, true);
  }
  b.sign("tag-1", ["点検済　Ｎｏ．１"], [0.5, 0.2], [1.58, 1.4, 6], -Math.PI / 2, { bg: "#d8d8c0", fg: "#222" });
  b.sign("tag-2", ["点検済　Ｎｏ．２"], [0.5, 0.2], [1.58, 1.4, 18], -Math.PI / 2, { bg: "#d8d8c0", fg: "#222" });
  b.sign("tag-3", ["点検済　Ｎｏ．５"], [0.5, 0.2], [1.58, 1.4, 30], -Math.PI / 2, { bg: "#d8d8c0", fg: "#222" });
  b.sign("start", ["暗渠　点検口", "入場者　一名"], [0.9, 0.4], [0, 1.6, 0.1], 0, { bg: "#e8e4d0", fg: "#222" });
  b.sign("ladder-sign", ["梯子　出口"], [0.8, 0.3], [0, 2.0, 35.9], Math.PI, { bg: "#0c6a2c", fg: "#fff", glow: 0.6 });

  const fig = { skin: "#9aa49e", cloth: "#2a2e2e", hair: "#06080a", eyes: "#000000", height: 1.0 };
  b.figure("walker", [0, 0, 29], { ...fig, cloth: "#e0b030" }, false);
  const f = b.figure("follower", [0, 0, 8], { ...fig, longHair: true }, false);
  f.rotation.y = Math.PI;
  return {};
};
