import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 耳鼻科の聴力検査室。受付ホール（z=0〜5）と防音ブース（x=-2〜2, z=5〜9）、ガラス越しの操作室（z=9〜12）。
 * button（応答ボタン）、spk-l / spk-r（音の出る位置）、人影 tech（操作室の技師）、tech2（ブース内）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#bcc4c4");
  const wall = b.mat("#e8eeee");
  const ceil = b.mat("#f4f8f8");
  const foam = b.mat("#505860");
  const glass = b.mat("#a0c0d0", { alpha: 0.25 });
  const door = b.mat("#d8dcdc");

  b.room("hall", [0, 0, 2.5], 6, 5, 2.6, { floor, wall, ceiling: ceil }, ["n"]);
  b.wallWithGap("hn", "x", [0, 0, 5], 6, 2.6, [0, 0.9, 2.0], wall);
  b.door("booth-door", [-0.45, 0, 5], 0.9, 2.0, 0, door, { locked: false, interactive: false, open: true });
  b.room("booth", [0, 0, 7], 4, 4, 2.6, { floor, wall: foam, ceiling: foam }, ["s", "n"]);
  const gw = b.box("glass", [4, 1.3, 0.06], [0, 1.45, 9], glass, { collide: true });
  gw.isPickable = false;
  b.box("gw-low", [4, 0.8, 0.1], [0, 0.4, 9], foam);
  b.box("gw-top", [4, 0.5, 0.1], [0, 2.35, 9], foam);
  b.box("gw-e", [0.1, 2.6, 4], [2.0, 1.3, 7], foam);
  b.box("gw-w", [0.1, 2.6, 4], [-2.0, 1.3, 7], foam);
  b.room("ctrl", [0, 0, 10.5], 4, 3, 2.6, { floor, wall: foam, ceiling: ceil }, ["s"]);
  b.box("chair", [0.6, 0.5, 0.6], [0, 0.3, 7.2], b.mat("#3a4048"));
  b.box("console", [2.2, 0.9, 0.7], [0, 0.45, 10.4], b.mat("#2c3036"));
  const spkL = b.box("spk-l", [0.2, 0.3, 0.2], [-1.9, 1.8, 7], foam, { collide: false });
  const spkR = b.box("spk-r", [0.2, 0.3, 0.2], [1.9, 1.8, 7], foam, { collide: false });
  b.register("spk-l", spkL);
  b.register("spk-r", spkR);

  b.sign("button", ["聞こえたら", "押してください"], [0.5, 0.3], [0.5, 1.0, 7.4], Math.PI / 2, { bg: "#c8382c", fg: "#fff", glow: 0.4 });
  b.sign("audiogram", ["聴力検査　右耳　左耳", "異常なし　記入者：あなた"], [1.4, 0.5], [-2.95, 1.6, 2.5], Math.PI / 2, { bg: "#f4f4f0", fg: "#222" });
  b.sign("rule", ["検査中は静かに", "ブース内　一名のみ"], [1.0, 0.35], [0, 2.2, 4.95], Math.PI, { bg: "#e8e8e0", fg: "#222" });

  b.lamp("hall", [0, 2.4, 2.5], "#f0f8ff", 0.55, 7, true);
  b.lamp("booth", [0, 2.4, 7], "#d8eaf4", 0.4, 6, true);
  b.lamp("ctrl", [0, 2.4, 10.5], "#e8f4ff", 0.4, 5, true);

  const fig = { skin: "#bcc0b8", cloth: "#e0e8e8", hair: "#080808", eyes: "#000000", height: 1.0 };
  const t1 = b.figure("tech", [0, 0, 10.9], { ...fig }, true);
  t1.rotation.y = Math.PI;
  const t2 = b.figure("tech2", [0, 0, 7.9], { ...fig, longHair: true }, false);
  t2.rotation.y = Math.PI;
  return {};
};
