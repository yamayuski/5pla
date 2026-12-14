import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「サウナの十二分」の演出データ。
 * interact 連鎖、zone 発火、人影 sn-hito / sn-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sauna-12min-r7-dr2a",
  title: "サウナの十二分",
  intro: [
    "貸切のサウナ。",
    "ストーブの、低い音。",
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
        { type: "subtitle", text: "貸切サウナ。砂時計を返して、十二分。", duration: 5 },
        { type: "objective", text: "ストーブを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "stove", label: "ストーブを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "stove" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの石が、ぱち、と割れた。割れ目から、水が、じわじわ、にじみ出る。", duration: 5 },
        { type: "objective", text: "砂時計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sunadokei", label: "砂時計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "sunadokei" }, volume: 0.6 },
        { type: "subtitle", text: "温度計の針が、ゆっくり、ゆっくり、百二十を、越える。息が、苦しい。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ondo", label: "温度計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "ondo" }, volume: 0.6 },
        { type: "subtitle", text: "水風呂の水面に、あなた以外の、人の頭が、浮かんでいる。ゆっくり、沈む。", duration: 5 },
        { type: "objective", text: "水風呂を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mizuburo", label: "水風呂を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mizuburo" }, volume: 0.6 },
        { type: "subtitle", text: "隣のベンチ。誰もいないのに、座面が、へこんでいく。ぬるい水が、あなたの足元へ。", duration: 5 },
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
        { type: "subtitle", text: "砂が、落ちない。止まったまま。温度計は、九十度から、まだ、上がっている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sn-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "湯気の向こう、上段のベンチに、人影。うつむいて、じっと、動かない。汗の代わりに、水が、床に滴っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sn-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sn-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sn-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "湯気が晴れる。ずぶ濡れの人影が、目の前。髪の間から、水草。「まだ、あがれませんよ」", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sn-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sn-hito2", visible: false },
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
        { type: "lights", group: "sn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "脱衣所の扉の取っ手が、熱くて、握れない。サウナ室の明かりが、ふっと、落ちる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sn-hito2", visible: true },
        { type: "move", target: "sn-hito2", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sn-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sn-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sn-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "サウナの十二分",
          text: "「はい、十二分。いい、汗でした」\n翌朝、サウナの砂時計は、全部、落ちきっていた。ベンチには、ずぶ濡れの、人の形の跡だけが、乾かずに、残っていた。",
        },
      ],
    })),
  ],
};
