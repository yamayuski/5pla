import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「さくらんぼ園の夜番」の演出データ。
 * interact 連鎖、zone 発火、人影 so2-hito / so2-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sakuranbo-o-u3-jwf9",
  title: "さくらんぼ園の夜番",
  intro: [
    "夜のさくらんぼ園。",
    "鈴の音、虫の声。",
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
        { type: "subtitle", text: "収穫前夜の見回り。鈴の紐を、確かめる。", duration: 5 },
        { type: "objective", text: "鈴の紐を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suzu", label: "鈴の紐を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "suzu" }, volume: 0.6 },
        { type: "subtitle", text: "脚立が、ひとりでに、傾く。", duration: 5 },
        { type: "objective", text: "脚立を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kyatatsu", label: "脚立を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kyatatsu" }, volume: 0.6 },
        { type: "subtitle", text: "収穫籠のさくらんぼが、真っ赤に、濡れる。", duration: 5 },
        { type: "objective", text: "収穫籠を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kago", label: "収穫籠を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "kago" }, volume: 0.6 },
        { type: "subtitle", text: "見張り台の板が、軋む。", duration: 5 },
        { type: "objective", text: "見張り台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mihari", label: "見張り台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "mihari" }, volume: 0.6 },
        { type: "subtitle", text: "園の奥で、鈴が、一斉に、鳴る。", duration: 5 },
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
        { type: "subtitle", text: "鈴が、一つ、止まっている。止まった場所が、昨日より、近い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "so2-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "木立の奥。さくらんぼの枝の間に、真っ赤な唇だけが、いくつも、並んで、こちらへ、動く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "so2-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "so2-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "so2-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "枝が、一斉に、割れ、無数の赤い唇を、貼りつけた人影が、あなたに、覆いかぶさる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "so2-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "so2-hito2", visible: false },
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
        { type: "lights", group: "so2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸に、枝が、絡みつく。園の灯りが、鈴の止まった方向から、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "so2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "so2-hito2", visible: true },
        { type: "move", target: "so2-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "so2-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "so2-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "so2-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "さくらんぼ園の夜番",
          text: "「たべて」\n翌朝、さくらんぼ園の収穫量は、例年の倍。籠の底に、あなたの、見回り灯が、沈んでいる。",
        },
      ],
    })),
  ],
};
