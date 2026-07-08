import type { SceneState } from "./types";

export const defaultScene: SceneState = {
  selected: "fan-01",

  objects: [
    {
      id: "room-01",
      type: "room",
      name: "Room",

      visible: true,
      locked: true,

      x: 0,
      y: 0,
      z: 0,

      scale: 1,
      rotation: 0,
      opacity: 1,
    },

    {
      id: "desk-01",
      type: "desk",
      name: "Desk",

      visible: true,
      locked: false,

      x: 0,
      y: 0,
      z: 0,

      scale: 1,
      rotation: 0,
      opacity: 1,
    },

    {
      id: "frame-01",
      type: "frame",
      name: "Frame",

      visible: true,
      locked: false,

      x: 820,
      y: 300,
      z: 0,

      scale: 1,
      rotation: 0,
      opacity: 1,
    },

    {
      id: "fan-01",
      type: "fan",
      name: "Fan",

      visible: true,
      locked: false,

      x: 310,
      y: 585,
      z: 0,

      scale: 1.4,
      rotation: 0,
      opacity: 1,
    },

    {
      id: "lamp-01",
      type: "lamp",
      name: "Lamp",

      visible: true,
      locked: false,

      x: 1040,
      y: 610,
      z: 0,

      scale: 1,
      rotation: 0,
      opacity: 1,
    },

    {
      id: "books-01",
      type: "books",
      name: "Books",

      visible: true,
      locked: false,

      x: 980,
      y: 635,
      z: 0,

      scale: 1,
      rotation: 0,
      opacity: 1,
    },

    {
      id: "notebook-01",
      type: "notebook",
      name: "Notebook",

      visible: true,
      locked: false,

      x: 650,
      y: 640,
      z: 0,

      scale: 1.2,
      rotation: -3,
      opacity: 1,
    },
  ],
};