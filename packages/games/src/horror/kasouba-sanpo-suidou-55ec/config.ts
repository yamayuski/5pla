import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「浄水場の見回り」の演出データ。
 * 水位 suii → chinden → valve9 → tank9 の interact 連鎖、zone 発火の配管音、人影 suiyou / suiyou2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kasouba-sanpo-suidou-55ec",
  title: "浄水場の見回り",
  intro: [
    "夜の浄水場。",
    "配管の水音が、一定の間隔で、響く。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.08, 0.07], density: 0.035 },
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
        { type: "subtitle", text: "夜の浄水場。水位の見回りをする。", duration: 5 },
        { type: "objective", text: "水位計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suii", label: "水位計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "suii" }, volume: 0.6 },
        { type: "subtitle", text: "水位計の数値が、ゆっくり、上がる。メーターの下に、手の跡のように、水が伝う。", duration: 5 },
        { type: "objective", text: "沈殿池の窓を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "chinden", label: "沈殿池の窓を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "chinden" }, volume: 0.6 },
        { type: "subtitle", text: "水面に、浮かぶもの。昨夜は三つ。今夜は、四つ。全て、こちらを向いた顔。", duration: 5 },
        { type: "objective", text: "バルブを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "valve9", label: "バルブを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "valve9" }, volume: 0.6 },
        { type: "subtitle", text: "バルブが、ひとりでに、回る。配管の中を、何かが、あなたの家の方へ、流れていく。", duration: 5 },
        { type: "objective", text: "タンクを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tank9", label: "タンクを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "tank9" }, volume: 0.6 },
        { type: "subtitle", text: "薬品タンクの水位窓に、人の指が、内側から、並んでいる。叩く音が、聞こえる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "全ての配管が、低い音を立てる。水が、壁の中を、這い上がる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "suiyou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "沈殿池の窓の下に、びしょ濡れの作業着。水面を、のぞき込んだまま、動かない。足元には、水溜まり。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "suiyou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "suiyou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "suiyou2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓の下の水面から、長い腕が、窓枠を掴み、何かが、ゆっくり、よじ登ってくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "suiyou2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "suiyou2", visible: false },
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
        { type: "lights", group: "jn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "床の排水溝から、濡れた足音が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "jn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "suiyou2", visible: true },
        { type: "move", target: "suiyou2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "suiyou2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "suiyou2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "suiyou2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "浄水場の見回り",
          text: "「立入禁止」\n翌朝、市内の水道から出た水は、少しだけ、濁っていた。浄水場の沈殿池に、あなたの作業着が、浮かんでいた。",
        },
      ],
    })),
  ],
};
