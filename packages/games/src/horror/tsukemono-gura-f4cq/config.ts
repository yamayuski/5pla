import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「漬物蔵の樽番」の演出データ。
 * interact 連鎖、zone 発火、人影 obaa / obaa2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tsukemono-gura-f4cq",
  title: "漬物蔵の樽番",
  intro: [
    "古い漬物蔵。",
    "遠くで、水の滴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "古い漬物蔵。樽の、塩加減を見る。", duration: 5 },
        { type: "objective", text: "大樽の列を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "taru", label: "大樽の列を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "taru" }, volume: 0.6 },
        { type: "subtitle", text: "十二番目の樽から、かすかな、囁き。「まだ、漬かってない」。", duration: 5 },
        { type: "objective", text: "重石を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "omoshi", label: "重石を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "omoshi" }, volume: 0.6 },
        { type: "subtitle", text: "重石の下の木札に、今年の日付と、名前。全員、行方不明者。", duration: 5 },
        { type: "objective", text: "帳面を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "choumen", label: "帳面を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "choumen" }, volume: 0.6 },
        { type: "subtitle", text: "帳面の最後の頁。「十三番目の樽。来年の分。あなたの背丈」。", duration: 5 },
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
        { type: "sound", sound: "drip", at: { node: "ido" }, volume: 0.6 },
        { type: "subtitle", text: "井戸の水面に、顔が、浮かんでいる。何十もの、塩に白く、漬かった顔。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "蔵の奥から、水の滴る音。井戸の水位が、上がっていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "obaa", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "樽の陰に、白い割烹着のおばあさん。樽に、手を突っ込んで、漬け込み続けている。手が、肘まで、真っ赤。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "obaa", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "obaa", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "obaa2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "十二番目の樽の蓋が、飛ぶ。中から、塩漬けの腕が、何本も、あなたを、樽へ引きずり込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "obaa2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "obaa2", visible: false },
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
        { type: "lights", group: "tg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "十二番目の樽の蓋が、ずり、ずりと、動く音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "obaa2", visible: true },
        { type: "move", target: "obaa2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "obaa2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "obaa2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "obaa2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "漬物蔵の樽番",
          text: "「いい塩梅だよ」\n翌年、蔵の十三番目の樽に、新しい札。人の背丈と同じ樽には、あなたの名前が、書かれていた。",
        },
      ],
    })),
  ],
};
