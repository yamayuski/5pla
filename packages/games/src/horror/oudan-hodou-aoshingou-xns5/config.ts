import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「横断歩道の青信号」の演出データ。
 * interact 連鎖、zone 発火、人影 ood-hito / ood-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "oudan-hodou-aoshingou-xns5",
  title: "横断歩道の青信号",
  intro: [
    "深夜の交差点。",
    "信号の音が、遠く、響く。",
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
        { type: "subtitle", text: "深夜の交差点。青信号を、待つ。", duration: 5 },
        { type: "objective", text: "押しボタンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "oshi", label: "押しボタンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "oshi" }, volume: 0.6 },
        { type: "subtitle", text: "歩行者信号が、青になる。向かいの人影は、一人も、動かない。数を、数える。七人。", duration: 5 },
        { type: "objective", text: "歩行者信号を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shingou2", label: "歩行者信号を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "shingou2" }, volume: 0.6 },
        { type: "subtitle", text: "ガードパイプに、手形。内側から、車道へ、押し出した跡。", duration: 5 },
        { type: "objective", text: "ガードパイプを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "pipe2", label: "ガードパイプを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "pipe2" }, volume: 0.6 },
        { type: "subtitle", text: "白線の上に、水の跡。向こう岸から、こちらへ、何かが、引きずられた。", duration: 5 },
        { type: "objective", text: "路面の白線を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "senro", label: "路面の白線を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "senro" }, volume: 0.6 },
        { type: "subtitle", text: "信号の青が、点滅を、始める。人影が、一歩、前へ、出る。", duration: 5 },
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
        { type: "subtitle", text: "ボタンを押した。ぴんぽん、と、音が、鳴った。向かいの人影が、一人、増えた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ood-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "向かいの歩道、街灯の下に、人影が、並んで、立っている。全員、同じ姿勢で、こちらを、向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ood-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ood-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ood-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "信号が、全て、赤に、なる。向かいの歩道の人影が、一斉に、道路を、走って、渡ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ood-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ood-hito2", visible: false },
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
        { type: "lights", group: "od", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "待合所の扉が、勝手に、閉まる。信号が、全て、赤。向かいから、足音が、揃って、渡ってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "od", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ood-hito2", visible: true },
        { type: "move", target: "ood-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ood-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ood-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ood-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "横断歩道の青信号",
          text: "「わたって、いいよ」\n翌朝、交差点の向かいの歩道に、あなたの靴が、揃えて、置かれていた。",
        },
      ],
    })),
  ],
};
