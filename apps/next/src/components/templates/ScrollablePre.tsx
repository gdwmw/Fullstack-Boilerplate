"use client";

import { FC, ReactElement, ReactNode, useEffect, useState } from "react";
import Scrollbar from "react-scrollbars-custom";

interface I {
  children: ReactNode;
}

export const ScrollablePre: FC<I> = (props): ReactElement => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  const content = (
    <pre
      className="
        size-fit rounded-md border border-black/10 bg-black/5 p-3 font-mono text-xs/relaxed text-black/90
        sm:p-4
        dark:border-white/10 dark:bg-white/5 dark:text-white/90
      "
    >
      {props.children}
    </pre>
  );

  return (
    <div className="w-full overflow-hidden rounded-lg border border-blue-500">
      {isMounted ? (
        <Scrollbar
          className="max-h-[60dvh]!"
          contentProps={{ className: "block!" }}
          disableTracksWidthCompensation
          maximalThumbXSize={500}
          maximalThumbYSize={500}
          minimalThumbXSize={50}
          minimalThumbYSize={50}
          thumbXProps={{ className: "h-1! rounded-full! bg-gray-400! dark:bg-gray-500!" }}
          thumbYProps={{ className: "w-1! rounded-full! bg-gray-400! dark:bg-gray-500!" }}
          trackXProps={{ className: "bottom-1! h-1! bg-transparent!" }}
          trackYProps={{ className: "right-1! w-1! bg-transparent!" }}
          translateContentSizeYToHolder
        >
          {content}
        </Scrollbar>
      ) : (
        <div className="max-h-[60dvh] scrollbar-none overflow-auto">{content}</div>
      )}
    </div>
  );
};
