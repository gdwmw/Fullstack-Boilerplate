"use client";

import { parseDurationToMs } from "@repo/utils";
import axios from "axios";
import { format } from "date-fns";
import { Check, Server, X } from "lucide-react";
import { FC, ReactElement, useEffect, useState } from "react";

import { ExampleA } from "@/src/components/elements/example/A/ExampleA";
import { clientEnv } from "@/src/environments/env.client";
import { useModal } from "@/src/hooks/useModal";
import { twm } from "@/src/libs/twm";

// ------------------------------------------------------------------
const ENVIRONMENT_DATA_VARIABLES = ["NEXT_PUBLIC_BASE_API_URL"];
const ENVIRONMENT_DATA_VALUES = [clientEnv.NEXT_PUBLIC_BASE_API_URL];
// ------------------------------------------------------------------

export const APIHealth: FC = (): ReactElement => {
  const { close, isOpen, open } = useModal();
  const [connection, setConnection] = useState<boolean[]>(() => ENVIRONMENT_DATA_VALUES.map(() => false));
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  const allConnected = ENVIRONMENT_DATA_VALUES.length > 0 && connection.every(Boolean);

  useEffect(() => {
    const setConnectionStatus = (isConnected: boolean, connectionIndex: number) => {
      setConnection((currentStatuses) => {
        const updatedStatuses = [...currentStatuses];
        updatedStatuses[connectionIndex] = isConnected;
        return updatedStatuses;
      });
    };

    const checkConnection = async (url: string, connectionIndex: number) => {
      try {
        await axios(url, { method: "HEAD" });
        setConnectionStatus(true, connectionIndex);
      } catch {
        setConnectionStatus(false, connectionIndex);
      }
    };

    const checkConfiguredConnections = () => {
      if (!isOpen) {
        return;
      }

      const connectionChecks = ENVIRONMENT_DATA_VALUES.map((dt, i) => {
        if (!dt) {
          setConnectionStatus(false, i);
          return Promise.resolve();
        }

        return checkConnection(dt, i);
      });

      Promise.allSettled(connectionChecks).then(() => setLastChecked(new Date()));
    };

    checkConfiguredConnections();

    const interval = setInterval(checkConfiguredConnections, parseDurationToMs("30s"));
    return () => clearInterval(interval);
  }, [isOpen]);

  return (
    <div
      className="
        fixed right-4 bottom-4 z-50
        sm:right-5 sm:bottom-5
      "
    >
      <div className="flex flex-col items-end gap-2">
        {isOpen ? (
          <div
            className="
              flex max-h-[75dvh] w-[calc(100vw-2rem)] max-w-sm flex-col gap-3 overflow-y-auto rounded-xl border border-gray-200 bg-white p-4 shadow-xs
              shadow-black/50
              sm:w-96 sm:p-5
              dark:border-gray-600 dark:bg-gray-800 dark:shadow-white/70
            "
          >
            <div
              className="
                flex items-start justify-between gap-3 border-b border-gray-200 pb-3
                dark:border-gray-600
              "
            >
              <div className="min-w-0">
                <h2
                  className="
                    truncate text-sm font-bold
                    sm:text-base
                    dark:text-white
                  "
                >
                  API Health
                </h2>
                <p className="text-xs text-gray-400">Configured Endpoints</p>
              </div>
              <ExampleA className="shrink-0 p-1" color="blue" onClick={close} size="sm" title="Close" variant="ghost">
                <X size={18} />
              </ExampleA>
            </div>

            <div className="flex flex-col gap-2">
              {ENVIRONMENT_DATA_VARIABLES.map((dt, i) => (
                <div
                  className="
                    flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-100 p-2.5
                    dark:border-gray-600 dark:bg-gray-700
                  "
                  key={dt}
                >
                  <div
                    className={twm(
                      "flex size-8 shrink-0 items-center justify-center rounded-full text-white",
                      connection[i] ? "bg-green-500" : "bg-red-500",
                    )}
                  >
                    {connection[i] ? <Check size={16} /> : <X size={16} />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className="
                          truncate text-xs font-semibold
                          sm:text-sm
                          dark:text-white
                        "
                      >
                        {dt}
                      </h3>
                      <span className={twm("shrink-0 text-[11px] font-semibold", connection[i] ? "text-green-500" : "text-red-500")}>
                        {connection[i] ? "Online" : "Offline"}
                      </span>
                    </div>
                    <span
                      className="
                        block truncate text-xs text-gray-600
                        dark:text-gray-300
                      "
                    >
                      {ENVIRONMENT_DATA_VALUES[i] || "Not configured"}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="
                flex items-center justify-between border-t border-gray-200 pt-2.5 text-xs text-gray-400
                dark:border-gray-600
              "
            >
              <span>{lastChecked ? `Checked ${format(lastChecked, "HH:mm:ss")}` : "Checking..."}</span>
              <span className={twm("font-semibold", allConnected ? "text-green-500" : "text-red-500")}>
                {allConnected ? "Operational" : "Degraded"}
              </span>
            </div>
          </div>
        ) : null}

        {!isOpen ? (
          <ExampleA className="relative size-10 p-0" color="blue" onClick={open} size="sm" title="API Health" variant="solid">
            <Server size={18} />
            <span
              className={twm(
                `
                  absolute -top-0.5 -right-0.5 size-2.5 rounded-full border border-white
                  dark:border-gray-800
                `,
                allConnected ? "bg-green-500" : "bg-red-500",
              )}
            />
          </ExampleA>
        ) : null}
      </div>
    </div>
  );
};
