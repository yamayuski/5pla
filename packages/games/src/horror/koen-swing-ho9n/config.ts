import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ブランコの数」の演出データ。
 * 街灯 group park、ブランコ swing-1〜4（move で揺らす）、人影 kid / rider。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "koen-swing-ho9n",
  title: "ブランコの数",
  intro: [
    "夜の小さな公園で、見回りをする。",
    "ブランコは四台。注意書きには、そう書いてある。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 12] },
  fog: { color: [0.03, 0.04, 0.04], density: 0.015 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "creak", at: "player", volume: 0.2 },
        { type: "subtitle", text: "夜の公園。ブランコの鎖が、小さく鳴っている。", duration: 5 },
        { type: "objective", text: "公園を一周して見回る" },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 20 },
      actions: [
        { type: "move", target: "swing-2", to: [-1, 0.5, 16.2], duration: 1.5 },
        { type: "sound", sound: "creak", at: { node: "swing-2" }, volume: 0.5 },
        { type: "subtitle", text: "奥の二台目が、揺れている。風はない。", duration: 4 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "s1b",
      when: { type: "after", trigger: "s1", delay: 3 },
      actions: [
        { type: "move", target: "swing-2", to: [-1, 0.5, 17.8], duration: 1.5 },
      ],
    },
    {
      id: "count",
      when: { type: "interact", target: "count", label: "注意書きを読む", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "ブランコ 四台。……奥で、いま、五つ目が、鳴った。", duration: 5 },
      ],
    },
    {
      id: "kid",
      when: { type: "time", at: 70 },
      actions: [
        { type: "visible", target: "kid", visible: true },
        { type: "sound", sound: "giggle", at: { node: "kid" }, volume: 0.5 },
        { type: "subtitle", text: "滑り台の上に、小さな人影。", duration: 4 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "kid-gone",
      when: { type: "lookAway", target: "kid", minAngleDeg: 65 },
      requires: ["kid"],
      actions: [
        { type: "visible", target: "kid", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "振り返ると、いない。砂場に、小さな足跡が一組。", duration: 4 },
      ],
    },
    {
      id: "s2",
      when: { type: "time", at: 110 },
      actions: [
        { type: "move", target: "swing-1", to: [-3, 0.5, 16], duration: 1.5 },
        { type: "move", target: "swing-3", to: [1, 0.5, 16], duration: 1.5 },
        { type: "move", target: "swing-4", to: [3, 0.5, 16], duration: 1.5 },
        { type: "sound", sound: "creak", at: "player", volume: 0.7 },
        { type: "subtitle", text: "四台とも、揺れはじめた。同じ向き、同じ速さで。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "s2b",
      when: { type: "after", trigger: "s2", delay: 3 },
      actions: [
        { type: "move", target: "swing-1", to: [-3, 0.5, 18], duration: 1.5 },
        { type: "move", target: "swing-3", to: [1, 0.5, 18], duration: 1.5 },
        { type: "move", target: "swing-4", to: [3, 0.5, 18], duration: 1.5 },
        { type: "move", target: "swing-2", to: [-1, 0.5, 18], duration: 1.5 },
      ],
    },
    {
      id: "lights",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "park", on: false },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "街灯が落ちた。ブランコの鎖の音だけが、暗がりの中で揃っている。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "lights-on",
      when: { type: "after", trigger: "lights", delay: 4 },
      actions: [
        { type: "lights", group: "park", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rider", visible: true },
        { type: "subtitle", text: "二台目の座板に、髪の長い人が座っている。……さっきまで、いなかった。", duration: 5 },
        { type: "heartbeat", bpm: 124 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "rider-away",
      when: { type: "lookAway", target: "rider", minAngleDeg: 70 },
      requires: ["lights-on"],
      actions: [
        { type: "move", target: "rider", to: [-1, 0.5, 14], duration: 2 },
        { type: "sound", sound: "step", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "ブランコの鎖が、止まった。足音が、近づく。", duration: 4 },
        { type: "heartbeat", bpm: 135 },
      ],
    },
    {
      id: "final",
      when: { type: "zone", center: [0, 1.5, 12], radius: 4 },
      requires: ["lights-on"],
      unless: SCARES,
      actions: [
        { type: "move", target: "rider", to: [-1, 0, 13], duration: 1.5 },
        { type: "sound", sound: "breath", at: "behind", volume: 0.8 },
        { type: "heartbeat", bpm: 142 },
      ],
    },
    {
      id: "auto",
      when: { type: "time", at: 250 },
      unless: ["final", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "rider", to: [-1, 0, 14], duration: 2 },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.8 },
        { type: "heartbeat", bpm: 142 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rider", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["final", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rider" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rider" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ブランコの数",
          text: "翌朝、公園の注意書きには「ブランコ　五台」と書き換えられていた。\n近所の人は、「五台、昔からありますよ」と答えた。",
        },
      ],
    })),
  ],
};
