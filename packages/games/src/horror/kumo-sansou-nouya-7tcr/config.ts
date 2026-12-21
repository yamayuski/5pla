import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「山荘の納屋の蜘蛛」の演出データ。
 * interact 連鎖、zone 発火、人影 kumo-h / kumo-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kumo-sansou-nouya-7tcr",
  title: "山荘の納屋の蜘蛛",
  intro: [
    "山荘の納屋。",
    "糸の、きしむ音。",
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
        { type: "subtitle", text: "山荘の納屋。農具を、取りに入る。", duration: 5 },
        { type: "objective", text: "農具を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "nogu2", label: "農具を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "nogu2" }, volume: 0.6 },
        { type: "subtitle", text: "梁の繭が、一つ、動いている。中から、爪で、掻く音。人の指の、大きさ。", duration: 5 },
        { type: "objective", text: "梁の繭を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mayu", label: "梁の繭を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mayu" }, volume: 0.6 },
        { type: "subtitle", text: "箪笥の引き出しに、白い糸。糸の先は、箪笥の裏の暗闇へ、続く。引くと、引き返される。", duration: 5 },
        { type: "objective", text: "古い箪笥を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tansu", label: "古い箪笥を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tansu" }, volume: 0.6 },
        { type: "subtitle", text: "蜘蛛の巣に、獲物。人の服の切れ端。まだ、ぬくもりが、ある。", duration: 5 },
        { type: "objective", text: "蜘蛛の巣を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kumonosu", label: "蜘蛛の巣を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kumonosu" }, volume: 0.6 },
        { type: "subtitle", text: "農具の柄に、糸が、巻きついている。持ち上げると、あなたの手首にも、糸が、絡む。", duration: 5 },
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
        { type: "subtitle", text: "梁から、細い糸が、一本、ふわり、と、降りてくる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kumo-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "納屋の梁に、逆さに、貼りつく人影。手足が、多い。糸を、吐きながら、ゆっくり、降りてくる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kumo-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kumo-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kumo-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "納屋の梁が、一斉に、軋む。無数の繭が、割れ、中から、手足の多い、人影が、天井から、降り注ぐ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kumo-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kumo-h2", visible: false },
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
        { type: "lights", group: "km2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "天井から、糸が、びっしり、降りてくる。出口の戸が、糸で、封じられていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "km2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kumo-h2", visible: true },
        { type: "move", target: "kumo-h2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kumo-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kumo-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kumo-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "山荘の納屋の蜘蛛",
          text: "「つかまえた」\n翌朝、納屋の梁に、繭が一つ、増えていた。中に、あなたの靴音が、聞こえるほどの、何かが、いた。",
        },
      ],
    })),
  ],
};
