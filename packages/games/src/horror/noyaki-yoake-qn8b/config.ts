import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「野焼きの夜明け前」の演出データ。
 * interact 連鎖、zone 発火、人影 noyaki-hito / noyaki-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "noyaki-yoake-qn8b",
  title: "野焼きの夜明け前",
  intro: [
    "夜明け前の草原。",
    "草の焦げる、匂い。",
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
        { type: "subtitle", text: "夜明け前の草原。野焼きの、見回りをする。", duration: 5 },
        { type: "objective", text: "火打ち道具を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hiuchi", label: "火打ち道具を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hiuchi" }, volume: 0.6 },
        { type: "subtitle", text: "地図の防火帯。誰かが、鉛筆で、小屋の周りだけ、塗り潰している。", duration: 5 },
        { type: "objective", text: "防火帯の地図を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "chizu", label: "防火帯の地図を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "chizu" }, volume: 0.6 },
        { type: "subtitle", text: "水の樽が、空。底に、手の跡が、焦げ付いている。", duration: 5 },
        { type: "objective", text: "水の樽を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "taru", label: "水の樽を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "taru" }, volume: 0.6 },
        { type: "subtitle", text: "野焼き番の笠が、焦げている。内側に、髪の毛が、貼りついたまま。", duration: 5 },
        { type: "objective", text: "野焼き番の笠を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kasa", label: "野焼き番の笠を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kasa" }, volume: 0.6 },
        { type: "subtitle", text: "遠くで、人の声。炎の音に、混ざって、助けを呼ぶ声。", duration: 5 },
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
        { type: "subtitle", text: "火を入れた。炎が、風下ではなく、あなたの、小屋の方へ、走る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "noyaki-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、燃え広がる草原の炎の中で、黒い人影が、立ったまま、燃えている。動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "noyaki-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "noyaki-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "noyaki-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓の外が、炎の壁になる。焼け焦げた人影が、炎の中から、窓を、叩き割って、入ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "noyaki-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "noyaki-hito2", visible: false },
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
        { type: "lights", group: "ny", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の周りを、炎が、ぐるりと、囲む。戸が、熱で、歪んで、開かない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ny", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "noyaki-hito2", visible: true },
        { type: "move", target: "noyaki-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "noyaki-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "noyaki-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "noyaki-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "野焼きの夜明け前",
          text: "「あつい、あつい」\n翌朝、焼け野原の真ん中に、燃え残った小屋と、立ったまま、炭になった、何かが、あった。",
        },
      ],
    })),
  ],
};
