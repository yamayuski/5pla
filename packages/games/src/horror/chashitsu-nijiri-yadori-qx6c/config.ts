import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「地下茶室の躙り口」の演出データ。
 * interact 連鎖、zone 発火、人影 chashitsu-hito / chashitsu-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chashitsu-nijiri-yadori-qx6c",
  title: "地下茶室の躙り口",
  intro: [
    "夜の茶室。",
    "釜の湯の鳴る音。",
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
        { type: "subtitle", text: "夜の茶室。亭主役の、夜稽古。", duration: 5 },
        { type: "objective", text: "茶碗を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "chawan", label: "茶碗を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "chawan" }, volume: 0.6 },
        { type: "subtitle", text: "茶碗の底に、抹茶の泡。泡が、顔の形に、ゆっくり、集まる。見知らぬ、客。", duration: 5 },
        { type: "objective", text: "床の間の掛け軸を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kakejiku", label: "床の間の掛け軸を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "kakejiku" }, volume: 0.6 },
        { type: "subtitle", text: "掛け軸の文字が、変わっている。「一期一会　これが最後」。墨が、濡れている。", duration: 5 },
        { type: "objective", text: "釜を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kama", label: "釜を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kama" }, volume: 0.6 },
        { type: "subtitle", text: "釜の蓋が、かたかた、鳴る。蓋を取ると、湯の底に、髪が、揺れる。", duration: 5 },
        { type: "objective", text: "躙り口を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nijiri", label: "躙り口を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "nijiri" }, volume: 0.6 },
        { type: "subtitle", text: "躙り口が、昨日より、狭い。あなたの肩幅で、ぎりぎり。", duration: 5 },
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
        { type: "subtitle", text: "釜の湯の鳴る音が、人の囁きのように、聞こえる。湯は、まだ、沸かしていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "chashitsu-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "茶室の隅、正座する客の人影。茶碗を、両手で、差し出したまま、ずっと、動かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "chashitsu-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "chashitsu-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "chashitsu-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "釜の湯が、ふっ、と、沸き上がる。正座の人影が、すっと、立つ。顔が、湯気のように、揺れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "chashitsu-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "chashitsu-hito2", visible: false },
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
        { type: "lights", group: "kc", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "茶室の障子が、すっと、閉まる。躙り口が、板で、塞がる。正座の客が、全員、あなたを、見る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kc", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "chashitsu-hito2", visible: true },
        { type: "move", target: "chashitsu-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "chashitsu-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chashitsu-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chashitsu-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "地下茶室の躙り口",
          text: "「一服、いかが」\n翌朝、茶室の床に、お点前の茶碗が、二つ。一つは、空。もう一つの抹茶の泡は、あなたの顔の形をしていた。",
        },
      ],
    })),
  ],
};
