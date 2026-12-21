import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「路面電車の車庫」の演出データ。
 * 運転台 untendai → yukisaki → tsurikawa → seigyo の interact 連鎖、zone 発火の発車ベル、人影 joukyaku / joukyaku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shaden-sharyo-nkb7",
  title: "路面電車の車庫",
  intro: [
    "終電後の車庫。",
    "遠くで、レールの軋む音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.03, 0.04, 0.03], density: 0.035 },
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
        { type: "subtitle", text: "終電後の路面電車の車庫。最終点検を、始める。", duration: 5 },
        { type: "objective", text: "運転台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "untendai", label: "運転台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "untendai" }, volume: 0.6 },
        { type: "subtitle", text: "運転台のメーターの針が、全て、右に振り切れている。電源は、入っていない。", duration: 5 },
        { type: "objective", text: "行先表示を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "yukisaki", label: "行先表示を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "yukisaki" }, volume: 0.6 },
        { type: "subtitle", text: "行先表示が「七番目の停留所」に変わる。路線図に、そんな駅は、ない。", duration: 5 },
        { type: "objective", text: "吊り革を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tsurikawa", label: "吊り革を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tsurikawa" }, volume: 0.6 },
        { type: "subtitle", text: "吊り革が、全て、同じ方向に、傾いている。誰かが、一斉に、掴んでいる角度で。", duration: 5 },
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
        { type: "sound", sound: "rumble", at: { node: "seigyo" }, volume: 0.6 },
        { type: "subtitle", text: "制御盤のレバーが、勝手に、前へ倒れる。電車が、ゆっくり、動き出す。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "車庫の電灯が、一つずつ、消える。発車ベルが、車内で、鳴り響く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "joukyaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "車内の座席に、乗客が、一人。回送の電車なのに、降りる気配もなく、吊り革だけが、揺れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "joukyaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "joukyaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "joukyaku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "車両の窓が、一枚ずつ、人の顔で埋まる。全員の目が、運転台の、あなたを見ている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "joukyaku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "joukyaku2", visible: false },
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
        { type: "lights", group: "sd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "動き出した車両の窓に、人影が、びっしり、並ぶ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "joukyaku2", visible: true },
        { type: "move", target: "joukyaku2", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "joukyaku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "joukyaku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "joukyaku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "路面電車の車庫",
          text: "「次は、七番目の停留所です」\n翌朝、車庫の電車は、定位置にあった。運転台のメーターには、あなたの手袋が、挟まっていた。",
        },
      ],
    })),
  ],
};
