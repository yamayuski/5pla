import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「工事現場の仮設事務所」の演出データ。
 * 点呼簿 tenko2 → helmet → musen5 → camera9 の interact 連鎖、zone 発火の音の停止、人影 sagyoin / sagyoin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kouji-genba-j6a1",
  title: "工事現場の仮設事務所",
  intro: [
    "夜間工事の現場。",
    "重機の音が、遠くで、止まる。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.04, 0.035], density: 0.03 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜間工事の現場。点呼を、取る。", duration: 5 },
        { type: "objective", text: "点呼簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tenko2", label: "点呼簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tenko2" }, volume: 0.6 },
        { type: "subtitle", text: "点呼簿の十三行目。名前は空欄で、出勤の印だけが、押されている。", duration: 5 },
        { type: "objective", text: "ヘルメット棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "helmet", label: "ヘルメット棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "helmet" }, volume: 0.6 },
        { type: "subtitle", text: "棚のヘルメットが、全て、こちらを向いている。一つだけ、まだ、温かい。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "musen5", label: "無線機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen5" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、「足場、崩れる」。続いて、落下音。現場の、すぐ外だ。", duration: 5 },
        { type: "objective", text: "監視カメラを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "camera9", label: "監視カメラを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "camera9" }, volume: 0.6 },
        { type: "subtitle", text: "カメラの映像。事務所の中に、十三人目が、立っている。映像の中の、あなたの背後に。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "事務所の外の鉄骨を叩く音が、止まる。重機の唸りが、一斉に、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sagyoin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の足場に、作業員が、一人。ヘルメットの下に、顔がない。ずっと、鉄骨を、叩いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sagyoin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sagyoin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sagyoin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥の暗がりから、十三人目が、ゆっくり、歩いてくる。あなたの、ヘルメットを、かぶっている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sagyoin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sagyoin2", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "kg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "暗がりの足音が、事務所の中を、歩き出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sagyoin2", visible: true },
        { type: "move", target: "sagyoin2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sagyoin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sagyoin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "工事現場の仮設事務所",
          text: "「ご安全に」\n翌朝の点呼簿には、あなたの名前が十三行目に記されていた。無事故の日数は、ゼロに戻っていた。",
        },
      ],
    })),
  ],
};
