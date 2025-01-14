export interface IResource {
  resourceId: string;
  type: string;
  fileName: string;
  contentType: string;
  signedUrl: string;
  size: number;
}
