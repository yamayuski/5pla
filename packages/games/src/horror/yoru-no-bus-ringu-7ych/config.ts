import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「降車ボタン」の演出データ。
 * interact 連鎖、zone 発火、人影 noriai / noriai2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yoru-no-bus-ringu-7ych",
  title: "降車ボタン",
  intro: [
    "終バスの車内。",
    "遠くで、エンジン音。",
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
        { type: "subtitle", text: "終バスの車内。ひとり、揺られている。", duration: 5 },
        { type: "objective", text: "降車ボタンを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "botan", label: "降車ボタンを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "botan" }, volume: 0.6 },
        { type: "subtitle", text: "降車ボタンが、点灯する。押していない。窓の外は、停留所のない、闇。", duration: 5 },
        { type: "objective", text: "運転席を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "untenseki", label: "運転席を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "untenseki" }, volume: 0.6 },
        { type: "subtitle", text: "運転席が、無人。ハンドルだけが、ゆるやかに、切られている。", duration: 5 },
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
        { type: "sound", sound: "rattle", at: { node: "tsurikawa" }, volume: 0.6 },
        { type: "subtitle", text: "吊り革が、全て、同じ方向に、揺れる。後ろへ、引かれるように。", duration: 5 },
        { type: "objective", text: "後部座席を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "koubu", label: "後部座席を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "koubu" }, volume: 0.6 },
        { type: "subtitle", text: "後部座席に、濡れた座面。乗客の、体温だけ、残して。", duration: 5 },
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
        { type: "subtitle", text: "「次、止まります」。アナウンスが、誰もいない停留所を、告げた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "noriai", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "後部座席に、帽子を目深にかぶった、乗客。降車ボタンを、ゆっくり、押し続けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "noriai", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "noriai", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "noriai2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての降車ボタンが、一斉に、点灯する。帽子の下の暗闇が、通路を、這って、迫る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "noriai2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "noriai2", visible: false },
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
        { type: "lights", group: "bu", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ドアが、閉まったまま、開かない。車窓の景色が、止まって、バスだけ、走っている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "bu", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "noriai2", visible: true },
        { type: "move", target: "noriai2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "noriai2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "noriai2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "noriai2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "降車ボタン",
          text: "「次は、終点です」\n翌朝、車庫のバスの座席に、あなたの定期入れだけが、落ちていた。",
        },
      ],
    })),
  ],
};
