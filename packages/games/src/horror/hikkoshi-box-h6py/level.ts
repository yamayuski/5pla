import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 引っ越し翌日のワンルーム（x=-3〜3, z=0〜9）。玄関（z=0）、キッチン（z=1〜3）、居室。
 * 段ボール box-1〜box-4 と box-x（増える箱・最初は非表示）、窓 win、クローゼット closet、人影 resident（クローゼット内）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b89c70");
  const wall = b.mat("#e4e0d4");
  const ceil = b.mat("#f0ece0");
  const cardboard = b.mat("#b08850");
  const tape = b.mat("#d8c8a0");
  b.room("room", [0, 0, 4.5], 6, 9, 2.4, { floor, wall, ceiling: ceil }, []);
  b.door("front", [-0.45, 0, 0.1], 0.9, 2.0, 0, b.mat("#9a8a70"), { locked: false, interactive: false });
  b.box("closet-body", [2.0, 2.2, 0.6], [1.9, 1.1, 8.65], b.mat("#d8d0b8"));

  const pos: Array<[number, number]> = [[-2, 2.5], [-2, 5], [-0.5, 7.5], [1.5, 4.5]];
  pos.forEach(([x, z], i) => {
    const m = b.box("box-" + (i + 1), [0.7, 0.55, 0.6], [x ?? 0, 0.28, z ?? 0], cardboard);
    b.register("box-" + (i + 1), m);
    b.box("tape-" + (i + 1), [0.1, 0.01, 0.6], [x ?? 0, 0.56, z ?? 0], tape, { collide: false });
  });
  const bx = b.box("box-x", [0.7, 0.55, 0.6], [0, 0.28, 3.5], cardboard);
  b.register("box-x", bx);
  bx.setEnabled(false);

  b.sign("win", ["窓（カーテン無し）"], [1.0, 0.8], [0, 1.4, 8.95], Math.PI, { bg: "#0a0e18", fg: "#2a3040", glow: 0.25 });
  b.sign("list", ["荷物リスト　十個", "開封済　０／１０"], [0.8, 0.5], [-2.95, 1.5, 4], Math.PI / 2, { bg: "#f8f4e0", fg: "#222" });
  b.sign("closet", ["クローゼット"], [0.8, 0.2], [1.9, 2.0, 8.3], Math.PI, { bg: "#d8d0b8", fg: "#222" });
  b.sign("label", ["ワレモノ　注意", "差出人：あなた"], [0.5, 0.3], [-2.0, 0.9, 5.0], 0, { bg: "#f0e0b0", fg: "#822" }).setEnabled(false);

  b.lamp("room", [0, 2.2, 3], "#fff0d0", 0.5, 8, true);
  b.lamp("room", [0, 2.2, 7], "#fff0d0", 0.5, 8, true);

  const fig = { skin: "#c0bcb0", cloth: "#d0d0d0", hair: "#060606", eyes: "#000000", height: 1.0, longHair: true };
  const r = b.figure("resident", [1.9, 0, 8.3], { ...fig }, false);
  r.rotation.y = Math.PI;
  return {};
};
