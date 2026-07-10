export class ResponseURLPresigned {
  url!: string;

  static toEntity(url: string): ResponseURLPresigned {
    const dto = new ResponseURLPresigned();
    dto.url = url;
    return dto;
  }
}
