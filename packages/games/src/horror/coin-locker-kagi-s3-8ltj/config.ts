import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「コインロッカーの鍵」の演出データ。
 * interact 連鎖、zone 発火、人影 cl-hito / cl-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "coin-locker-kagi-s3-8ltj",
  title: "コインロッカーの鍵",
  intro: [
    "夜の駅のロッカー室。",
    "構内放送の、遠い声。",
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
        { type: "subtitle", text: "夜の駅。鍵を拾ったまま、ロッカー室に、迷い込む。", duration: 5 },
        { type: "objective", text: "ロッカー壁を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "locker", label: "ロッカー壁を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "locker" }, volume: 0.6 },
        { type: "subtitle", text: "ロッカーの中に、あなたのスマホ。画面に、通話中。相手は、あなた。", duration: 5 },
        { type: "objective", text: "13番ロッカーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "loc13", label: "13番ロッカーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "loc13" }, volume: 0.6 },
        { type: "subtitle", text: "昨日の、あなたの靴。泥が、まだ、新しい。靴の中に、濡れた、人の足。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bench", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bench" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチの下に、鍵が、無数に、落ちている。全部、十三番。", duration: 5 },
        { type: "objective", text: "時刻表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "jikoku", label: "時刻表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "jikoku" }, volume: 0.6 },
        { type: "subtitle", text: "時刻表の最終に、見慣れぬ便。「あなた　行き　〇時〇分」", duration: 5 },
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
        { type: "subtitle", text: "鍵が、ひとりでに、回る。十三番の扉が、少しだけ、開く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "cl-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ロッカー室の奥、キャリーケースの人影。ケースの中から、鍵の束が、じゃらじゃら。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "cl-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "cl-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "cl-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ケースの蓋が、開く。折りたたまれた、人の体が、ずるり、と這い出る。「十三番、返して」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "cl-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "cl-hito2", visible: false },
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
        { type: "lights", group: "cl", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口のシャッターが、降りる。全ロッカーの扉が、いっせいに、少し、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cl", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "cl-hito2", visible: true },
        { type: "move", target: "cl-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "cl-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cl-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cl-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "コインロッカーの鍵",
          text: "「保管期限が、過ぎました。中身は、処分いたします」\n翌朝、駅員が、十三番を開けた。中には、あなたのコートと、たたまれた、あなたの、体。",
        },
      ],
    })),
  ],
};
