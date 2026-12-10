import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「サーカスの楽屋テント」の演出データ。
 * 鏡 kagami → isho → dougu → egao の interact 連鎖、zone 発火の赤点滅、人影 clown / uma、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "circus-tent-gakuya-vaka",
  title: "サーカスの楽屋テント",
  intro: [
    "無人のサーカス小屋。",
    "象の、遠い鳴き声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.07, 0.04, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "千秋楽の夜。楽屋の衣装を、片付ける。", duration: 5 },
        { type: "objective", text: "化粧鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kagami", label: "化粧鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kagami" }, volume: 0.6 },
        { type: "subtitle", text: "鏡に映る楽屋で、ピエロが、あなたの顔に、化粧を、塗っている。振り向くと、誰もいない。", duration: 5 },
        { type: "objective", text: "衣装掛けを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "isho", label: "衣装掛けを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "isho" }, volume: 0.6 },
        { type: "subtitle", text: "衣装が、全部、人の形に、ふくらんでいる。袖が、こちらに向いて、手招き。", duration: 5 },
        { type: "objective", text: "道具箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "dougu", label: "道具箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "dougu" }, volume: 0.6 },
        { type: "subtitle", text: "道具箱のジャグリングのボール。全部、人の目。転がって、あなたを、追う。", duration: 5 },
        { type: "objective", text: "看板を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "egao", label: "看板を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "egao" }, volume: 0.6 },
        { type: "subtitle", text: "看板の笑顔が、一枚ずつ、塗りつぶされる。最後に、泣き顔が、あなたの顔。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "遠くで、ジンタの音楽。照明が、楽屋の端から、順に、赤く、点滅する。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "clown", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "楽屋の隅に、ピエロの衣装。中は、空洞のはずなのに、肩が、息に合わせて、上下している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "clown", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "clown", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "uma", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "看板の裏から、白塗りの影。笑顔のまま、逆さに歪んだ足取りで、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "uma", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "uma", visible: false },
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
        { type: "lights", group: "cr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "客席の方から、観客の、笑い声が、始まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "uma", visible: true },
        { type: "move", target: "uma", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "uma", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "uma" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "uma" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "サーカスの楽屋テント",
          text: "「アンコール」\n翌朝、サーカスは、跡形もなく、消えていた。町には、新しい看板が、立っていた。「新人ピエロ」。顔は、あなたと、同じだった。",
        },
      ],
    })),
  ],
};
