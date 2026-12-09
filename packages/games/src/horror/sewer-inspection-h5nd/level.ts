import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 市の下水幹線の点検通路（通路 x=-2.2〜2.2, z=0〜40。中央の水路 x=-0.8〜0.8 は浅い水、両側 0.8〜2.2 が歩ける通路、天井はアーチ状の箱）。
 * 入口 z=0 のマンホール梯子 ladder-in（戻れなくなる蓋 hatch は z=1.5 の天井）、z=10・22・34 に点検バルブ valve-1〜3（調べる）、
 * 突き当たり z=39 に出口の梯子 ladder-out（調べる）。検知器の警告ランプ wall-lamp。
 * 人影 diver（水路の奥）、crawler（最後に通路の突き当たり）。灯り group tunnel（z=6, 18, 30）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const conc = b.mat("#4a4c4a");
  const dark = b.mat("#222422");
  const water = b.mat("#0a1410", { alpha: 0.85, specular: 0.9 });
  const rust = b.mat("#6a3a20", { specular: 0.3 });

  b.box("walk-l", [1.4, 0.3, 40], [-1.5, -0.15, 20], conc);
  b.box("walk-r", [1.4, 0.3, 40], [1.5, -0.15, 20], conc);
  b.box("channel", [1.6, 0.05, 40], [0, -0.6, 20], water, { collide: false }).isPickable = false;
  b.box("channel-bed", [1.6, 0.2, 40], [0, -0.8, 20], dark, { collide: false });
  b.box("wall-l", [0.4, 3.0, 40], [-2.4, 1.5, 20], conc);
  b.box("wall-r", [0.4, 3.0, 40], [2.4, 1.5, 20], conc);
  b.box("arch", [4.8, 0.4, 40], [0, 3.1, 20], dark, { collide: false });
  b.box("start-wall", [4.8, 3.2, 0.3], [0, 1.5, -0.2], conc);
  b.box("end-wall", [4.8, 3.2, 0.3], [0, 1.5, 40.2], conc);
  for (let i = 0; i < 8; i++) {
    b.box(`pipe-${i}`, [4.4, 0.2, 0.2], [0, 2.7, 2 + i * 5], rust, { collide: false });
  }
  const ladIn = b.box("ladder-in", [0.5, 3.0, 0.1], [1.4, 1.5, 0.3], rust, { collide: false });
  b.register("ladder-in", ladIn);
  b.door("hatch", [-1.0, 2.9, 1.5], 2.0, 0.2, 0, rust, { open: true, interactive: false });
  const ladOut = b.box("ladder-out", [0.6, 3.0, 0.1], [1.4, 1.5, 39.7], rust);
  b.register("ladder-out", ladOut);
  b.sign("map", ["下水幹線 点検通路", "単独入坑 禁止", "水位 30cm 以下で巡視"], [1.0, 0.6], [-2.18, 1.7, 3], Math.PI / 2, { bg: "#e8e0c0", fg: "#a01818", glow: 0.25 });
  for (const [i, z] of [[1, 10], [2, 22], [3, 34]] as const) {
    const v = b.box(`valve-${i}`, [0.4, 0.4, 0.15], [2.1, 1.3, z], rust);
    b.register(`valve-${i}`, v);
    b.sign(`valve-tag-${i}`, [`バルブ ${i}`, "開"], [0.35, 0.2], [2.12, 1.0, z - 0.3], -Math.PI / 2, { bg: "#e8e0c0", fg: "#103060", glow: 0.35 });
  }
  b.sign("level-gauge", ["水位  28 cm"], [0.6, 0.2], [-2.18, 1.9, 20], Math.PI / 2, { bg: "#08101a", fg: "#80d8ff", glow: 0.8 });
  const gb = b.sign("level-gauge-b", ["水位  130 cm"], [0.6, 0.2], [-2.17, 1.9, 20], Math.PI / 2, { bg: "#200808", fg: "#ff4040", glow: 1.0 });
  gb.setEnabled(false);
  for (const z of [6, 18, 30]) {
    b.lamp("tunnel", [0, 2.8, z], "#ffe0a0", 0.7, 8, true);
  }
  const diver = b.figure("diver", [0, -0.6, 34], { skin: "#8a9a90", cloth: "#1a2420", hair: "#080c0a", eyes: "#000000", longHair: true, height: 1.0 }, false);
  diver.rotation.y = Math.PI;
  const crawler = b.figure("crawler", [-1.5, 0, 36], { skin: "#a0aca4", cloth: "#2a2a2a", hair: "#060606", eyes: "#000000", longHair: true, height: 1.0 }, false);
  crawler.rotation.y = Math.PI;
  return {};
};
