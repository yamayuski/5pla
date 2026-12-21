import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「写真館の暗室現像」の演出データ。
 * バット batto → hikinobashi → shashin5 → anzento の interact 連鎖、zone 発火の波紋、人影 kazoku / kao、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "angshitsu-genzou-buuh",
  title: "写真館の暗室現像",
  intro: [
    "写真館の暗室。",
    "現像液の匂いが、狭い部屋に、満ちている。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
  fog: { color: [0.1, 0.02, 0.02], density: 0.05 },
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
        { type: "subtitle", text: "暗室で、今日の記念写真を焼く。", duration: 5 },
        { type: "objective", text: "現像バットを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "batto", label: "現像バットを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "batto" }, volume: 0.6 },
        { type: "subtitle", text: "バットの中の写真に、笑う家族。背景の窓に、白い顔が、小さく写っている。", duration: 5 },
        { type: "objective", text: "引き伸ばし機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hikinobashi", label: "引き伸ばし機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hikinobashi" }, volume: 0.6 },
        { type: "subtitle", text: "引き伸ばすと、顔は、さっきより大きい。窓の外ではなく、部屋の中にいる。", duration: 5 },
        { type: "objective", text: "干した写真を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shashin5", label: "干した写真を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shashin5" }, volume: 0.6 },
        { type: "subtitle", text: "干された十枚の写真。顔は一枚ごとに近づき、最後の一枚は、レンズの目の前。", duration: 5 },
        { type: "objective", text: "安全灯を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "anzento", label: "安全灯を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "anzento" }, volume: 0.6 },
        { type: "subtitle", text: "安全灯が、一瞬、消える。闇の中で、シャッターの音が、一度、鳴る。", duration: 5 },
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
        { type: "subtitle", text: "現像液が、バットの中で、波打つ。誰かが、水面の下から、見上げている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kazoku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "干された写真の列の前に、家族写真の通りの並びで、人影が四つ。五つ目だけ、あなたの真後ろにいる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kazoku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kazoku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kao", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "赤い光の奥から、写真の中の窓の顔が、ずるりと、紙から抜け出してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kao", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kao", visible: false },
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
        { type: "lights", group: "an", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "赤い光の中、写真の顔が、床に降りて、歩き出す。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "an", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kao", visible: true },
        { type: "move", target: "kao", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kao", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kao" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kao" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "写真館の暗室現像",
          text: "「ドアを開けないで」\n翌日、写真館の見本として飾られた記念写真には、笑う家族と、その後ろで、あなたが、窓の向こうから、写っていた。",
        },
      ],
    })),
  ],
};
