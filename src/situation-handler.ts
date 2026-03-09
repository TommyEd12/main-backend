export interface SituationsHandler {
  setNext(handler: SituationsHandler): SituationsHandler;
  handle(situationData: any): boolean;
}
