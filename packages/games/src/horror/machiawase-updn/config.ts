import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「待ち合わせの像」の演出データ。
 * 照明 group plaza、時計 clock、スマホ phone、人影 w1〜w4 / friend。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "machiawase-updn",
  title: "待ち合わせの像",
  intro: [
    "終電後の駅前広場。友人と、像の前で待ち合わせ。",
    "メッセージは、「あと十分で着く」。",
  ],
  spawn: { position: [0, 1.6, 1.5], lookAt: [0, 1.5, 12] },
  fog: { color: [0.04, 0.04, 0.06], density: 0.01 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "終電後の駅前広場。友人と、像の前で待ち合わせ。", duration: 5 },
        { type: "objective", text: "像の前で、友人を待つ" },
      ],
    },
    {
      id: "phone",
      when: { type: "interact", target: "phone", label: "スマホを見る", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "「あと十分で着く」。……三十分前も、同じメッセージだった。既読は、つかない。", duration: 5 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 40 },
      actions: [
        { type: "visible", target: "w1", visible: true },
        { type: "subtitle", text: "像の近くに、人が一人。同じように、時計を見ている。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "w1", minAngleDeg: 65 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "w1", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "clock",
      when: { type: "interact", target: "clock", label: "時計を見る", maxDistance: 3 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "w1", visible: true },
        { type: "visible", target: "w2", visible: true },
        { type: "subtitle", text: "午前一時二十分。……時計を見るたびに、時間が、止まっている。人影が、二人。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "w3",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "w3", visible: true },
        { type: "visible", target: "w4", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "気がつくと、四人。みんな、こちらを向かず、あなたと同じ方向を、じっと、見ている。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "move",
      when: { type: "lookAway", target: "w3", minAngleDeg: 65 },
      requires: ["w3"],
      actions: [
        { type: "move", target: "w1", to: [-1.5, 0, 10.5], duration: 4 },
        { type: "move", target: "w2", to: [1.5, 0, 10.5], duration: 4 },
        { type: "move", target: "w3", to: [-1, 0, 14], duration: 4 },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "plaza", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "広場の灯りが、すべて消えた。スマホの画面だけが、光る。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "plaza", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "friend", visible: true },
        { type: "subtitle", text: "遠くに、友人が、手を振っている。……近づいても、距離が、縮まらない。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "友人のところへ向かう" },
      ],
    },
    {
      id: "go",
      when: { type: "zone", center: [0, 1.5, 18], radius: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "move", target: "friend", to: [0, 0, 15], duration: 1.0 },
        { type: "visible", target: "w1", visible: true },
        { type: "visible", target: "w2", visible: true },
        { type: "visible", target: "w3", visible: true },
        { type: "visible", target: "w4", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 1.0 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "友人は、ふっと、目の前まで来て、顔を、覗き込んだ。……友人の顔では、なかった。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["go", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "friend", to: [0, 0, 15], duration: 1.5 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "friend", maxAngleDeg: 25, maxDistance: 16 },
      requiresAny: ["go", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "friend" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "friend" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "待ち合わせの像",
          text: "翌朝、駅前のカメラには、像の前で、時計を見上げて立つ、五人の姿が映っていた。\n友人に電話をすると、「私は、昨夜から、家で寝ていたけど」と、答えた。",
        },
      ],
    })),
  ],
};
