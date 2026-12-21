import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「スキー場リフトの最終便」の演出データ。
 * interact 連鎖、zone 発火、人影 ski-hito / ski-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "ski-lift-hatsu-ryouan-ntpd",
  title: "スキー場リフトの最終便",
  intro: [
    "吹雪の山頂小屋。",
    "リフトの軋み。",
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
        { type: "subtitle", text: "吹雪の山頂小屋。最終便の、確認。", duration: 5 },
        { type: "objective", text: "リフトの座席を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "seat", label: "リフトの座席を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "seat" }, volume: 0.6 },
        { type: "subtitle", text: "座席の安全バーが、下りている。座面に、雪が、へこんで、人の形。", duration: 5 },
        { type: "objective", text: "緊急停止ボタンを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "stopbtn", label: "緊急停止ボタンを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "stopbtn" }, volume: 0.6 },
        { type: "subtitle", text: "緊急停止ボタンの、ガラスが、内側から、割れている。押された跡。", duration: 5 },
        { type: "objective", text: "ゴーグルを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "gogle", label: "ゴーグルを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "gogle" }, volume: 0.6 },
        { type: "subtitle", text: "ゴーグルのレンズに、映る、あなたの背後の、人影。振り向くと、いない。", duration: 5 },
        { type: "objective", text: "雪かきを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shovel", label: "雪かきを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shovel" }, volume: 0.6 },
        { type: "subtitle", text: "雪かきで、掘ると、雪の下から、スキー板の先。続いて、手袋。まだ、動く。", duration: 5 },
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
        { type: "subtitle", text: "リフトが、ひとりでに、動く。座席には、誰も、乗っていないのに、揺れている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ski-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "リフト小屋の窓の向こう、スキーウェアの人影。ゴーグルを、つけたまま、じっと、こちらを、のぞいている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ski-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ski-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ski-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "リフトの座席が、全部、ガタン、と、止まる。ゴーグルの人影が、窓を、割って、手を伸ばす。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ski-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ski-hito2", visible: false },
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
        { type: "subtitle", text: "山頂小屋の電気が、落ちる。外の吹雪が、窓を、叩く。リフトの座席が、小屋の入口に、ゆっくり、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ski-hito2", visible: true },
        { type: "move", target: "ski-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ski-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ski-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ski-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "スキー場リフトの最終便",
          text: "「のりませんか、さいごの、いっぽん」\n翌朝、リフトの最終便の座席に、あなたのゴーグルだけが、雪に埋もれて、座っていた。",
        },
      ],
    })),
  ],
};
