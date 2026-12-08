import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 山中の雨量観測所（x=-4〜4, z=0〜16）。小屋の中（z=0〜8）と、屋外の観測場（z=8〜16）。記録計 recorder、転倒ます bucket。
 * 雨量表示 gauge、記録紙 chart、人影 hiker（屋外）、dripper（小屋の中）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const wood = b.mat("#6a4a2a");
  const floor = b.mat("#7a6a50");
  const sky = b.mat("#04060c");
  b.room("hut", [0, 0, 4], 6, 8, 2.6, { floor, wall: b.mat("#c8bc98"), ceiling: wood }, ["n"]);
  b.wallWithGap("hn", "x", [0, 0, 8], 6, 2.6, [0, 0.9, 2.0], b.mat("#c8bc98"));
  b.door("hut-door", [-0.45, 0, 8], 0.9, 2.0, 0, wood, { locked: false, interactive: false, open: true });
  b.room("field", [0, 0, 12], 8, 8, 6, { floor: b.mat("#3a4a30"), wall: b.mat("#0c1410"), ceiling: sky }, ["s"]);
  b.box("recorder", [1.2, 1.0, 0.6], [-1.8, 0.5, 0.6], b.mat("#8a8e92"));
  const bucket = b.cylinder("bucket", 1.2, 0.5, [0, 0.6, 12], b.mat("#c8c8c0"));
  b.register("bucket", bucket);
  b.cylinder("pole", 4, 0.1, [2.5, 2, 12], b.mat("#8a8a8a"), { collide: false });

  b.sign("gauge", ["雨量　０．０ｍｍ", "転倒ます　０回"], [0.8, 0.4], [-1.8, 1.5, 0.9], 0, { bg: "#041a08", fg: "#40ff70", glow: 0.7 });
  b.sign("chart", ["記録紙", "０時　〜　６時"], [0.7, 0.45], [2.95, 1.5, 3], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("rule", ["観測所　夜間　一人", "異常　あれば　記入"], [1.2, 0.4], [0, 2.1, 0.12], 0, { bg: "#e8e0c8", fg: "#222" });
  b.sign("field-sign", ["観測場　ここから"], [1.0, 0.3], [0, 2.2, 7.95], 0, { bg: "#e8e0c8", fg: "#222" });

  b.lamp("hut", [0, 2.4, 3], "#ffe8c0", 0.4, 7, true);
  b.lamp("field", [0, 4, 12], "#d0e0ff", 0.4, 9, true).light.setEnabled(false);

  const fig = { skin: "#9aa4a0", cloth: "#4a5a4a", hair: "#060606", eyes: "#000000", height: 1.0 };
  const h = b.figure("hiker", [2.8, 0, 14], { ...fig }, false);
  h.rotation.y = Math.PI;
  const d = b.figure("dripper", [-1.6, 0, 2.5], { ...fig, longHair: true, cloth: "#2a3a4a" }, false);
  d.rotation.y = Math.PI;
  return {};
};
