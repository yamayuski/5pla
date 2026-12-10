import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「お札だらけの階段」の演出データ。
 * お札の壁 ofuda → tesuri → kagami2 → fusuma2 の interact 連鎖、zone 発火のざわめき、人影 fujin / kaii、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "musha-gaeshi-ofuda-b3i6",
  title: "お札だらけの階段",
  intro: [
    "古い貸家の階段。",
    "きしむ、木の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.045, 0.04, 0.035], density: 0.02 },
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
        { type: "subtitle", text: "引っ越し前の貸家。階段を、掃除しながら、上る。", duration: 5 },
        { type: "objective", text: "お札の壁を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ofuda", label: "お札の壁を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ofuda" }, volume: 0.6 },
        { type: "subtitle", text: "一枚、お札が剥がれている。剥がれた跡に、小さな手形。内側から、押した跡。", duration: 5 },
        { type: "objective", text: "手すりを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tesuri", label: "手すりを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tesuri" }, volume: 0.6 },
        { type: "subtitle", text: "手すりに、お札が、巻きつけてある。ほどくと、指の跡が、残る。", duration: 5 },
        { type: "objective", text: "鏡を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagami2", label: "鏡を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kagami2" }, volume: 0.6 },
        { type: "subtitle", text: "踊り場の鏡に映る、あなたの背中。お札が、全面に、貼られている。", duration: 5 },
        { type: "objective", text: "襖を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "fusuma2", label: "襖を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "fusuma2" }, volume: 0.6 },
        { type: "subtitle", text: "二階の襖の内側から、お札を、一枚ずつ、貼る音。ゆっくり、こちらへ、近づく。", duration: 5 },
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
        { type: "subtitle", text: "階段の灯りが、下から、順に、消える。お札が、風もないのに、一斉に、ざわめく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "fujin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "階段の踊り場に、お札まみれの女。顔にも、びっしり、貼られている。", duration: 4 },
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
        { type: "visible", target: "kaii", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "二階の襖が、軋んで開き、お札の塊のような人影が、這い降りてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaii", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaii", visible: false },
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
        { type: "lights", group: "of", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "背中で、お札の剥がれる音が、続く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "of", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaii", visible: true },
        { type: "move", target: "kaii", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaii", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaii" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaii" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "お札だらけの階段",
          text: "「ご入居ありがとうございました」\n翌月、新しい入居者が、階段の壁に、見覚えのない、新しいお札を見つけた。名前の欄に、あなたの名前が書かれていた。",
        },
      ],
    })),
  ],
};
