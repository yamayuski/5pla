import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「測量杭の山」の演出データ。
 * interact 連鎖、zone 発火、人影 sk-hito / sk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sokuryo-c3-mi17",
  title: "測量杭の山",
  intro: [
    "夕暮れ後の山林。",
    "風、遠い鳥の声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "測量の最終日。杭の数を、数える。", duration: 5 },
        { type: "objective", text: "新しい杭を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kui", label: "新しい杭を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kui" }, volume: 0.6 },
        { type: "subtitle", text: "トランシットが、勝手に、ある方向を、向く。", duration: 5 },
        { type: "objective", text: "トランシットを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "toranshitto", label: "トランシットを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "toranshitto" }, volume: 0.6 },
        { type: "subtitle", text: "赤白ポールが、一本、倒れる。", duration: 5 },
        { type: "objective", text: "赤白ポールを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "pole", label: "赤白ポールを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "pole" }, volume: 0.6 },
        { type: "subtitle", text: "祠から、杭を、打つ音。", duration: 5 },
        { type: "objective", text: "古い祠を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "hokora", label: "古い祠を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "hokora" }, volume: 0.6 },
        { type: "subtitle", text: "杭の輪が、狭まる。足元で、土が、鳴る。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "杭は、十二本。昨日までは、十一本。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "木立の間。ポールを、持った人影が、逆さまに、立っている。足は、土の中。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ポールを、持った人影が、地面から、引き抜かれ、あなたへ、倒れ込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sk-hito2", visible: false },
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
        { type: "lights", group: "sk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "杭の輪が、完成し、出口の林道が、見えなくなる。灯りが、一本ずつ、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sk-hito2", visible: true },
        { type: "move", target: "sk-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "測量杭の山",
          text: "「ここが、境界」\n翌朝、地図に、新しい点。あなたの、立っていた場所が、赤く、塗られている。",
        },
      ],
    })),
  ],
};
