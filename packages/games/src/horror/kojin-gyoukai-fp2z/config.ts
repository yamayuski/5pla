import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「古い住宅街の回覧板」の演出データ。
 * interact 連鎖、zone 発火、人影 rinjin / rinjin2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kojin-gyoukai-fp2z",
  title: "古い住宅街の回覧板",
  intro: [
    "夜の住宅街。",
    "どこかで、犬が、一度だけ、吠える。",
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
        { type: "subtitle", text: "夜の住宅街。回覧板を、届けに行く。", duration: 5 },
        { type: "objective", text: "回覧板を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kairan", label: "回覧板を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kairan" }, volume: 0.6 },
        { type: "subtitle", text: "回覧板の「確認印」の欄。全て、あなたの印鑑。日付は、先々まで、続いている。", duration: 5 },
        { type: "objective", text: "表札を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hyousatsu", label: "表札を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "hyousatsu" }, volume: 0.6 },
        { type: "subtitle", text: "表札の名前が、全て、あなたの苗字。一軒ずつ、下の名前が、違う。", duration: 5 },
        { type: "objective", text: "郵便箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yuubin", label: "郵便箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "yuubin" }, volume: 0.6 },
        { type: "subtitle", text: "郵便箱が、鳴る。中から、回覧板が、一枚、返ってくる。今、届けた、はずの。", duration: 5 },
        { type: "objective", text: "門灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "montou", label: "門灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "montou" }, volume: 0.6 },
        { type: "subtitle", text: "門灯が、一斉に、点く。照らされた路地に、人影が、並んでいる。", duration: 5 },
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
        { type: "subtitle", text: "どこかの家の窓が、ふっと、明るくなる。誰かが、こちらを、見ている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rinjin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "路地の先の門に、近所の人影。こちらを、向いて、ぴたり、と、動かない。笑った口が、閉じていない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rinjin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rinjin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rinjin2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての門が、同時に、開く。無数の近所の人が、同じ笑顔で、一斉に、あなたへ、走り出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rinjin2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rinjin2", visible: false },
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
        { type: "lights", group: "kg2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "来た道の門灯が、一つずつ、消える。道の先で、門が、閉まっていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kg2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rinjin2", visible: true },
        { type: "move", target: "rinjin2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rinjin2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rinjin2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rinjin2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "古い住宅街の回覧板",
          text: "「次は、あなたの家」\n翌朝、あなたの家の郵便受けに、回覧板が、一枚。確認印の欄は、全て、埋まっていた。",
        },
      ],
    })),
  ],
};
