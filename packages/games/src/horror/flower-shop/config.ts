import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「売れ残りの花」の演出データ。
 * 入口 entry-door（z=0）、調べる対象 bouquet、人影 figure / behind。
 * 照明グループ front（手前）/ back（奥）。
 */
const SCARES = ["peek-bouquet", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "flower-shop",
  title: "売れ残りの花",
  intro: ["閉店後の花屋で、売れ残りの花を片付けている。", "バケツに挿した花の香りが濃く漂う。"],
  spawn: { position: [0, 1.6, 2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.02 },
  ambient: { intensity: 0.2, color: [0.85, 0.88, 0.95] },
  flashlight: { enabled: false, intensity: 0.7, angleDeg: 42, range: 12, color: [1, 0.97, 0.9] },
  walkSpeed: 0.09,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "subtitle", text: "花の香り。冷蔵ケースの低い唸りが続く。", duration: 5 },
        { type: "objective", text: "傷んだ花を取り除く" },
      ],
    },
    {
      id: "anomaly-1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "thud", at: [-3, 0.5, 7], volume: 0.5 },
        { type: "subtitle", text: "奥で、花瓶の水がぽちゃりと跳ねた。", duration: 6 },
      ],
    },
    {
      id: "flicker-1",
      when: { type: "time", at: 120 },
      actions: [
        { type: "flicker", duration: 0.8 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 78 },
        { type: "subtitle", text: "電灯が瞬いた。取り除いたはずの萎れた花が、元の場所に戻っていた。", duration: 5 },
      ],
    },
    {
      id: "glimpse",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "花の列の奥に、喪服姿の人影が立っていた。", duration: 4 },
      ],
    },
    {
      id: "glimpse-gone",
      when: { type: "after", trigger: "glimpse", delay: 1.2 },
      actions: [{ type: "visible", target: "behind", visible: false }],
    },
    {
      id: "lock",
      when: { type: "time", at: 200 },
      actions: [
        { type: "door", door: "entry-door", state: "slam" },
        { type: "door", door: "entry-door", state: "lock" },
        { type: "sound", sound: "slam", at: [0, 1.2, 0], volume: 0.9 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "subtitle", text: "店のシャッターが降り、花の香りが一気に濃くなった。", duration: 5 },
      ],
    },
    {
      id: "blackout",
      when: { type: "after", trigger: "lock", delay: 10 },
      actions: [
        { type: "flicker", duration: 1.5 },
        { type: "lights", group: "front", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.05, duration: 5 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 104 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.6 },
        { type: "objective", text: "奥の花束を確かめる" },
        { type: "subtitle", text: "電灯が落ちた。花の香りが噎せるほど濃くなり、奥の花束から衣擦れの音が近づく。", duration: 7 },
      ],
    },
    {
      id: "peek-bouquet",
      when: { type: "interact", target: "bouquet", label: "奥の花束をのぞく", maxDistance: 2.6 },
      requires: ["blackout"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "figure" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "figure" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "売れ残りの花",
          text: "翌朝、店主は花束の中に、名札のついた白い菊を見つけた。\n名札には、あなたの名前が書かれていた。",
        },
      ],
    })),
  ],
};
