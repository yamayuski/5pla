import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「追い焚きの湯気」の演出データ。
 * interact 連鎖、zone 発火、人影 oi-hito / oi-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "oidaki-yokushitsu-hitori-b4n-fqt5",
  title: "追い焚きの湯気",
  intro: [
    "古い家の夜。",
    "水滴と、追い焚きの泡の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "古い家の風呂。ひとり、湯に入る前。", duration: 5 },
        { type: "objective", text: "湯船を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "yubune", label: "湯船を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "yubune" }, volume: 0.6 },
        { type: "subtitle", text: "給湯パネルの表示。「入浴中　二名」。設定した覚えは、ない。", duration: 5 },
        { type: "objective", text: "給湯パネルを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kyuutou", label: "給湯パネルを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kyuutou" }, volume: 0.6 },
        { type: "subtitle", text: "曇った鏡に、指の跡。手のひらの形の、拭き跡が、内側から。", duration: 5 },
        { type: "objective", text: "曇った鏡を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagami", label: "曇った鏡を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kagami" }, volume: 0.6 },
        { type: "subtitle", text: "洗い桶の中の水。髪の毛が、一本、浮いている。見ているうち、増える。", duration: 5 },
        { type: "objective", text: "洗い桶を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "oke", label: "洗い桶を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "oke" }, volume: 0.6 },
        { type: "subtitle", text: "湯船の湯が、波打つ。縁に、小さな足指の跡。浴室の天井から、水滴が、ずっと落ちる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ぼこぼこ。追い焚きの泡が、湯船の底から、勝手に、わき上がる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "oi-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "湯気の向こう、湯船の縁に、背を向けて座る人影。濡れた髪から、水が、ぽたぽた、落ちる。湯船は、波ひとつ、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "oi-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "oi-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "oi-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "湯船の中から、ざばあ、と、白い手。髪の長い人影が、這い上がり、あなたの首に、濡れた腕をまわす。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "oi-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "oi-hito2", visible: false },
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
        { type: "lights", group: "oi", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "浴室の扉の磨りガラスに、人影が、立つ。外から、ノブを、回す音。出口が、開かない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "oi", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "oi-hito2", visible: true },
        { type: "move", target: "oi-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "oi-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oi-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "oi-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "追い焚きの湯気",
          text: "「あったまった？」\n翌朝、浴室の湯船は、満たされていた。湯は、まだ、人肌のぬくもり。縁に、あなたの寝間着が、きちんと、畳まれていた。",
        },
      ],
    })),
  ],
};
