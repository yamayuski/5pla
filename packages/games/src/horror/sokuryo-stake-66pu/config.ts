import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「測量杭の数え間違い」の演出データ。
 * 測量機 transit / 杭 stake-a〜c の interact 連鎖、人影 extra / surveyor、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sokuryo-stake-66pu",
  title: "測量杭の数え間違い",
  intro: [
    "山林の測量現場。夕暮れ。",
    "杭の本数は、十二本の、はずだ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 8] },
  fog: { color: [0.04, 0.05, 0.04], density: 0.018 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "山林の測量現場。日が暮れる前に、杭の本数を、確認しておく。十二本の、はずだ。", duration: 5 },
        { type: "objective", text: "測量機を覗く" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "transit", label: "測量機を覗く", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "transit" }, volume: 0.5 },
        { type: "subtitle", text: "レンズの向こうに、杭が、十三本。もう一本は、いま、立っている場所の、すぐ後ろ。", duration: 5 },
        { type: "objective", text: "杭を数える" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "a1",
      when: { type: "interact", target: "stake-a", label: "杭を数える", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "stake-a" }, volume: 0.6 },
        { type: "subtitle", text: "十二本。数え直す。十三本。杭の先に、爪で、引っかいた、あなたの名前。", duration: 5 },
        { type: "objective", text: "奥の杭を見る" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "stake-b", label: "奥の杭を見る", maxDistance: 3 },
      requires: ["a1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "stake-b" }, volume: 0.6 },
        { type: "subtitle", text: "杭の頭に、赤い布。結ばれた結び目は、あなたの、くせと、同じ結び方。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "e1",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "extra", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "入口寄りに、人影。数えるたびに、一歩ずつ、近づいている。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "e1-gone",
      when: { type: "lookAway", target: "extra", minAngleDeg: 70 },
      requires: ["e1"],
      actions: [
        { type: "visible", target: "extra", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "stake-c", label: "最後の杭を見る", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "stake-c" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.2 },
        { type: "subtitle", text: "打ち込まれて、いない。地面から、突き出して、いる。杭の下で、何かが、押し上げている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 148 },
      actions: [
        { type: "visible", target: "surveyor", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "杭の列の奥に、橙色の作業服。こちらに、旗を、振っている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "surveyor", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "surveyor", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "sanrin", on: false },
        { type: "drone", level: 0.3 },
        { type: "fog", density: 0.05, duration: 3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "林道の柵に、鎖が、巻かれた。杭の数が、十四本。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sanrin", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "extra", visible: true },
        { type: "move", target: "extra", to: [-1, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "extra", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "extra" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "extra" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "測量杭の数え間違い",
          text: "「一本、足りませんね」\n翌日の測量図には、あなたの立っていた場所に、杭の印が、一つ、増えていた。",
        },
      ],
    })),
  ],
};
