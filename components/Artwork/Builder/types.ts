export interface SceneObject {

  // unique instance
  id: string;

  // artwork definition
  type: string;

  name: string;

  visible: boolean;

  locked: boolean;

  x: number;

  y: number;

  z: number;

  scale: number;

  rotation: number;

  opacity: number;

}

export interface SceneState {

  selected: string;

  objects: SceneObject[];

}