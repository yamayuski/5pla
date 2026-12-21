import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「教会の鍵当番」の演出データ。
 * interact 連鎖、zone 発火、人影 shinja / shinja2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoukai-kagiya-shinya-tjqr",
  title: "教会の鍵当番",
  intro: [
    "夜の教会の礼拝堂。",
    "遠くで、風が、扉を、鳴らす。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "夜の教会。礼拝堂を、施錠して回る。", duration: 5 },
        { type: "objective", text: "長椅子を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "benchC", label: "長椅子を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "benchC" }, volume: 0.6 },
        { type: "subtitle", text: "長椅子に、見慣れない人影が、一つ。施錠するたび、一人ずつ、増える。", duration: 5 },
        { type: "objective", text: "祭壇を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "saidan", label: "祭壇を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "saidan" }, volume: 0.6 },
        { type: "subtitle", text: "祭壇の聖書が、開いている。開かれたページに、あなたの名前が、記されている。", duration: 5 },
        { type: "objective", text: "鍵束を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagiC", label: "鍵束を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kagiC" }, volume: 0.6 },
        { type: "subtitle", text: "鍵束の鍵が、一本、増えている。見たことのない、小さな鍵。", duration: 5 },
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
        { type: "sound", sound: "whisper", at: { node: "kokai" }, volume: 0.6 },
        { type: "subtitle", text: "告解室の格子の向こうから、「話してください」と、声。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鐘が、一度だけ、鳴る。誰も、綱を、引いていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shinja", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "長椅子の列に、黒い服の人影。深く、頭を垂れ、祈っている。さっきは、誰も、座っていなかった。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shinja", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shinja", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shinja2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての信者が、一斉に顔を上げる。顔は、全て、あなた。祭壇の方から、「アーメン」と、囁く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shinja2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shinja2", visible: false },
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
        { type: "lights", group: "kc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "礼拝堂の扉が、全て、外から、施錠される。祈りの声が、重なる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shinja2", visible: true },
        { type: "move", target: "shinja2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shinja2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shinja2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shinja2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "教会の鍵当番",
          text: "「迷える子羊よ」\n翌朝、礼拝堂の長椅子に、一人分の、場所が空いていた。鍵束は、告解室の前に置かれ、あなたの名前が、書かれていた。",
        },
      ],
    })),
  ],
};
