import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「お彼岸の墓掃除」の演出データ。
 * interact 連鎖、zone 発火、人影 haka-hito / haka-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "haka-mizukumi-higan-6nci",
  title: "お彼岸の墓掃除",
  intro: [
    "彼岸の霊園。",
    "線香の煙。",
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
        { type: "subtitle", text: "彼岸の霊園。墓を、掃除する。", duration: 5 },
        { type: "objective", text: "水桶を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "oke", label: "水桶を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "oke" }, volume: 0.6 },
        { type: "subtitle", text: "桶の水に、手を入れる。体温ほどに、温かい。水面に、見覚えのない、女の顔。", duration: 5 },
        { type: "objective", text: "墓石を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "haka", label: "墓石を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "haka" }, volume: 0.6 },
        { type: "subtitle", text: "墓石を拭く。刻まれた戒名が、拭うごとに、変わる。最後は、あなたの祖母の、名。", duration: 5 },
        { type: "objective", text: "線香を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "senkou", label: "線香を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "senkou" }, volume: 0.6 },
        { type: "subtitle", text: "線香の煙が、風と、逆に流れ、あなたの足元を、ぐるぐる、巡る。", duration: 5 },
        { type: "objective", text: "卒塔婆を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "toba", label: "卒塔婆を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "toba" }, volume: 0.6 },
        { type: "subtitle", text: "卒塔婆の墨が、新しい。命日が、今夜。名前は、あなた。", duration: 5 },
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
        { type: "subtitle", text: "どこかで、桶に、水を注ぐ音。霊園には、誰も、いないはず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "haka-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "墓石の列の間、喪服の人影。線香の煙の中で、動かない。うつむいた顔の、髪が、地面まで、垂れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "haka-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "haka-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "haka-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "墓石が、すべて、ごとり、と、ずれる。喪服の人影が、すぐ前で、顔を上げる。顔は、あなたの親族の、誰か。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "haka-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "haka-hito2", visible: false },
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
        { type: "lights", group: "hk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "霊園の門が、鎖の音と、ともに、閉まる。墓石の影が、あなたを、囲む。線香の煙が、人の形に、立つ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "haka-hito2", visible: true },
        { type: "move", target: "haka-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "haka-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haka-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haka-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "お彼岸の墓掃除",
          text: "「ようこそ、おまいり」\n翌朝、あなたの家の墓に、新しい水が、供えられていた。墓石の側面には、あなたの名前が、薄く、彫られていた。",
        },
      ],
    })),
  ],
};
