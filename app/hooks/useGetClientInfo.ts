import { useEffect, useRef, useState } from "react";
import { v4 } from "uuid";

export function useGetClientInfo() {
  const eventId = useRef(v4());
  const [ip, setIp] = useState("");
  const [userAgent, setUserAgent] = useState("");
  const [locationHref, setLocationHref] = useState("");

  useEffect(() => {
    setUserAgent(navigator.userAgent);
    setLocationHref(location.href);

    (async () => {
      try {
        const data = await fetch("https://api.ipify.org?format=json");
        const json = (await data.json()) as { ip: string };
        setIp(json.ip);
      } catch {
        // The visitor's IP is optional context for the form.
      }
    })();
  }, []);

  return {
    eventId: eventId.current,
    ip,
    userAgent,
    locationHref,
  };
}

export type IClientInfo = ReturnType<typeof useGetClientInfo>;
