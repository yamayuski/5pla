import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「教習所の技能教習」の演出データ。
 * 教習車 car / コーン cone-a, cone-b / 指示塔 tower の interact 連鎖、人影 instructor / pupil、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kyoshujo-course-8hm9",
  title: "教習所の技能教習",
  intro: [
    "閉所後の教習所。構内コース。",
    "教習車のエンジンが、かかったまま、止まっている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 8] },
  fog: { color: [0.05, 0.05, 0.07], density: 0.014 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "閉所後の教習所。構内コース。教習車は、エンジンを、かけたままだ。", duration: 5 },
        { type: "objective", text: "教習車に近づく" },
      ],
    },
    {
      id: "car1",
      when: { type: "interact", target: "car", label: "教習車を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "car" }, volume: 0.5 },
        { type: "subtitle", text: "助手席に、人影。「コーンを、二つ、通過」。声は、車の、無線から。", duration: 5 },
        { type: "objective", text: "コーンを確かめる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "a1",
      when: { type: "interact", target: "cone-a", label: "コーンを確かめる", maxDistance: 3 },
      requires: ["car1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "cone-a" }, volume: 0.5 },
        { type: "subtitle", text: "コーンの中に、人の手首。「前の指示は、取り消し。右へ」。", duration: 5 },
        { type: "objective", text: "次のコーンへ" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "cone-b", label: "次のコーンを確かめる", maxDistance: 3 },
      requires: ["a1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "cone-b" }, volume: 0.6 },
        { type: "subtitle", text: "「前の指示は、取り消し。左へ」。左は、フェンス。指示塔のランプが、赤に、変わる。", duration: 5 },
        { type: "objective", text: "指示塔を見る" },
        { type: "heartbeat", bpm: 98 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "i1",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "instructor", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "教習車の助手席側に、人影。補助ブレーキを、踏む仕草を、している。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "i1-gone",
      when: { type: "lookAway", target: "instructor", minAngleDeg: 70 },
      requires: ["i1"],
      actions: [
        { type: "visible", target: "instructor", visible: false },
        { type: "sound", sound: "rumble", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "tower", label: "指示塔を見る", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tower" }, volume: 0.7 },
        { type: "subtitle", text: "「前の指示は、すべて、取り消し。そのまま、まっすぐ」。まっすぐは、遮断機の、向こう。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 148 },
      actions: [
        { type: "visible", target: "pupil", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "コースの奥に、Lマークの、教習生。ハンドルを、握った形で、手が、固まっている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "pupil", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "pupil", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "course", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "遮断機が、下りた。教習車の、ヘッドライトが、点いた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "course", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "pupil", visible: true },
        { type: "move", target: "pupil", to: [0, 0, 7], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "pupil", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pupil" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "pupil" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "教習所の技能教習",
          text: "「仮免、おめでとう」\n翌朝、教習所の記録には、あなたの名前で、「技能教習　中止」の文字と、助手席の、血のついたシートが、残っていた。",
        },
      ],
    })),
  ],
};
