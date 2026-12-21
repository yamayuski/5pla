import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「茶畑の夜摘み」の演出データ。
 * interact 連鎖、zone 発火、人影 chatsumi-hito / chatsumi-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chatsumi-yocha-v2c6",
  title: "茶畑の夜摘み",
  intro: [
    "夜の茶畑。",
    "扇風機の、低い唸り。",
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
        { type: "subtitle", text: "夜の茶畑。新芽を、手摘みする。", duration: 5 },
        { type: "objective", text: "茶の畝を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "unejiki", label: "茶の畝を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "unejiki" }, volume: 0.6 },
        { type: "subtitle", text: "摘み籠の葉が、摘んだ量より、多い。人の髪のように、細く、長い。", duration: 5 },
        { type: "objective", text: "摘み籠を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tsumikago", label: "摘み籠を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tsumikago" }, volume: 0.6 },
        { type: "subtitle", text: "防霜ファンの音が、止まる。静けさの中、笠の擦れる、音。", duration: 5 },
        { type: "objective", text: "防霜ファンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fan", label: "防霜ファンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "fan" }, volume: 0.6 },
        { type: "subtitle", text: "茶箱の中、新茶の香りに混じって、線香の、匂い。", duration: 5 },
        { type: "objective", text: "茶箱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "chabako", label: "茶箱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "chabako" }, volume: 0.6 },
        { type: "subtitle", text: "畝の列に、手首を、掴んで、引き抜かれた跡。", duration: 5 },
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
        { type: "subtitle", text: "新芽を摘むと、畝の奥で、同じ数だけ、ぷち、ぷち、と、別の誰かが、摘む音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "chatsumi-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "畝の向こうに、笠をかぶった、摘み子の人影。手だけが、ひたすら、畝を、撫でている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "chatsumi-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "chatsumi-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "chatsumi-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "茶の畝が、波打つ。笠の下に、顔のない摘み子たちが、畝の間から、一斉に、立ち上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "chatsumi-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "chatsumi-hito2", visible: false },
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
        { type: "lights", group: "ct", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸が、茶の枝に、びっしり、覆われる。畝の間を、笠の影が、集まってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ct", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "chatsumi-hito2", visible: true },
        { type: "move", target: "chatsumi-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "chatsumi-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chatsumi-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chatsumi-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "茶畑の夜摘み",
          text: "「もう、いっぱい、つんで」\n翌朝、茶畑の畝に、摘まれていない、人の形の、窪みが、一つ、残っていた。",
        },
      ],
    })),
  ],
};
