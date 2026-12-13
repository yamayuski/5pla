import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「自転車置き場の通し番号」の演出データ。
 * interact 連鎖、zone 発火、人影 chuu-hito / chuu-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rosenzu-chuusha-bike-rmkc",
  title: "自転車置き場の通し番号",
  intro: [
    "団地の駐輪場。",
    "ベルの、余韻。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "団地の駐輪場。台数を、点検する。", duration: 5 },
        { type: "objective", text: "駐輪台帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "daichou", label: "駐輪台帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "daichou" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の台数と、実際の台数が、合わない。一台、多い。一台だけ、前輪が、まだ、回っている。", duration: 5 },
        { type: "objective", text: "空気入れを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "pump", label: "空気入れを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "pump" }, volume: 0.6 },
        { type: "subtitle", text: "空気入れが、勝手に、動く。タイヤは、すでに、パンパン。", duration: 5 },
        { type: "objective", text: "鍵束を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagi", label: "鍵束を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kagi" }, volume: 0.6 },
        { type: "subtitle", text: "鍵束の鍵が、すべて、同じ形。あなたの、家の鍵と。", duration: 5 },
        { type: "objective", text: "掲示板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keiji", label: "掲示板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "keiji" }, volume: 0.6 },
        { type: "subtitle", text: "掲示板に、貼り紙。「盗難注意。持ち主は、こちらを、見ている」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ちりん、と、ベルが、一つ、鳴った。誰も、触れていないのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "chuu-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "自転車の列の間に、傘を差した人影。濡れてもいないのに、傘の先から、水が、滴る。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "chuu-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "chuu-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "chuu-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "駐輪場のベルが、一斉に、鳴る。自転車が、倒れ、傘の下から、真っ白な顔が、のぞく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "chuu-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "chuu-hito2", visible: false },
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
        { type: "lights", group: "cb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "管理小屋の戸の前に、自転車が、びっしり、並ぶ。サドルの水が、床に、広がる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "chuu-hito2", visible: true },
        { type: "move", target: "chuu-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "chuu-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chuu-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "chuu-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "自転車置き場の通し番号",
          text: "「のって、いく？」\n翌朝、駐輪場の一台に、あなたの鍵が、刺さっていた。サドルは、まだ、濡れていた。",
        },
      ],
    })),
  ],
};
