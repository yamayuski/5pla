import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「サウナ室の砂時計」の演出データ。
 * interact 連鎖、zone 発火、人影 otoko / otoko2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yado-sauna-hakkou-jgse",
  title: "サウナ室の砂時計",
  intro: [
    "スパ施設のサウナ室。",
    "遠くで、水の流れる音。",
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
        { type: "subtitle", text: "スパのサウナ室。砂時計が、落ちきるまで、耐える。", duration: 5 },
        { type: "objective", text: "砂時計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sunadokei", label: "砂時計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sunadokei" }, volume: 0.6 },
        { type: "subtitle", text: "砂時計の砂が、落ちきる。誰も、触れていないのに、ひっくり返った。", duration: 5 },
        { type: "objective", text: "ストーブを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "stoveS", label: "ストーブを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "stoveS" }, volume: 0.6 },
        { type: "subtitle", text: "温度計の針が、百度を、超える。それなのに、肌が、ひどく、冷たい。", duration: 5 },
        { type: "objective", text: "段の腰掛けを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "koshikake", label: "段の腰掛けを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "koshikake" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの石から、立ち昇る湯気が、人の顔の形になる。", duration: 5 },
        { type: "objective", text: "温度計を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ondo", label: "温度計を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "ondo" }, volume: 0.6 },
        { type: "subtitle", text: "上段の腰掛けに、人の形の、水たまり。さっきまで、いなかった。", duration: 5 },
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
        { type: "subtitle", text: "熱気が、息を、重くする。砂が、さらさらと、落ちている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "otoko", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "腰掛けの上段に、タオルを、頭から、被った人影。熱の中で、微動だにしない。湯気も、汗もない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "otoko", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "otoko", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "otoko2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "サウナ室の全ての腰掛けに、人影が、座っている。タオルが、一斉に落ち、全員が、あなたを、見る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "otoko2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "otoko2", visible: false },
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
        { type: "lights", group: "sa", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "サウナ室の扉の取っ手が、熱くて、握れない。湯気が、視界を、塞ぐ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sa", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "otoko2", visible: true },
        { type: "move", target: "otoko2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "otoko2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "otoko2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "otoko2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "サウナ室の砂時計",
          text: "「あと、十二分」\n翌朝、サウナ室の砂時計は、ひっくり返ったまま、止まっていた。腰掛けには、あなたの、汗の跡だけが、残っていた。",
        },
      ],
    })),
  ],
};
