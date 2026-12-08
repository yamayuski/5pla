import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「仮装じゃない」の演出データ。
 * 店先灯 group shop、出口灯 group end、お菓子の看板 pumpkin1〜4（interact）、人影 c1〜c6 / real / front。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "halloween-k7ob",
  title: "仮装じゃない",
  intro: [
    "ハロウィンの夜の商店街。仮装した人であふれている。",
    "あなたも、猫耳だけ、つけた。",
  ],
  spawn: { position: [0, 1.6, 0.5], lookAt: [0, 1.4, 20] },
  fog: { color: [0.05, 0.03, 0.02], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "ハロウィンの夜の商店街。仮装した人でいっぱいだ。", duration: 5 },
        { type: "objective", text: "商店街を歩いて、出口まで行く" },
      ],
    },
    {
      id: "crowd",
      when: { type: "time", at: 15 },
      actions: [
        { type: "visible", target: "c1", visible: true },
        { type: "visible", target: "c2", visible: true },
        { type: "visible", target: "c3", visible: true },
        { type: "subtitle", text: "仮装の人たちが、通りに立っている。みな、笑顔で、ポーズを、取っている。", duration: 5 },
        { type: "heartbeat", bpm: 66 },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "pumpkin1", label: "お菓子をもらう", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "お菓子をもらった。……「仮装は、してないんですね」と、声をかけられた。", duration: 5 },
      ],
    },
    {
      id: "real-on",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "real", visible: true },
        { type: "visible", target: "c4", visible: true },
        { type: "visible", target: "c5", visible: true },
        { type: "subtitle", text: "人混みの中に、一人だけ、仮装をしていない人がいる。普通の服で、まっすぐ、こちらを見ている。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "real-gone",
      when: { type: "lookAway", target: "real", minAngleDeg: 60 },
      requires: ["real-on"],
      actions: [
        { type: "visible", target: "real", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "見失った。背後の足音が、あなたと同じ歩幅で、ついてくる。", duration: 5 },
      ],
    },
    {
      id: "p2",
      when: { type: "interact", target: "pumpkin2", label: "お菓子をもらう", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "お菓子の袋の中に、小さなメモ。『となりを　見て』。……隣の仮装の人が、いつのまにか、あなたと同じ服を、着ている。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 140 },
      actions: [
        { type: "lights", group: "shop", on: false },
        { type: "visible", target: "c6", visible: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "商店街の灯りが、すべて、消えた。仮装の人たちが、立ち止まって、一斉に、こちらを向いた。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "face", target: "c1" },
        { type: "face", target: "c2" },
        { type: "face", target: "c3" },
        { type: "face", target: "c4" },
        { type: "face", target: "c5" },
        { type: "face", target: "c6" },
        { type: "objective", text: "出口へ走る" },
      ],
    },
    {
      id: "front",
      when: { type: "time", at: 180 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "end", on: true },
        { type: "visible", target: "front", visible: true },
        { type: "face", target: "front" },
        { type: "sound", sound: "whisper", at: { node: "front" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "出口の灯りが点いた。普通の服の人が、立っている。仮装の人たちの中で、ただ一人、笑っていない。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "front", maxAngleDeg: 22, maxDistance: 18 },
      requiresAny: ["front"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "front" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "front" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "仮装じゃない",
          text: "翌朝、商店街のパレード参加者は、百二十名と記録された。\n写真には、百二十一人が、写っていた。一人だけ、仮装をしていなかった。",
        },
      ],
    })),
  ],
};
