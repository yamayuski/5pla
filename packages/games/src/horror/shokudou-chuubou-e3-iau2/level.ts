import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉業した社員食堂（x=-6〜6, z=0〜16）。配膳台 haizen, トレー置き tray, 券売機 kenbai, 食器返却口 henkyaku, 搬入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0b0a0");
  const wall = b.mat("#c0c0b0");
  const ceil = b.mat("#5a5a4a");
  b.room("sk", [0, 0, 8.0], 12, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("haizen", b.box("haizen", [4.0, 0.9, 0.8], [0, 0.45, 5], b.mat("#a0a8a8")));
  b.register("tray", b.box("tray", [1.0, 0.1, 0.6], [-4, 0.9, 3], b.mat("#406080")));
  b.register("kenbai", b.box("kenbai", [0.6, 1.5, 0.5], [5, 0.75, 8], b.mat("#505860")));
  b.register("henkyaku", b.box("henkyaku", [1.6, 1.0, 0.6], [-5, 0.5, 12], b.mat("#808888")));
  b.sign("sk-s", ["食堂", "本日の定食　完売　（食券を　お求めください）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#a04020", fg: "#fff4e0" });
  b.lamp("sk", [0, 3.8, 4.8], "#f8f0d0", 0.09, 6, true);
  b.lamp("sk", [0, 3.8, 11.2], "#f8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 14.4], { ...fig, cloth: "#07070a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
