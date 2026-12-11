import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「体育館の跳び箱と点呼」の演出データ。
 * 台帳 yougudai → tobibako → mat3 → goal の interact 連鎖、zone 発火のホイッスル、人影 seito3 / seito4、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "taiikukan-bunbo-g0tu",
  title: "体育館の跳び箱と点呼",
  intro: [
    "閉鎖された体育館。",
    "遠くで、ボールの跳ねる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.06, 0.05, 0.04], density: 0.03 },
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
        { type: "subtitle", text: "閉鎖された体育館の用具室。備品を、確認する。", duration: 5 },
        { type: "objective", text: "用具台帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "yougudai", label: "用具台帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "yougudai" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の「跳び箱　六段」。数えると、七段。台帳の筆跡が、あなたの字で、「八段」に直される。", duration: 5 },
        { type: "objective", text: "跳び箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tobibako", label: "跳び箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "giggle", at: { node: "tobibako" }, volume: 0.6 },
        { type: "subtitle", text: "跳び箱の最上段が、ずれている。隙間から、息づかいと、小さな、笑い声。", duration: 5 },
        { type: "objective", text: "マットを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mat3", label: "マットを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mat3" }, volume: 0.6 },
        { type: "subtitle", text: "マットの下で、何かが、這い回る。マットが、波打つ。数えると、人数が、増える。", duration: 5 },
        { type: "objective", text: "ゴールを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "goal", label: "ゴールを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "goal" }, volume: 0.6 },
        { type: "subtitle", text: "バスケットゴールのネットから、ボールが、一つ、転がる。体育館中に、ドリブルの音が、満ちる。", duration: 5 },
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
        { type: "subtitle", text: "体育館の照明が、全て、消える。数えるホイッスルの音が、反響する。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "seito3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "マットの陰に、体操着の生徒。体育座りで、あなたの足元を、見ている。点呼の返事を、待っている。", duration: 4 },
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
        { type: "visible", target: "seito4", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "跳び箱の最上段から、逆さまに覗く、顔。全ての跳び箱が、一斉に倒れ、中から、体操着の生徒たちが、這い出る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "seito4", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "seito4", visible: false },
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
        { type: "lights", group: "tb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "暗闇の中の足音が、整列する。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "seito4", visible: true },
        { type: "move", target: "seito4", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "seito4", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito4" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "seito4" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "体育館の跳び箱と点呼",
          text: "「一、二、三……一人、足りません」\n翌朝、用具室の跳び箱は、八段になっていた。最上段の内側には、あなたの体操着が、畳んで、入っていた。",
        },
      ],
    })),
  ],
};
