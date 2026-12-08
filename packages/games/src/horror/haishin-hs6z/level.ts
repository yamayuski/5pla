import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ワンルーム（x=-2.5〜2.5, z=0〜8）。奥（z=7.4）にPCデスクとモニター。西壁（x=-2.5）に押し入れの扉 closet（z=3）。
 * 配信画面のコメント看板 c-1〜c-3 は切り替え表示。人影 hide は押し入れの奥に立つ。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5e52");
  const wall = b.mat("#d0ccc4");
  const ceil = b.mat("#e0dcd4");
  const desk = b.mat("#2a2a2e");
  b.room("room", [0, 0, 4], 5, 8, 2.5, { floor, wall, ceiling: ceil }, ["w"]);
  b.wallWithGap("closet-wall", "z", [-2.5, 0, 4], 8, 2.5, [-1, 1.4, 2.1], wall);
  b.room("closet", [-3.1, 0, 3], 1.2, 1.6, 2.2, { floor: b.mat("#4a4038"), wall: b.mat("#8a8478"), ceiling: ceil }, ["e"]);
  b.door("closet-door", [-2.5, 0, 3.7], 1.4, 2.1, Math.PI / 2, b.mat("#c8c0a8"), { locked: false, interactive: false });
  b.sign("closet-sign", ["押し入れ"], [0.5, 0.16], [-2.47, 1.95, 3], Math.PI / 2 * 1, { bg: "#d8d0b8", fg: "#333" });
  b.box("desk", [2.0, 0.75, 0.8], [0, 0.375, 7.5], desk);
  b.box("chair", [0.5, 0.5, 0.5], [0, 0.25, 6.6], b.mat("#222"));
  b.box("bed", [1.2, 0.5, 2.2], [1.8, 0.25, 2.2], b.mat("#8a6a8a"));
  b.box("ringlight", [0.5, 0.5, 0.05], [0.9, 1.5, 7.3], b.mat("#fff8e0", { emissive: "#fff0c0" }), { collide: false });
  const cm = (n: string, a: string, bgc = "#101820") => {
    const s = b.sign(n, ["同接 " + a.split("|")[0], a.split("|")[1], a.split("|")[2]], [1.3, 0.7], [0, 1.4, 7.05], 0, { bg: bgc, fg: "#8fe0ff", glow: 0.7 });
    s.setEnabled(false);
    return s;
  };
  const c0 = b.sign("c-0", ["同接 3", "こんばんは〜", "今日も部屋のんびり配信"], [1.3, 0.7], [0, 1.4, 7.05], 0, { bg: "#101820", fg: "#8fe0ff", glow: 0.7 });
  const c1 = cm("c-1", "41|ねえ、後ろのドア開いてない？|押し入れ、さっきより開いてる");
  const c2 = cm("c-2", "230|閉めて閉めて|カメラに映ってる 映ってる");
  const c3 = cm("c-3", "1|　|（視聴者 1 名：あなた）", "#200808");
  void c0;
  b.lamp("room", [0, 2.3, 4], "#ffeccc", 0.55, 9, true);
  b.lamp("pc", [0, 1.4, 6.9], "#80c8ff", 0.5, 6, false);
  b.lamp("closet", [-3.1, 2.1, 3], "#ffd090", 0.3, 3, false).light.setEnabled(false);
  const f = b.figure("hide", [-3.3, 0, 3.2], { skin: "#c0bcb2", cloth: "#d8d4cc", hair: "#060606", eyes: "#000000", height: 1.0, longHair: true }, false);
  f.rotation.y = Math.PI / 2 * 1;
  return {};
};
