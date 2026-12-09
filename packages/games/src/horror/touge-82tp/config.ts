import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ガードレール」の演出データ。
 * ヘッドライト group beam、先の赤い灯り group end、人影 g1〜g4、カーブミラー mirror。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "touge-82tp",
  title: "ガードレール",
  intro: [
    "峠道の途中で、車が動かなくなった。携帯は圏外。",
    "麓まで、歩いて四キロ。ガードレールの外は、崖。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 20] },
  fog: { color: [0.02, 0.03, 0.04], density: 0.02 },
  ambient: { intensity: 0.08, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.2 },
        { type: "subtitle", text: "峠の途中で車が止まった。圏外。麓まで、四キロ。", duration: 5 },
        { type: "objective", text: "ガードレール沿いを徒歩で下る" },
      ],
    },
    {
      id: "beam1",
      when: { type: "time", at: 30 },
      actions: [
        { type: "lights", group: "beam", on: true },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "背後から車の音。ヘッドライトが、道を舐める。……停まらずに、通り過ぎた。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "g1-on",
      when: { type: "after", trigger: "beam1", delay: 1.0 },
      actions: [
        { type: "visible", target: "g1", visible: true },
      ],
    },
    {
      id: "beam1-off",
      when: { type: "after", trigger: "beam1", delay: 4 },
      actions: [
        { type: "lights", group: "beam", on: false },
        { type: "visible", target: "g1", visible: false },
        { type: "visible", target: "g2", visible: true },
        { type: "sound", sound: "breath", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "暗くなると、ガードレールの外側に、立っている人がいる。さっきの場所より、一歩、近い。", duration: 5 },
      ],
    },
    {
      id: "beam2",
      when: { type: "time", at: 85 },
      actions: [
        { type: "lights", group: "beam", on: true },
        { type: "visible", target: "g2", visible: false },
        { type: "visible", target: "g3", visible: true },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "もう一台、通り過ぎた。立っている人は、ガードレールの内側に、いる。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "beam2-off",
      when: { type: "after", trigger: "beam2", delay: 4 },
      actions: [
        { type: "lights", group: "beam", on: false },
        { type: "visible", target: "g3", visible: false },
        { type: "visible", target: "g2", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "mirror",
      when: { type: "look", target: "mirror", maxAngleDeg: 30, maxDistance: 12 },
      requires: ["beam2"],
      actions: [
        { type: "subtitle", text: "カーブミラーに、自分の背中が、小さく映っている。その後ろに、もうひとり。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "block",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "beam", on: true },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "subtitle", text: "轟音。落石が、背後の道を塞いだ。ライトの光が、一度だけ、全部消えた。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "麓へ走る" },
      ],
    },
    {
      id: "end-lit",
      when: { type: "time", at: 190 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "end", on: true },
        { type: "lights", group: "beam", on: false },
        { type: "visible", target: "g4", visible: true },
        { type: "sound", sound: "whisper", at: { node: "g4" }, volume: 0.6 },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "道の先に、赤い灯り。人が、道の真ん中に立っている。……ガードレールの外にいたはずの人が。", duration: 5 },
        { type: "face", target: "g4" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "g4", maxAngleDeg: 22, maxDistance: 18 },
      requiresAny: ["end-lit"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "g4" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "g4" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ガードレール",
          text: "翌朝、峠の整備員が、ガードレールの外側に、車一台ぶんの落ち葉の跡を見つけた。\nカーブミラーには、手形が、内側から、ついていた。",
        },
      ],
    })),
  ],
};
