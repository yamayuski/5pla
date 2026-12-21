import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「地質標本室の化石棚」の演出データ。
 * interact 連鎖、zone 発火、人影 kaseki-hito / kaseki-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hakubutsukan-mokei-room-jnqm",
  title: "地質標本室の化石棚",
  intro: [
    "夜の地質標本室。",
    "石を打つ音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夜の標本室。標本を、確認する。", duration: 5 },
        { type: "objective", text: "化石の棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kaseki", label: "化石の棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kaseki" }, volume: 0.6 },
        { type: "subtitle", text: "化石の形が、昨日より、人の肋骨に、近い。説明札の、種名が、書き変わっている。", duration: 5 },
        { type: "objective", text: "顕微鏡を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "microscope", label: "顕微鏡を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "microscope" }, volume: 0.6 },
        { type: "subtitle", text: "顕微鏡を覗く。プレパラートの中、細胞が、じっと、こちらを、見返している。", duration: 5 },
        { type: "objective", text: "岩石標本を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ganseki", label: "岩石標本を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ganseki" }, volume: 0.6 },
        { type: "subtitle", text: "岩石標本の割れ目に、指の骨が、のぞく。「産地　この部屋」", duration: 5 },
        { type: "objective", text: "説明札を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "setsumei", label: "説明札を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "setsumei" }, volume: 0.6 },
        { type: "subtitle", text: "説明札の最後に、あなたの名前。「発見者」。化石の部位は、頭蓋骨。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の奥で、こつ、こつ、と、石を打つ音。標本が、棚の中で、動いている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kaseki-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "標本棚の影、白衣の人影。標本を、ひとつずつ、口に、運んでいる。咀嚼の音は、しない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kaseki-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kaseki-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kaseki-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "標本棚が、全部、軋んで倒れかける。白衣の人影が、顔を寄せる。顔の骨格が、化石の形に、変わっていく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kaseki-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kaseki-hito2", visible: false },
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
        { type: "lights", group: "hm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "標本室の鍵が、がちゃりと、閉まる。棚の標本が、一斉に、軋み、骨の音を、立て始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kaseki-hito2", visible: true },
        { type: "move", target: "kaseki-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kaseki-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaseki-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kaseki-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "地質標本室の化石棚",
          text: "「ようやく、でてきた」\n翌朝、標本室の新しい展示ケースに、見知らぬ頭蓋骨が、ひとつ。説明札の発見者の欄は、あなたの名前だった。",
        },
      ],
    })),
  ],
};
