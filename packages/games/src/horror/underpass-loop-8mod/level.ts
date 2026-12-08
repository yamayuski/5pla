import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 駅前の地下連絡通路。細長い一本道（x=-1.5〜1.5, z=0〜36）。突端の壁に出口の扉 exit-door と案内 exit-sign。
 * 扉を開けるたびにフック toStart で始点へ戻される（ループ）。周回ごとに壁のポスター poster-a/b/c と
 * 人影 walker の位置が変わる。蛍光灯 group tube は z=5, 14, 23, 32。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a64");
  const wall = b.mat("#b4b8ac");
  const tile = b.mat("#8a9088");

  b.room("tunnel", [0, 0, 18], 3, 36, 2.6, { floor, wall, ceiling: tile }, []);
  const exitDoor = b.box("exit-door", [1.2, 2.1, 0.1], [0, 1.05, 35.9], b.mat("#2a4a3a", { specular: 0.3 }));
  b.register("exit-door", exitDoor);
  b.sign("exit-sign", ["非常口  EXIT", "← 駅前広場 へ"], [1.2, 0.4], [0, 2.35, 35.85], 0, { bg: "#0a3a1a", fg: "#80ff90", glow: 0.9 });
  b.sign("back-sign", ["通行止め", "この先 立入禁止"], [1.0, 0.4], [0, 1.6, 0.12], Math.PI, { bg: "#2a2a2a", fg: "#ffd030", glow: 0.3 });
  for (let i = 0; i < 4; i++) {
    b.lamp("tube", [0, 2.45, 5 + i * 9], "#dfeee0", 0.7, 9, true);
  }
  // 壁のポスター（周回で変化）
  b.sign("poster-a", ["迷子のお知らせ", "ゆうとくん（六歳）", "赤い帽子の男の子"], [0.8, 0.9], [-1.46, 1.5, 15], Math.PI / 2, { bg: "#f0ecd8", fg: "#402010", glow: 0.15 });
  const posterB = b.sign("poster-b", ["迷子のお知らせ", "ゆうとくん（　　　）", "（顔写真の部分が黒く塗られている）"], [0.8, 0.9], [-1.45, 1.5, 15], Math.PI / 2, { bg: "#e8e0c8", fg: "#200808", glow: 0.15 });
  const posterC = b.sign("poster-c", ["みつけた", "みつけた", "みつけた"], [0.8, 0.9], [-1.44, 1.5, 15], Math.PI / 2, { bg: "#300808", fg: "#ff3030", glow: 0.5 });
  posterB.setEnabled(false);
  posterC.setEnabled(false);
  for (let i = 0; i < 5; i++) {
    b.sign(`ad-${i}`, ["広告", ["ホテル", "居酒屋", "塾", "不動産", "保険"][i]], [0.7, 0.5], [1.46, 1.5, 6 + i * 6], -Math.PI / 2, { bg: "#d0d8e0", fg: "#202830", glow: 0.1 });
  }
  const walker = b.figure(
    "walker",
    [0, 0, 30],
    { skin: "#bcc0b8", cloth: "#202030", hair: "#060606", eyes: "#000000", longHair: false, height: 1.0 },
    false,
  );
  walker.rotation.y = Math.PI;
  const chaser = b.figure(
    "chaser",
    [0, 0, 0.9],
    { skin: "#c8ccc4", cloth: "#d8d0c0", hair: "#060606", eyes: "#000000", longHair: true, height: 1.0 },
    false,
  );

  return {
    custom: {
      toStart: (g) => {
        g.camera.position.x = 0;
        g.camera.position.z = 1.6;
        g.camera.rotation.y = 0;
      },
      poster2: () => {
        posterB.setEnabled(true);
      },
      poster3: () => {
        posterB.setEnabled(false);
        posterC.setEnabled(true);
      },
    },
  };
};
