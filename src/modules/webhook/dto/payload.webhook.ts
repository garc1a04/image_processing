export class PayloadDTO {
  key!: string;
  size!: number;
  eTag!: string;

  static toDTO(payload: any): PayloadDTO | undefined {
    const data = payload.Records[0]?.s3['object'];
    if (!data) return undefined;

    const dto = new PayloadDTO();
    dto.key = data.key;
    dto.size = data.size;
    dto.eTag = data.eTag;
    return dto;
  }
}
