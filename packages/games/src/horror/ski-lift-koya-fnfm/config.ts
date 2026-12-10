import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「スキー場のリフト小屋」の演出データ。
 * リフト操作盤 lift → meibo2 → cam2 → stove2 の interact 連鎖、zone 発火の吹雪、人影 skier / yukidaruma、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ski-lift-koya-fnfm",
  title: "スキー場のリフト小屋",
  intro: [
    "閉場後のスキー場。",
    "遠くで、リフトの、鎖の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.07, 0.08, 0.09], density: 0.04 },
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
        { type: "subtitle", text: "閉場後のスキー場。リフト小屋で、最終便の点検を、する。", duration: 5 },
        { type: "objective", text: "リフト操作盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "lift", label: "リフト操作盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "lift" }, volume: 0.6 },
        { type: "subtitle", text: "リフトは、停止中。なのに、椅子が、一脚ずつ、山頂から、降りてくる。", duration: 5 },
        { type: "objective", text: "搭乗者名簿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "meibo2", label: "搭乗者名簿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meibo2" }, volume: 0.6 },
        { type: "subtitle", text: "搭乗者名簿。本日の最終搭乗者は、あなた。時刻は、まだ、これから。", duration: 5 },
        { type: "objective", text: "モニターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "cam2", label: "モニターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "cam2" }, volume: 0.6 },
        { type: "subtitle", text: "モニター。降りてくる椅子に、全員、人影が、座っている。全員、うつむいている。", duration: 5 },
        { type: "objective", text: "ストーブを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "stove2", label: "ストーブを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "stove2" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブが、消える。窓の外のリフトの鎖が、小屋の前で、止まる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "吹雪が、小屋の壁を、揺らす。リフトの鎖の音が、すぐそこまで、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "skier", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の雪の上に、スキーヤー。ゴーグルの奥は、闇。ストックで、小屋の壁を、叩いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "skier", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "skier", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yukidaruma", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "小屋の戸口から、雪まみれの人影。リフトの椅子の、鎖を、引きずっている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yukidaruma", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yukidaruma", visible: false },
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
        { type: "lights", group: "sl", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の戸の前で、鎖の音が、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sl", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yukidaruma", visible: true },
        { type: "move", target: "yukidaruma", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yukidaruma", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yukidaruma" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yukidaruma" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "スキー場のリフト小屋",
          text: "「最終便、満員」\n翌朝、リフトの最後の椅子に、スキー板と、ゴーグルが、置かれていた。ゴーグルには、あなたの顔が、映っていた。",
        },
      ],
    })),
  ],
};
