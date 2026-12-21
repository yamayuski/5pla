import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「保育園の夕暮れのお迎え」の演出データ。
 * interact 連鎖、zone 発火、人影 enji / enji2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hoikuen-odori-yuugata-y3yy",
  title: "保育園の夕暮れのお迎え",
  intro: [
    "夕暮れの保育園。",
    "遠くで、童謡の、オルゴール。",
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
        { type: "subtitle", text: "夕暮れの保育園。お迎えの確認を、する。", duration: 5 },
        { type: "objective", text: "名簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "meiboH", label: "名簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meiboH" }, volume: 0.6 },
        { type: "subtitle", text: "名簿は、十二名。数えると、十三。一人多い。名前が、塗りつぶされている。", duration: 5 },
        { type: "objective", text: "お昼寝布団を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "futonH", label: "お昼寝布団を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "futonH" }, volume: 0.6 },
        { type: "subtitle", text: "お昼寝布団の一つが、人の形に、膨らんでいる。小さな寝息。名簿に、その子の名前はない。", duration: 5 },
        { type: "objective", text: "靴箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kutsubako", label: "靴箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "kutsubako" }, volume: 0.6 },
        { type: "subtitle", text: "靴箱に、小さな靴が、一足、余っている。靴の中が、濡れている。", duration: 5 },
        { type: "objective", text: "積み木の棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tsumiki", label: "積み木の棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tsumiki" }, volume: 0.6 },
        { type: "subtitle", text: "積み木が、「かえして」と、並んでいる。誰が、並べたのか。", duration: 5 },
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
        { type: "subtitle", text: "教室の隅で、積み木が、崩れた。誰も、触れていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "enji", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "積み木の棚の陰に、小さな人影。背を向けたまま、積み木を、積んでいる。顔は、一度も、こちらを、向かない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "enji", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "enji", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "enji2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての布団が、一斉にめくれる。小さな人影が、無数に、起き上がり、全員が、あなたの手を、握る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "enji2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "enji2", visible: false },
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
        { type: "lights", group: "hu", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小さな足音が、教室に、増える。お迎えの時間は、もう、過ぎている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hu", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "enji2", visible: true },
        { type: "move", target: "enji2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "enji2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "enji2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "enji2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "保育園の夕暮れのお迎え",
          text: "「お迎え、まだ？」\n翌朝、保育園の名簿は、十三名になっていた。最後の名前は、あなたの、子供の頃の、名前だった。",
        },
      ],
    })),
  ],
};
