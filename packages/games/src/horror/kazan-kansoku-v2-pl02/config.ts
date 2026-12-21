import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「火山観測壕の振動計」の演出データ。
 * interact 連鎖、zone 発火、人影 kv-hito / kv-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kazan-kansoku-v2-pl02",
  title: "火山観測壕の振動計",
  intro: [
    "火山の夜。",
    "低い地鳴り、ガスの噴出音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "夜の火山観測壕で、振動計を確認する。", duration: 5 },
        { type: "objective", text: "振動計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shindou", label: "振動計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shindou" }, volume: 0.6 },
        { type: "subtitle", text: "観測机の日誌。「地下から、足音。数は、増加傾向」", duration: 5 },
        { type: "objective", text: "観測机を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tsukue", label: "観測机を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tsukue" }, volume: 0.6 },
        { type: "subtitle", text: "ヘルメット棚の数が、足りない。みんな、外に出た。", duration: 5 },
        { type: "objective", text: "ヘルメット棚を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "helmet", label: "ヘルメット棚を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "helmet" }, volume: 0.6 },
        { type: "subtitle", text: "硫黄の匂いが濃くなる。ガスマスクが、一つ、息をしている。", duration: 5 },
        { type: "objective", text: "ガスマスクを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "gasu", label: "ガスマスクを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "gasu" }, volume: 0.6 },
        { type: "subtitle", text: "床下から、ゆっくり、扉を叩く音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "振動計の針が、あなたの鼓動に、合っていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kv-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "壕の奥、ガスマスクを付けた人影。振動計の紙を、ちぎっては、口に、入れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kv-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kv-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kv-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "床が大きく揺れ、ガスマスクの人影が、天井を這って、あなたの頭上から迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kv-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kv-hito2", visible: false },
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
        { type: "lights", group: "kv", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "振動が、大きくなり、非常口の鉄扉が、歪んで、動かなくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kv", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kv-hito2", visible: true },
        { type: "move", target: "kv-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kv-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kv-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kv-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "火山観測壕の振動計",
          text: "「観測、継続」\n翌朝、観測所の記録に、地下からの振動波形が、残る。波形は、人の足音に、よく似ている。壕に、あなたの姿はない。",
        },
      ],
    })),
  ],
};
