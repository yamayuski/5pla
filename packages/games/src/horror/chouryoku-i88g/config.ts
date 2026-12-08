import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「聴力検査」の演出データ。
 * 照明 group hall / booth / ctrl、技師 tech（最初から表示）/ tech2（ブース内）、扉 booth-door、音源 spk-l / spk-r。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chouryoku-i88g",
  title: "聴力検査",
  intro: [
    "耳鼻科で、聴力検査を受ける。防音ブースに入り、ヘッドホンをつける。",
    "聞こえたら、ボタンを押す。それだけだ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 6] },
  fog: { color: [0.04, 0.05, 0.06], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.2 },
        { type: "subtitle", text: "ガラス越しの技師が、片手を挙げた。ヘッドホンをつけて、始める。", duration: 5 },
        { type: "objective", text: "ブースに入って、音が聞こえたらボタン（E）" },
      ],
    },
    {
      id: "beep1",
      when: { type: "time", at: 20 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "spk-l" }, volume: 0.5 },
        { type: "subtitle", text: "ピッ。左から。", duration: 5 },
      ],
    },
    {
      id: "press1",
      when: { type: "interact", target: "button", label: "ボタンを押す", maxDistance: 3 },
      requires: ["beep1"],
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "……記録、済み。", duration: 5 },
      ],
    },
    {
      id: "beep2",
      when: { type: "time", at: 50 },
      actions: [
        { type: "sound", sound: "chime", at: { node: "spk-r" }, volume: 0.5 },
        { type: "subtitle", text: "ピッ。右から。", duration: 5 },
      ],
    },
    {
      id: "beep3",
      when: { type: "time", at: 80 },
      actions: [
        { type: "sound", sound: "chime", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "ピッ。……後ろ。ヘッドホンは、左右にしか付いていない。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "tech-gone",
      when: { type: "lookAway", target: "tech", minAngleDeg: 70 },
      actions: [
        { type: "visible", target: "tech", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ガラスの向こうの技師が、いない。", duration: 4 },
      ],
    },
    {
      id: "whisper",
      when: { type: "time", at: 120 },
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "「聞こえていますか」――ヘッドホンではなく、耳元のすぐ外から。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "quiet",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "booth", on: false },
        { type: "sound", sound: "breath", at: "behind", volume: 0.7 },
        { type: "fog", density: 0.06, duration: 4 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "音が、全部消えた。無音のなかで、自分の心音だけが聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "back-on",
      when: { type: "after", trigger: "quiet", delay: 4 },
      actions: [
        { type: "lights", group: "booth", on: true },
        { type: "flicker", duration: 0.5 },
        { type: "door", door: "booth-door", state: "close" },
        { type: "sound", sound: "slam", at: { node: "booth-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "ブースの扉が閉まった。外から押さえられている。", duration: 4 },
        { type: "objective", text: "ボタンを押す" },
      ],
    },
    {
      id: "final-beep",
      when: { type: "after", trigger: "back-on", delay: 6 },
      actions: [
        { type: "sound", sound: "chime", at: "behind", volume: 0.9 },
        { type: "subtitle", text: "ピッ。……真後ろ。最後の音。", duration: 4 },
        { type: "heartbeat", bpm: 125 },
      ],
    },
    {
      id: "press-final",
      when: { type: "interact", target: "button", label: "ボタンを押す", maxDistance: 3 },
      requires: ["back-on"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "tech2", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "「聞こえましたね」――耳元で、息がかかった。", duration: 5 },
      ],
    },
    {
      id: "auto-final",
      when: { type: "after", trigger: "back-on", delay: 32 },
      unless: ["press-final", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "tech2", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "ボタンを押さないまま、ブースの中に、もう一人立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tech2", maxAngleDeg: 30, maxDistance: 10 },
      requiresAny: ["press-final", "auto-final"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tech2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tech2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "聴力検査",
          text: "検査結果：異常なし。\n記録には、聴力が「通常の三倍」と記され、翌日から、あなたには、聞こえてはいけない声が聞こえはじめる。",
        },
      ],
    })),
  ],
};
