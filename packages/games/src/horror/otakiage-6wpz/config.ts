import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「お焚き上げ」の演出データ。
 * 炉の炎 group fire、境内灯 group yard、供養品の看板 offer1〜3（interact）、参道の人影 queue1〜4、神職 priest。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "otakiage-6wpz",
  title: "お焚き上げ",
  intro: [
    "閉鎖が決まった神社。最後のお焚き上げを、夜のうちに済ませてほしいと頼まれた。",
    "預かった品は、三つ。",
  ],
  spawn: { position: [0, 1.6, 0.5], lookAt: [0, 1.5, 14] },
  fog: { color: [0.03, 0.02, 0.02], density: 0.018 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.3 },
        { type: "subtitle", text: "神社の手伝い。預かった供養の品を、夜のうちに、お焚き上げする。", duration: 5 },
        { type: "objective", text: "三つの品を、順に炉へ入れる" },
      ],
    },
    {
      id: "o1",
      when: { type: "interact", target: "offer1", label: "炉に入れる", maxDistance: 3 },
      actions: [
        { type: "lights", group: "fire", on: true },
        { type: "visible", target: "queue1", visible: true },
        { type: "sound", sound: "rumble", at: "player", volume: 0.5 },
        { type: "subtitle", text: "一つ目、古い写真。炎が、ぼう、と大きくなる。……参道の奥に、白い人影。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "o2",
      when: { type: "interact", target: "offer2", label: "炉に入れる", maxDistance: 3 },
      requires: ["o1"],
      actions: [
        { type: "visible", target: "queue2", visible: true },
        { type: "sound", sound: "whisper", at: "player", volume: 0.5 },
        { type: "fog", density: 0.04, duration: 5 },
        { type: "subtitle", text: "二つ目、人形の髪。炎が揺れて、人影が、二人に。全員、こちらを向いて立っている。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "auto-o",
      when: { type: "time", at: 60 },
      unless: ["o1"],
      actions: [
        { type: "lights", group: "fire", on: true },
        { type: "visible", target: "queue1", visible: true },
        { type: "sound", sound: "rumble", at: "player", volume: 0.5 },
        { type: "subtitle", text: "炉に、誰も火をつけていないのに、炎が上がった。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "q-away",
      when: { type: "lookAway", target: "queue1", minAngleDeg: 65 },
      requires: ["o1"],
      actions: [
        { type: "visible", target: "queue3", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "人影が、参道に並び直している。数が、合わない。", duration: 5 },
      ],
    },
    {
      id: "o3",
      when: { type: "interact", target: "offer3", label: "炉に入れる", maxDistance: 3 },
      requires: ["o2"],
      actions: [
        { type: "visible", target: "queue3", visible: true },
        { type: "visible", target: "queue4", visible: true },
        { type: "lights", group: "yard", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "三つ目、名札。炎が一気に燃え上がり、境内の灯りが全部、落ちた。参道に、四人。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "炉を、見届ける" },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 160 },
      unless: ["o3"],
      actions: [
        { type: "lights", group: "yard", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "visible", target: "queue3", visible: true },
        { type: "visible", target: "queue4", visible: true },
        { type: "face", target: "queue1" },
        { type: "face", target: "queue2" },
        { type: "subtitle", text: "境内の灯りが落ちた。参道の全員が、こちらを向いている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "炉を、見届ける" },
      ],
    },
    {
      id: "priest",
      when: { type: "time", at: 205 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "priest", visible: true },
        { type: "face", target: "priest" },
        { type: "sound", sound: "whisper", at: { node: "priest" }, volume: 0.7 },
        { type: "lights", group: "fire", on: true },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "炎の前に、神職の姿をした人影。……神社に、神職は、もう、いないはず。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "priest", maxAngleDeg: 22, maxDistance: 18 },
      requiresAny: ["priest"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "priest" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "priest" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "お焚き上げ",
          text: "翌朝、炉には三つの品の灰と、四つ目の、燃え残った名札があった。\n名札には、昨夜の当番の名前が、書かれていた。",
        },
      ],
    })),
  ],
};
