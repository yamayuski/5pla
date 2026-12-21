import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「公園のベンチの隣」の演出データ。
 * interact 連鎖、zone 発火、人影 tonari / tonari2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kouen-benchi-tsuki-qnti",
  title: "公園のベンチの隣",
  intro: [
    "夜の公園。",
    "遠くで、犬の鳴き声。",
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
        { type: "subtitle", text: "夜の公園。ベンチに、座って、待つ。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "benchi2", label: "ベンチを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "benchi2" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチの座面に、体温。まだ、温かい。さっきまで、誰かが、座っていた。", duration: 5 },
        { type: "objective", text: "街灯を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "gaitou", label: "街灯を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "gaitou" }, volume: 0.6 },
        { type: "subtitle", text: "街灯が、一つ、消える。消えた街灯の下に、影が、立っている。", duration: 5 },
        { type: "objective", text: "砂場を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sunaba", label: "砂場を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "sunaba" }, volume: 0.6 },
        { type: "subtitle", text: "砂場に、足跡。ベンチから、あなたの背後まで、続いている。", duration: 5 },
        { type: "objective", text: "水飲み場を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mizunomi", label: "水飲み場を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "mizunomi" }, volume: 0.6 },
        { type: "subtitle", text: "水飲み場の水が、勝手に、出る。流れる音に、人の吐息が、混じる。", duration: 5 },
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
        { type: "subtitle", text: "ベンチが、ぎし、と、軋む。誰も、座っていないのに、沈んだ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tonari", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "砂場の向こうに、ベンチの隣に座っていた、人の形。砂を握り、指の間から、静かに、落としている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tonari", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tonari", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tonari2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "街灯が、全て同時に、弾ける。ベンチに座っていた何かが、真横から、のしかかる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tonari2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tonari2", visible: false },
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
        { type: "lights", group: "kb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "園内の灯りが、順に、消える。出口までの小道が、闇に、閉ざされる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tonari2", visible: true },
        { type: "move", target: "tonari2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tonari2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tonari2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tonari2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "公園のベンチの隣",
          text: "「やっと、見てくれた」\n翌朝、公園のベンチに、あなたの上着だけが、畳んで、置かれていた。",
        },
      ],
    })),
  ],
};
