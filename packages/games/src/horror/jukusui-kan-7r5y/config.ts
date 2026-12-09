import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「観測所の百葉箱」の演出データ。
 * 百葉箱 shelter → logbook → anemo → radio2 の interact 連鎖、zone 発火の窓曇り、人影 observer / fog、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jukusui-kan-7r5y",
  title: "観測所の百葉箱",
  intro: [
    "霧の山頂。",
    "風の音が、時々、止まる。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.07, 0.08, 0.1], density: 0.03 },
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
        { type: "subtitle", text: "山頂の観測所。霧。定時観測まで、あと十分。", duration: 5 },
        { type: "objective", text: "百葉箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shelter", label: "百葉箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shelter" }, volume: 0.6 },
        { type: "subtitle", text: "百葉箱の温度計が、３６．５℃。外は、氷点下。", duration: 5 },
        { type: "objective", text: "記録簿を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "logbook", label: "記録簿を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "logbook" }, volume: 0.6 },
        { type: "subtitle", text: "記録簿の前回の欄。「背後に在室　一名」。筆跡は、あなた。", duration: 5 },
        { type: "objective", text: "風速計を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "anemo", label: "風速計を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "anemo" }, volume: 0.6 },
        { type: "subtitle", text: "風速計が、無風なのに、回り続ける。回転が、人の歩調に、似ている。", duration: 5 },
        { type: "objective", text: "無線を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "radio2", label: "無線を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "static", at: { node: "radio2" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、麓の局。「山頂は無人のはずです」。「では、そこに、いるのは」。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "観測窓が、一面、白く曇る。内側から、指で、字が、書かれていく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "observer", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "前任の観測員が、百葉箱の横に、立っている。ずっと、温度計を、読んでいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "observer", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "observer", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "fog", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "霧の中から、白い人影。観測窓に、手を、ついている。足元に、足跡は、ない。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "fog", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "fog", visible: false },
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
        { type: "lights", group: "obs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "霧笛が、近くで、鳴る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "obs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "fog", visible: true },
        { type: "move", target: "fog", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "fog", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fog" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "fog" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "観測所の百葉箱",
          text: "「定時観測　異常なし」\n翌朝、観測所の記録は、一晩も欠かさず、続いていた。最後の行の観測者名は、あなたの名前。筆跡は、まだ、湿っていた。",
        },
      ],
    })),
  ],
};
