import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「工場送迎バスの最終便」の演出データ。
 * interact 連鎖、zone 発火、人影 bus-hito / bus-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shuttle-bus-kouya-hikae-6c2u",
  title: "工場送迎バスの最終便",
  intro: [
    "深夜のバス車内。",
    "エンジンの低い音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "深夜の送迎バス。最終便を、走らせる。", duration: 5 },
        { type: "objective", text: "降車ボタンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "button", label: "降車ボタンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "button" }, volume: 0.6 },
        { type: "subtitle", text: "降車ボタンが、点灯している。押した、指の跡。席は、空いている。", duration: 5 },
        { type: "objective", text: "運転席を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "driver", label: "運転席を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "driver" }, volume: 0.6 },
        { type: "subtitle", text: "運転席の後ろのミラー。座席に、人の形の、影が、増えていく。", duration: 5 },
        { type: "objective", text: "料金箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ryoukin", label: "料金箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ryoukin" }, volume: 0.6 },
        { type: "subtitle", text: "料金箱の中に、見知らぬ、旧い、硬貨。投入口に、血の跡。", duration: 5 },
        { type: "objective", text: "吊り革を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tsurikawa", label: "吊り革を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "tsurikawa" }, volume: 0.6 },
        { type: "subtitle", text: "吊り革が、全部、同じ向きに、揺れている。誰かが、通り抜けた、風。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ピンポン、と、降車ボタンの音。誰も乗っていない、車内の、奥から。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bus-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "最後尾の座席、作業着の人影。窓に額を、つけたまま、微動だにしない。窓の外には、何もない、闇。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bus-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bus-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bus-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "バスが、急ブレーキ。作業着の人影が、通路を、這って、足元に、のしかかる。顔が、真っ暗な、窓ガラスのよう。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bus-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bus-hito2", visible: false },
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
        { type: "lights", group: "sb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "バスの扉が、ぷしゅー、と、閉まる。車内灯が、消え、降車ボタンが、全部、いっせいに、点灯する。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bus-hito2", visible: true },
        { type: "move", target: "bus-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bus-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bus-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bus-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "工場送迎バスの最終便",
          text: "「つぎは、あなたの、おうち」\n翌朝、バスの車庫の運転席に、あなたの制帽。降車ボタンは、全部、まだ、点灯していた。",
        },
      ],
    })),
  ],
};
