import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「教会の鐘つき」の演出データ。
 * interact 連鎖、zone 発火、人影 shisai / shisai2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoukai-bell-kinshuku-5h85",
  title: "教会の鐘つき",
  intro: [
    "夜の教会。",
    "遠くで、鐘の余韻が、残る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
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
        { type: "subtitle", text: "夜の教会。鐘の綱を、点検する。", duration: 5 },
        { type: "objective", text: "祭壇を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "altar", label: "祭壇を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "altar" }, volume: 0.6 },
        { type: "subtitle", text: "鐘が、また一打。これで、二十八回。あなたの、年齢と、同じ数。", duration: 5 },
        { type: "objective", text: "長椅子を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "nagaisu", label: "長椅子を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nagaisu" }, volume: 0.6 },
        { type: "subtitle", text: "長椅子に、人の形の、へこみが、並んでいる。全員、祭壇ではなく、あなたを、向いている。", duration: 5 },
        { type: "objective", text: "鐘の綱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tsuna", label: "鐘の綱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tsuna" }, volume: 0.6 },
        { type: "subtitle", text: "告解室から、囁き声。「聞こえていますか」。自分の声に、似ている。", duration: 5 },
        { type: "objective", text: "告解室を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kokai", label: "告解室を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "kokai" }, volume: 0.6 },
        { type: "subtitle", text: "祭壇の蝋燭が、一本ずつ、勝手に、灯る。数は、鐘と、同じ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "頭上で、鐘が、小さく、一打。綱は、動いていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shisai", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "祭壇の前に、司祭服の人影。背を向けたまま、祈っている。祈りの言葉が、あなたの名前で、できている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shisai", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shisai", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shisai2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鐘が、一斉に、鳴り響く。振り向いた司祭の顔は、鐘の内側のように、がらんどうだった。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shisai2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shisai2", visible: false },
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
        { type: "lights", group: "kb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "礼拝堂の扉が、重く、閉まる。鐘の音が、礼拝堂を、満たし、逃げ道が、音で、塞がれる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shisai2", visible: true },
        { type: "move", target: "shisai2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shisai2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shisai2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shisai2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "教会の鐘つき",
          text: "「三十」\n翌朝、鐘の綱には、誰の手も、触れていなかった。ただ、告解室の椅子に、あなたの上着が、掛かっていた。",
        },
      ],
    })),
  ],
};
