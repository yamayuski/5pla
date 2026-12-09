import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 貸しボート乗り場（x=-8〜8, z=0〜26）。南の小屋から北へ桟橋 pier（x=-1.2〜1.2, z=4〜24）。両側が水面。
 * ボート boat-1〜boat-6（箱）、料金表 price、数の札 count、人影 rower1〜rower3（ボート上）、swimmer（桟橋の先）。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const plank = b.mat("#7a5a3a");
  const water = b.mat("#102028", { alpha: 0.85 });
  const sky = b.mat("#04060c");
  b.room("lake", [0, 0, 13], 16, 26, 6, { floor: b.mat("#2a3a3a"), wall: b.mat("#0c1418"), ceiling: sky }, []);
  const wl = b.box("water-l", [6.4, 0.3, 20], [-4.4, 0.1, 14], water);
  const wr = b.box("water-r", [6.4, 0.3, 20], [4.4, 0.1, 14], water);
  wl.isPickable = false;
  wr.isPickable = false;
  b.box("pier", [2.4, 0.2, 20], [0, 0.1, 14], plank, { collide: false });
  for (let i = 0; i < 6; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = 7 + Math.floor(i / 2) * 5.5;
    const bt = b.box("boat-" + (i + 1), [1.0, 0.3, 2.2], [side * 2.2, 0.35, z], b.mat("#d8d8d0"), { collide: false });
    b.register("boat-" + (i + 1), bt);
    bt.setEnabled(i < 3);
  }
  b.box("koya", [3, 2.4, 2], [0, 1.2, 1.5], plank);

  b.sign("price", ["貸しボート", "三十分　五百円"], [0.9, 0.4], [0, 1.7, 2.52], Math.PI, { bg: "#e8e0c8", fg: "#222" });
  b.sign("count", ["係留　三艘", "本日の貸出　０"], [0.9, 0.45], [-1.1, 1.0, 4.6], Math.PI / 2, { bg: "#d8e8f0", fg: "#222" });
  b.sign("end", ["桟橋の先　立入禁止"], [1.2, 0.3], [0, 1.5, 23.9], Math.PI, { bg: "#e8c840", fg: "#111" });

  b.lamp("pier", [0, 2.4, 6], "#ffe0a0", 0.6, 9, true);
  b.lamp("pier", [0, 2.4, 14], "#ffe0a0", 0.6, 9, true);
  b.lamp("pier", [0, 2.4, 21], "#ffe0a0", 0.6, 9, true);

  const fig = { skin: "#8a9a9a", cloth: "#2a3a3a", hair: "#040608", eyes: "#000000", height: 0.9, longHair: true };
  const mk = (n: string, x: number, z: number) => {
    const f = b.figure(n, [x, 0.5, z], { ...fig }, false);
    f.rotation.y = Math.PI / 2;
  };
  mk("rower1", -2.2, 7);
  mk("rower2", 2.2, 7);
  mk("rower3", -2.2, 12.5);
  b.figure("swimmer", [0, 0.2, 22.5], { ...fig, height: 1.0 }, false);
  return {};
};
