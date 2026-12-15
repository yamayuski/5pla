import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「造船所のドックの水」の演出データ。
 * interact 連鎖、zone 発火、人影 zs-hito / zs-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "zousen-dock-p6-nhdt",
  title: "造船所のドックの水",
  intro: [
    "夜のドック。",
    "水の、満ちる、音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.5] },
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
        { type: "subtitle", text: "見学で夜のドックへ。足場を上がる。", duration: 5 },
        { type: "objective", text: "船体を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sentai", label: "船体を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sentai" }, volume: 0.6 },
        { type: "subtitle", text: "足場の下、水位が、一段、上がる。ごぼ、と泡。", duration: 5 },
        { type: "objective", text: "足場を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ashiba", label: "足場を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "ashiba" }, volume: 0.6 },
        { type: "subtitle", text: "溶接機の火花が、ひとりでに、一瞬、散る。", duration: 5 },
        { type: "objective", text: "溶接機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yosetsu", label: "溶接機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "yosetsu" }, volume: 0.6 },
        { type: "subtitle", text: "制御盤の針が、すべて、満水を示している。", duration: 5 },
        { type: "objective", text: "制御盤を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "seigyo", label: "制御盤を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "seigyo" }, volume: 0.6 },
        { type: "subtitle", text: "船体の窓に、顔。内側から、手のひらを、当てている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "船体の喫水線が、一段、高くなっている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "zs-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ドックの縁、作業服の人影。水面を見下ろして、手招きしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "zs-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "zs-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "zs-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "水面が盛り上がり、作業服の人影が、飛び出す。全身、びしょ濡れ。口から、海水。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "zs-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "zs-hito2", visible: false },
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
        { type: "lights", group: "zs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "出口への足場が、水没する。サイレンが、鳴り出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "zs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "zs-hito2", visible: true },
        { type: "move", target: "zs-hito2", to: [0.0, 0.0, 6.75], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "zs-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "zs-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "zs-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "造船所のドックの水",
          text: "「進水式、成功です」\n翌朝のドック。船底に、あなたの靴が、一足。濡れたまま、ずっと、温かい。",
        },
      ],
    })),
  ],
};
