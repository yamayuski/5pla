import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「駅の多目的トイレ」の演出データ。
 * interact 連鎖、zone 発火、人影 riyousha / riyousha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyuuhei-eki-toire-mn16",
  title: "駅の多目的トイレ",
  intro: [
    "終電後の駅。",
    "遠くで、水の流れる音。",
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
        { type: "subtitle", text: "終電後の駅。多目的トイレを、見回る。", duration: 5 },
        { type: "objective", text: "使用中ランプを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "lamp3", label: "使用中ランプを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "lamp3" }, volume: 0.6 },
        { type: "subtitle", text: "使用中のランプが、消えない。鍵を回しても、扉は、開かない。", duration: 5 },
        { type: "objective", text: "手洗い場を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tearai", label: "手洗い場を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tearai" }, volume: 0.6 },
        { type: "subtitle", text: "手洗い場の蛇口が、勝手に、出る。水が、赤く、濁っている。", duration: 5 },
        { type: "objective", text: "清掃用具入れを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "seisou", label: "清掃用具入れを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "seisou" }, volume: 0.6 },
        { type: "subtitle", text: "清掃用具入れの中から、モップを、絞る音。誰かが、中で、掃除している。", duration: 5 },
        { type: "objective", text: "非常ボタンを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hijou2", label: "非常ボタンを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "hijou2" }, volume: 0.6 },
        { type: "subtitle", text: "非常ボタンが、押された。通報先は、誰も、いない。", duration: 5 },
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
        { type: "subtitle", text: "扉の中で、ちゃぷ、と、水の跳ねる音がした。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "riyousha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の奥に、帽子の人影。トイレの扉に、耳を、当て、中の水音と、同じ拍子で、揺れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "riyousha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "riyousha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "riyousha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "非常ボタンの警報が、鳴り響く。トイレの扉が、蹴破られ、水浸しの人影が、這い出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "riyousha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "riyousha2", visible: false },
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
        { type: "lights", group: "kt", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "通路の照明が、落ちる。使用中ランプだけが、赤く、あなたを、照らす。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kt", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "riyousha2", visible: true },
        { type: "move", target: "riyousha2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "riyousha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "riyousha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "riyousha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "駅の多目的トイレ",
          text: "「あけて」\n翌朝、駅の多目的トイレの扉に、内側から、無数の手形。点検表には、あなたの署名。",
        },
      ],
    })),
  ],
};
