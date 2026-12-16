import { IWebsocketMessage } from "@repo/types";

export const exampleWebsocketMessage = <T>(props: IWebsocketMessage<T>) => JSON.stringify(props);
