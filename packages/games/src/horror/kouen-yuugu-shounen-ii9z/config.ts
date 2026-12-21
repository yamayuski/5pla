import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「公園の回転遊具」の演出データ。
 * interact 連鎖、zone 発火、人影 yuugu-hito / yuugu-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kouen-yuugu-shounen-ii9z",
  title: "公園の回転遊具",
  intro: [
    "夜の公園。",
    "風のない、遊具の軋み。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "夜の公園。見回りの途中、遊具を、確かめる。", duration: 5 },
        { type: "objective", text: "回転遊具を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kaiten", label: "回転遊具を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kaiten" }, volume: 0.6 },
        { type: "subtitle", text: "ブランコが、小さく、揺れる。座面の下に、小さな足の、濡れた跡。", duration: 5 },
        { type: "objective", text: "ブランコを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "buranko", label: "ブランコを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "buranko" }, volume: 0.6 },
        { type: "subtitle", text: "砂場に、足跡。大人の足が、子供の跡に、重なり、あなたの靴と、同じ。", duration: 5 },
        { type: "objective", text: "砂場を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "sunaba", label: "砂場を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "sunaba" }, volume: 0.6 },
        { type: "subtitle", text: "水飲み場の蛇口から、ぽた、ぽたと、水。「あ、そ、ぼ」", duration: 5 },
        { type: "objective", text: "水飲み場を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mizu", label: "水飲み場を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "mizu" }, volume: 0.6 },
        { type: "subtitle", text: "回転遊具の影が、増えた。乗っている影の数が、毎周、一つ、多い。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "回転遊具が、きい、と、一回転した。誰も、押していない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yuugu-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "砂場の脇に、子供の人影。後ろ向きで、砂を、掘り続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yuugu-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yuugu-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yuugu-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "公園の遊具が、全て、一斉に、回る。子供の影が、振り向く。顔の部分は、砂。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yuugu-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yuugu-hito2", visible: false },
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
        { type: "lights", group: "ky", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "公園の外灯が、一斉に、消える。倉庫の戸が、外から、砂で、埋められていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ky", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yuugu-hito2", visible: true },
        { type: "move", target: "yuugu-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yuugu-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuugu-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yuugu-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "公園の回転遊具",
          text: "「つぎ、おに、ね」\n翌朝、公園の回転遊具に、あなたの、見回り用の懐中電灯が、点いたまま、乗っていた。",
        },
      ],
    })),
  ],
};
