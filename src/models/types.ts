export type IStatus = 'init' | 'idle' | 'loading' | 'succeeded' | 'failed' | 'notfound';

export interface IResponseState<T> {
    status?: IStatus;
    data?: T;
  }
  