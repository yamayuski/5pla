import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「屋上の物干し」の演出データ。
 * interact 連鎖、zone 発火、人影 fujin / fujin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sentaku-ya-uragawa-ba5u",
  title: "屋上の物干し",
  intro: [
    "夜の屋上。",
    "遠くで、風の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夜のアパートの屋上。洗濯物を、取り込む。", duration: 5 },
        { type: "objective", text: "物干し竿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sao", label: "物干し竿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sao" }, volume: 0.6 },
        { type: "subtitle", text: "干した覚えのない、白いワンピース。濡れている。裾から、水が、滴る。", duration: 5 },
        { type: "objective", text: "洗濯物を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sentaku2", label: "洗濯物を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "sentaku2" }, volume: 0.6 },
        { type: "subtitle", text: "物干し竿に、あなたの服が、全て、人の形で、干されている。", duration: 5 },
        { type: "objective", text: "給水タンクを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tank", label: "給水タンクを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tank" }, volume: 0.6 },
        { type: "subtitle", text: "給水タンクの中から、ぽちゃり、と、水音。梯子を、登る音。", duration: 5 },
        { type: "objective", text: "非常階段の扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kaidan2", label: "非常階段の扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "kaidan2" }, volume: 0.6 },
        { type: "subtitle", text: "非常階段の扉が、ゆっくり、開く。誰もいない。靴音だけ、近づく。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "洗濯物が、風もないのに、ひらり、と、あなたの方へ、靡いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "fujin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "給水タンクの陰に、白い服の人。洗濯物の、あなたの服を、体に、当てて、笑っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "fujin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "fujin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "fujin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "洗濯物が、一斉に、人の形に膨らむ。白い服の人が、物干し竿を、掴んで、襲いかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "fujin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "fujin2", visible: false },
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
        { type: "lights", group: "sy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "非常階段の扉が、風で、閉まる。屋上の柵の外側に、洗濯物の人影が、並ぶ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "fujin2", visible: true },
        { type: "move", target: "fujin2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "fujin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fujin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fujin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "屋上の物干し",
          text: "「いっしょに、干して」\n翌朝、屋上の物干し竿に、あなたの服が、人の形のまま、干されていた。",
        },
      ],
    })),
  ],
};
