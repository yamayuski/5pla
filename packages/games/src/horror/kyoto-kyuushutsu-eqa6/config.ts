import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「畑の案山子の見張り」の演出データ。
 * interact 連鎖、zone 発火、人影 kakashi-t / kakashi-t2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoto-kyuushutsu-eqa6",
  title: "畑の案山子の見張り",
  intro: [
    "夜の畑。",
    "遠くで、烏が、一声、鳴く。",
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
        { type: "subtitle", text: "夜の畑。案山子を、数えながら、見張る。", duration: 5 },
        { type: "objective", text: "見張り小屋を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "koya2", label: "見張り小屋を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "koya2" }, volume: 0.6 },
        { type: "subtitle", text: "案山子の数が、十一体に、増えている。一体だけ、服が、乾いていない。", duration: 5 },
        { type: "objective", text: "案山子台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kakashi", label: "案山子台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kakashi" }, volume: 0.6 },
        { type: "subtitle", text: "農具が、一本ずつ、小屋の壁から、消えていく。畑の方で、土を掘る音。", duration: 5 },
        { type: "objective", text: "農具を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nogu", label: "農具を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "nogu" }, volume: 0.6 },
        { type: "subtitle", text: "井戸の蓋が、ずれている。底から、藁の擦れる音が、上ってくる。", duration: 5 },
        { type: "objective", text: "井戸を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ido", label: "井戸を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "step", at: { node: "ido" }, volume: 0.6 },
        { type: "subtitle", text: "案山子台の足跡。畑の中心から、あなたの足元まで、素足で。", duration: 5 },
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
        { type: "subtitle", text: "風が、ぴたりと止む。案山子の藁が、一斉に、こちらへ、なびく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kakashi-t", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "畑の端の案山子が、一体、こちらを向いている。腕が、さっきより、下がっている。人の腕の、角度で。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kakashi-t", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kakashi-t", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kakashi-t2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "畑中の案山子が、一斉に、走り出す。藁の腕が、闇を、裂いて、あなたを、掴みに来る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kakashi-t2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kakashi-t2", visible: false },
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
        { type: "lights", group: "kk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "畑の案山子が、列になって、小屋への道を、塞ぐ。数えるたび、一歩、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kakashi-t2", visible: true },
        { type: "move", target: "kakashi-t2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kakashi-t2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kakashi-t2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kakashi-t2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "畑の案山子の見張り",
          text: "「ひとり、たりない」\n翌朝、畑の案山子は十一体だった。一番手前の案山子は、あなたの、作業着を、着ていた。",
        },
      ],
    })),
  ],
};
