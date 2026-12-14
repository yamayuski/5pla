import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「防犯ブザーの紐」の演出データ。
 * interact 連鎖、zone 発火、人影 bb-hito / bb-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bouhan-buzzer-v6-g9qy",
  title: "防犯ブザーの紐",
  intro: [
    "夜の住宅街。",
    "犬の遠吠え。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "帰り道。ポケットの防犯ブザーを、握りしめる。", duration: 5 },
        { type: "objective", text: "街灯を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gaitou", label: "街灯を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "gaitou" }, volume: 0.6 },
        { type: "subtitle", text: "街灯が、順に、消えていく。背後から、前へ。足音は、聞こえない。", duration: 5 },
        { type: "objective", text: "ゴミ置き場を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "gomi", label: "ゴミ置き場を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "gomi" }, volume: 0.6 },
        { type: "subtitle", text: "ゴミ置き場のネットが、動く。中から、ブザーの音が、かすかに。", duration: 5 },
        { type: "objective", text: "自販機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jihan", label: "自販機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "footsteps", at: { node: "jihan" }, volume: 0.6 },
        { type: "subtitle", text: "自販機の光に、あなたの影。影の、隣に、もうひとつ、背の高い、影。", duration: 5 },
        { type: "objective", text: "駐車場の柵を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "saku", label: "駐車場の柵を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "saku" }, volume: 0.6 },
        { type: "subtitle", text: "柵の向こうの暗闇で、ブザーが、鳴る。あなたのと、同じ音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ポケットの中、紐が、ぴん、と張る。引かれたような、感触。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bb-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "街灯の下、黒いパーカーの人影。フードの中は、街灯の光を、吸い込んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bb-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bb-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bb-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "街灯が、ぱっと消え、点いた時には、フードの顔が、目の前。ブザーの紐を、握っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bb-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bb-hito2", visible: false },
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
        { type: "lights", group: "bb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "家の門が、鍵で閉ざされている。ブザーの紐が、後ろから、強く、引かれる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bb-hito2", visible: true },
        { type: "move", target: "bb-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bb-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bb-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bb-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "防犯ブザーの紐",
          text: "「鳴らして、いいよ。だれも、こないけど」\n翌朝、路上に、防犯ブザーが、ひとつ。紐は、ちぎれ、電池は、あなたの鼓動と同じ間隔で、点滅していた。",
        },
      ],
    })),
  ],
};
