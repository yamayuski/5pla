import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「音楽室のピアノ調律」の演出データ。
 * ピアノ piano → onsa → shouzou → fumen の interact 連鎖、zone 発火の自動演奏、人影 seito3 / kaizuya、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoku-onsha-r30q",
  title: "音楽室のピアノ調律",
  intro: [
    "閉校後の音楽室。",
    "遠くで、ピアノの、単音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.04, 0.03], density: 0.02 },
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
        { type: "subtitle", text: "閉校後の音楽室。ピアノの音を、確認する。", duration: 5 },
        { type: "objective", text: "ピアノを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "piano", label: "ピアノを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "piano" }, volume: 0.6 },
        { type: "subtitle", text: "鍵盤を押す。押していない、半音下の音が、一つ、遅れて、鳴る。", duration: 5 },
        { type: "objective", text: "音叉を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "onsa", label: "音叉を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "onsa" }, volume: 0.6 },
        { type: "subtitle", text: "音叉を鳴らす。四四〇ヘルツのはずが、人の声の、うめき声。", duration: 5 },
        { type: "objective", text: "肖像画を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shouzou", label: "肖像画を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shouzou" }, volume: 0.6 },
        { type: "subtitle", text: "作曲家の肖像画。目が、あなたの方へ、動く。額縁の下に、爪の跡。", duration: 5 },
        { type: "objective", text: "譜面台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "fumen", label: "譜面台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fumen" }, volume: 0.6 },
        { type: "subtitle", text: "譜面。次の音符は、あなたの名前の、音階。弾き終えた人は、一人も、いない。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ピアノが、誰も触れていないのに、鳴り始める。音が、部屋中に、重なっていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seito3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "音楽室の隅の椅子に、女生徒。背を向け、あなたの弾く音に合わせて、首を、傾けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "seito3", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "seito3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kaizuya", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ピアノの蓋の下から、白い手袋の人影。譜面を、胸に抱き、「もう一度」と、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaizuya", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaizuya", visible: false },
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
        { type: "lights", group: "ko2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ピアノの蓋が、ゆっくり、持ち上がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ko2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaizuya", visible: true },
        { type: "move", target: "kaizuya", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaizuya", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaizuya" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaizuya" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "音楽室のピアノ調律",
          text: "「もう一度、最初から」\n翌朝、音楽室のピアノの内部から、あなたの、爪が、見つかった。弦には、髪が、絡みついていた。",
        },
      ],
    })),
  ],
};
