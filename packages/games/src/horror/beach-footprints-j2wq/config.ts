import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「足跡」の演出データ。
 * 海から焚き火へ向かって増えていく足跡 fp-1〜12、焚き火 fire（灯り group fire、フック fireDie で消える）、
 * 波打ち際の walker、最後に背後の砂丘側へ現れる behind。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "beach-footprints-j2wq",
  title: "足跡",
  intro: [
    "冬の夜の砂浜。流れ着いた流木で焚き火をおこした。人は、ほかに誰もいない。",
    "波打ち際から、足跡が一本、こちらへ向かって続いている。……いや、まだ、なかった。",
  ],
  spawn: { position: [0, 1.6, 3.2], lookAt: [0, 1.0, 20] },
  fog: { color: [0.03, 0.04, 0.05], density: 0.022 },
  ambient: { intensity: 0.08, color: [0.7, 0.8, 1] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 40, range: 16, color: [1, 0.97, 0.9] },
  walkSpeed: 0.08,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: [0, 0, 40], volume: 0.4 },
        { type: "subtitle", text: "潮騒と、薪のはぜる音。焚き火の灯りが届くのは、ほんの数メートル。", duration: 5 },
        { type: "objective", text: "朝まで焚き火を守る（足跡の数を数えておく）" },
      ],
    },
    {
      id: "prints-1",
      when: { type: "time", at: 40 },
      actions: [
        { type: "visible", target: "fp-1", visible: true },
        { type: "visible", target: "fp-2", visible: true },
        { type: "visible", target: "fp-3", visible: true },
        { type: "visible", target: "fp-4", visible: true },
        { type: "sound", sound: "step", at: [0, 0, 30], volume: 0.5 },
        { type: "subtitle", text: "波打ち際に、足跡が四つ。海の方から、浜へ上がってきたものだ。", duration: 5 },
      ],
    },
    {
      id: "prints-2",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "fp-5", visible: true },
        { type: "visible", target: "fp-6", visible: true },
        { type: "visible", target: "fp-7", visible: true },
        { type: "visible", target: "fp-8", visible: true },
        { type: "visible", target: "walker", visible: true },
        { type: "sound", sound: "drip", at: [0, 0, 34], volume: 0.7 },
        { type: "subtitle", text: "足跡が八つに増えている。波打ち際に、濡れた人影が立って、こちらを見ている。", duration: 6 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "walker-seen",
      when: { type: "look", target: "walker", maxAngleDeg: 12, maxDistance: 40 },
      requires: ["prints-2"],
      actions: [{ type: "heartbeat", bpm: 90 }],
    },
    {
      id: "walker-near",
      when: { type: "lookAway", target: "walker", minAngleDeg: 60 },
      requires: ["walker-seen"],
      actions: [
        { type: "move", target: "walker", to: [0, 0, 22], duration: 0.2 },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "目を離した間に、人影は十メートルも近づいていた。", duration: 4 },
      ],
    },
    {
      id: "prints-3",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "fp-9", visible: true },
        { type: "visible", target: "fp-10", visible: true },
        { type: "visible", target: "fp-11", visible: true },
        { type: "visible", target: "fp-12", visible: true },
        { type: "visible", target: "walker", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "足跡は十二。いちばん新しい足跡は、焚き火のすぐ手前まで来ている。人影は、もう見えない。", duration: 6 },
        { type: "drone", level: 0.2 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "fire-out",
      when: { type: "time", at: 205 },
      actions: [
        { type: "custom", name: "fireDie" },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "sound", sound: "rumble", at: [0, 0, 36], volume: 1 },
        { type: "shake", intensity: 0.02, duration: 1 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "火が、ふっと消えた。足跡はライトの先で、焚き火を回りこんで……自分の足元で、止まっている。", duration: 7 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "behind-show",
      when: { type: "after", trigger: "fire-out", delay: 9 },
      actions: [
        { type: "visible", target: "behind", visible: true },
        { type: "sound", sound: "breath", at: { node: "behind" }, volume: 0.9 },
        { type: "sound", sound: "drip", at: { node: "behind" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "背後の砂丘の側から、水が滴る音。足跡の数は、十三になっている。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "behind", maxAngleDeg: 25, maxDistance: 9 },
      requires: ["behind-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "behind" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "behind", visible: true }, { type: "jumpscare", figure: "behind" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "足跡",
          text: "翌朝、砂浜には焚き火の跡と、海から続く十三の足跡が残っていた。\n足跡は十三番目で止まり、そこから先には、戻る足跡が一つも無かった。",
        },
      ],
    })),
  ],
};
