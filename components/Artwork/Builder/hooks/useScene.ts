"use client";

import { useState } from "react";
import { defaultScene } from "../defaults";
import type { SceneObject } from "../types";

export default function useScene() {
  const [scene, setScene] = useState(defaultScene);

  const updateObject = (
    id: string,
    changes: Partial<SceneObject>
  ) => {
    setScene((prev) => ({
      ...prev,
      objects: prev.objects.map((obj) =>
        obj.id === id
          ? {
              ...obj,
              ...changes,
            }
          : obj
      ),
    }));
  };

  return {
    scene,
    setScene,
    updateObject,
  };
}