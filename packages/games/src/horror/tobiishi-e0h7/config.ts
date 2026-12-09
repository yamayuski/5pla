import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「飛び石」の演出データ。
 * 河原の灯り group bank、対岸の灯り group far、石番号の看板 n3/n6/n9/n12（interact）、人影 w1〜w3。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tobiishi-e0h7",
  title: "飛び石",
  intro: [
    "増水した山あいの川。橋は流されて、対岸には飛び石で渡るしかない。",
    "石は十二個。数を間違えなければ、渡れるという。",
  ],
  spawn: { position: [0, 1.6, 0.2], lookAt: [0, 1.4, 12] },
  fog: { color: [0.03, 0.04, 0.05], density: 0.018 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.4 },
        { type: "subtitle", text: "増水した川を、飛び石で渡る。石は、十二個。", duration: 5 },
        { type: "objective", text: "石の数を数えながら、対岸へ渡る" },
      ],
    },
    {
      id: "n3",
      when: { type: "interact", target: "n3", label: "石を数える", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "三つ目。足の下の水が、さっきより、高い。", duration: 5 },
        { type: "sound", sound: "drip", at: "player", volume: 0.5 },
      ],
    },
    {
      id: "far-on",
      when: { type: "time", at: 35 },
      actions: [
        { type: "visible", target: "w1", visible: true },
        { type: "subtitle", text: "対岸に、誰かが立っている。こちらを、見ている気がする。", duration: 5 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "n6",
      when: { type: "interact", target: "n6", label: "石を数える", maxDistance: 3 },
      requires: ["n3"],
      actions: [
        { type: "subtitle", text: "六つ目。……さっき数えた三つ目の石が、まだ、足元にある。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
        { type: "visible", target: "w1", visible: false },
        { type: "visible", target: "w2", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "w2-gone",
      when: { type: "lookAway", target: "w2", minAngleDeg: 65 },
      requires: ["n6"],
      actions: [
        { type: "visible", target: "w2", visible: false },
        { type: "visible", target: "w3", visible: true },
        { type: "sound", sound: "drip", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "人影が、川の真ん中の石の上に、移っている。", duration: 5 },
      ],
    },
    {
      id: "n9",
      when: { type: "interact", target: "n9", label: "石を数える", maxDistance: 3 },
      requires: ["n6"],
      actions: [
        { type: "subtitle", text: "九つ目。石は、あと三つのはず。……前の石が、まだ十二個、見えている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "auto-n",
      when: { type: "time", at: 110 },
      unless: ["n6"],
      actions: [
        { type: "subtitle", text: "水音に混じって、石を数える声が聞こえる。……自分の声ではない。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "rise",
      when: { type: "time", at: 160 },
      actions: [
        { type: "lights", group: "bank", on: false },
        { type: "shake", intensity: 0.03, duration: 2 },
        { type: "sound", sound: "rumble", at: "player", volume: 0.6 },
        { type: "subtitle", text: "急に水かさが増した。背後の石が、ひとつずつ、沈んでいく。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "fog", density: 0.06, duration: 6 },
        { type: "objective", text: "対岸へ急ぐ" },
      ],
    },
    {
      id: "n12",
      when: { type: "interact", target: "n12", label: "十二個目の石に立つ", maxDistance: 3 },
      requires: ["rise"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "far", on: true },
        { type: "visible", target: "w3", visible: false },
        { type: "visible", target: "w1", visible: true },
        { type: "face", target: "w1" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "sound", sound: "breath", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "十二個目。対岸の灯りが、点いた。……石の数は、十三個目が、ある。", duration: 5 },
      ],
    },
    {
      id: "n12-auto",
      when: { type: "time", at: 215 },
      unless: ["n12", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "far", on: true },
        { type: "visible", target: "w3", visible: false },
        { type: "visible", target: "w1", visible: true },
        { type: "face", target: "w1" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "対岸の灯りが点いた。立っていた人が、すぐそこまで、来ている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "w1", maxAngleDeg: 24, maxDistance: 20 },
      requiresAny: ["n12", "n12-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "w1" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "w1" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "飛び石",
          text: "翌朝、河原で見つかった靴は、片方だけだった。\n地元の人は言う。あの川の飛び石は、昔から、いつも一つ足りない、と。",
        },
      ],
    })),
  ],
};
