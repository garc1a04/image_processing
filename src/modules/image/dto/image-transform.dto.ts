export class ImageTransformDTO {
  transformations!: TransformationsDTO;
}

class TransformationsDTO {
  resize!: ResizeDTO;
  crop!: CropDTO;
  rotate!: number;
  format!: string;
  filters!: FiltersDTO;
}

class ResizeDTO {
  width!: number;
  height!: number;
}

class CropDTO {
  width!: number;
  height!: number;
  x!: number;
  y!: number;
}

class FiltersDTO {
  grayscale!: boolean;
  sepia!: boolean;
}
