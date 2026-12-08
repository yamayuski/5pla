import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「次の曲」の演出データ。
 * 入口 entry-door（z=0）、調べる対象 karaoke-machine、人影 figure / behind。
 * 照明グループ front（手前）/ back（奥）。
 */
const SCARES = ["stop-karaoke", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "karaoke-lounge",
  title: "次の曲",
  intro: ["閉店後のスナックで、片づけを任された。", "ミラーボールが止まり、モニターだけが青く光る。"],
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
        { type: "subtitle", text: "冷蔵庫の唸り。モニターの待機画面が青く光る。", duration: 5 },
        { type: "objective", text: "グラスを洗って棚に戻す" },
      ],
    },
    {
      id: "anomaly-1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "thud", at: [-3, 0.5, 7], volume: 0.5 },
        { type: "subtitle", text: "カラオケ機が、勝手にピッと曲を受け付けた。", duration: 6 },
      ],
    },
    {
      id: "flicker-1",
      when: { type: "time", at: 120 },
      actions: [
        { type: "flicker", duration: 0.8 },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "heartbeat", bpm: 78 },
        { type: "subtitle", text: "照明が瞬いた。マイクが、カウンターの上に立っていた。", duration: 5 },
      ],
    },
    {
      id: "glimpse",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "ボックス席の暗がりに、ドレス姿の人影が座っていた。", duration: 4 },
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
        { type: "subtitle", text: "店のドアが閉まり、鍵の回る音が響いた。", duration: 5 },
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
        { type: "objective", text: "カラオケの機械を確かめる" },
        { type: "subtitle", text: "照明が落ちた。スピーカーから雑音混じりの前奏が流れ、予約画面が点滅する。", duration: 7 },
      ],
    },
    {
      id: "stop-karaoke",
      when: { type: "interact", target: "karaoke-machine", label: "カラオケ機の電源を切る", maxDistance: 2.6 },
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
          title: "次の曲",
          text: "翌朝、ママはカラオケの履歴に、昨夜の日付で一曲だけ残った記録を見つけた。\n歌い手の欄には、あなたの名前があった。",
        },
      ],
    })),
  ],
};
