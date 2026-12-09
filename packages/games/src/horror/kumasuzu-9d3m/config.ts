import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「熊鈴」の演出データ。
 * 小屋の灯り group hut、藪の人影 shade1〜3、小屋の人影 hut-man、道標 sign1〜4。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kumasuzu-9d3m",
  title: "熊鈴",
  intro: [
    "山菜採りの帰り、道に迷って日が暮れた。",
    "腰の熊鈴の音だけが、山の静けさに響いている。",
  ],
  spawn: { position: [0, 1.6, 0.5], lookAt: [0, 1.4, 20] },
  fog: { color: [0.02, 0.04, 0.03], density: 0.024 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "bell", at: "player", volume: 0.35 },
        { type: "subtitle", text: "山菜採りの帰り。日が暮れた。腰の熊鈴が、歩くたびに鳴っている。", duration: 5 },
        { type: "objective", text: "山道を下って、麓の山小屋まで戻る" },
      ],
    },
    {
      id: "quiet1",
      when: { type: "time", at: 40 },
      actions: [
        { type: "sound", sound: "bell", at: "behind", volume: 0.25 },
        { type: "subtitle", text: "鈴を押さえても、どこかで、同じ音が、ずれて鳴っている。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "visible", target: "shade1", visible: true },
        { type: "subtitle", text: "藪の中に、人の形をした黒いものが、立っている。動物では、ない。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "shade1", minAngleDeg: 65 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "shade1", visible: false },
        { type: "visible", target: "shade2", visible: true },
        { type: "sound", sound: "bell", at: "behind", volume: 0.45 },
        { type: "subtitle", text: "鈴の音が一度止まり、反対側の藪に、同じ形が立っていた。", duration: 5 },
      ],
    },
    {
      id: "sign3",
      when: { type: "look", target: "sign3", maxAngleDeg: 30, maxDistance: 10 },
      actions: [
        { type: "subtitle", text: "道標：滝まで0.4km。……さっき、この看板は、通り過ぎたはずなのに。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "s2-gone",
      when: { type: "lookAway", target: "shade2", minAngleDeg: 65 },
      requires: ["s1-gone"],
      actions: [
        { type: "visible", target: "shade2", visible: false },
        { type: "visible", target: "shade3", visible: true },
        { type: "sound", sound: "bell", at: "behind", volume: 0.55 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "hut", on: false },
        { type: "fog", density: 0.08, duration: 5 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.7 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "急に、鈴が鳴り止んだ。耳が痛いほどの、静けさ。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "山小屋まで走る" },
      ],
    },
    {
      id: "hut",
      when: { type: "time", at: 185 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "hut", on: true },
        { type: "visible", target: "shade3", visible: false },
        { type: "visible", target: "hut-man", visible: true },
        { type: "sound", sound: "bell", at: { node: "hut-man" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "山小屋の灯りが点いた。入口に、人が立っている。……腰に、鈴が、ぶら下がっている。", duration: 5 },
        { type: "face", target: "hut-man" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hut-man", maxAngleDeg: 22, maxDistance: 18 },
      requiresAny: ["hut"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hut-man" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hut-man" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "熊鈴",
          text: "翌朝、山小屋の入口で、鈴だけが見つかった。\n持ち主の名前は、三年前の遭難者名簿に、載っていた。",
        },
      ],
    })),
  ],
};
