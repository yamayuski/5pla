import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ジョギングコースの距離標」の演出データ。
 * ゾーン z1/z2、給水機 fountain の interact、人影 runner / follower、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jogging-course-9kxg",
  title: "ジョギングコースの距離標",
  intro: [
    "夜の公園外周のジョギングコース。",
    "距離標が、街灯の光に浮かんでいる。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 12] },
  fog: { color: [0.04, 0.05, 0.06], density: 0.012 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "footsteps", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜のジョギングコース。三キロ走って、帰る予定。まず、一キロ地点まで。", duration: 5 },
        { type: "objective", text: "コースを進む" },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8], radius: 2.5 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "距離標は「1 km」。……さっき、スタート地点の標識も「1 km」だった。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "r1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "runner", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "前方に、赤いウェアのランナー。ずっと、同じ間隔で、先を走っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "r1-gone",
      when: { type: "lookAway", target: "runner", minAngleDeg: 70 },
      requires: ["r1"],
      actions: [
        { type: "visible", target: "runner", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "f1",
      when: { type: "interact", target: "fountain", label: "水を飲む", maxDistance: 3 },
      requires: ["z1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "fountain" }, volume: 0.6 },
        { type: "subtitle", text: "ぬるい水。顔を上げると、距離標は「2 km」。……まだ、一キロも走っていない。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "z2",
      when: { type: "zone", center: [0, 0, 16], radius: 2.5 },
      requires: ["f1"],
      actions: [
        { type: "sound", sound: "rumble", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "背後の街灯が、順番に、消えていく。足音が、同じリズムで、ついてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "fo1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "follower", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "背後に、フードの人影。息づかいが、あなたと、揃っている。", duration: 5 },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "fo1-gone",
      when: { type: "lookAway", target: "follower", minAngleDeg: 70 },
      requires: ["fo1"],
      actions: [
        { type: "visible", target: "follower", visible: false },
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
        { type: "lights", group: "course", on: false },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 118 },
        { type: "subtitle", text: "入口の車止めが、閉まった。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "course", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "follower", visible: true },
        { type: "move", target: "follower", to: [0, 0, 12], duration: 7 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "follower", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "follower" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "follower" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ジョギングコースの距離標",
          text: "「お先に」\n翌朝、公園の管理記録には、ランナーの周回数に「∞」と、一つだけ記入されていた。",
        },
      ],
    })),
  ],
};
