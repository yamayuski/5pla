import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「盆踊りの輪」の演出データ。
 * 櫓 yagura / 太鼓 taiko の interact 連鎖、人影 dancer-a/b / center、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "bonodori-wa-go8m",
  title: "盆踊りの輪",
  intro: [
    "盆踊りのあとの広場。",
    "櫓の太鼓が、ひとりでに、鳴っている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.5, 8] },
  fog: { color: [0.05, 0.04, 0.05], density: 0.012 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.2 },
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "盆踊り大会のあとの広場。櫓の片づけ当番。提灯の灯りが、まだ、残っている。", duration: 5 },
        { type: "objective", text: "櫓を確かめる" },
      ],
    },
    {
      id: "y1",
      when: { type: "interact", target: "yagura", label: "櫓を確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "yagura" }, volume: 0.5 },
        { type: "subtitle", text: "櫓の上から、太鼓の音。誰もいない。昼のうちに、撤収されたはずの。", duration: 5 },
        { type: "objective", text: "太鼓を確かめる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "taiko", label: "太鼓を確かめる", maxDistance: 3 },
      requires: ["y1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "taiko" }, volume: 0.8 },
        { type: "subtitle", text: "皮が、まだ、震えている。叩いた誰かの、手の跡。小さな、子供の。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "d1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "dancer-a", visible: true },
        { type: "visible", target: "dancer-b", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "広場の輪に、踊る人影が二人。みんな、同じ手振り、同じ速さで。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "d1-gone",
      when: { type: "lookAway", target: "dancer-a", minAngleDeg: 70 },
      requires: ["d1"],
      actions: [
        { type: "visible", target: "dancer-a", visible: false },
        { type: "visible", target: "dancer-b", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "y2",
      when: { type: "interact", target: "yagura", label: "もう一度、櫓を見る", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "yagura" }, volume: 0.7 },
        { type: "subtitle", text: "輪が、さっきより、小さい。踊りの人影が、一歩ずつ、櫓へ寄っている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "center", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "櫓の下で、背の高い影が、ひとり、踊っている。顔が、こちらを向いたまま。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "center", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "center", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "plaza", on: false },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "提灯が、一斉に、消えた。太鼓だけが、鳴っている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "plaza", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "center", visible: true },
        { type: "move", target: "center", to: [0, 0, 3], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "center", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "center" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "center" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "盆踊りの輪",
          text: "「輪に、入って」\n翌朝、広場の撤収記録には、輪の人数が「一人ぶん、足りない」と、書き添えられていた。",
        },
      ],
    })),
  ],
};
