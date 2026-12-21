import React, { useEffect, useState } from "react";
import GitHubCalendar from "react-github-calendar";

// Dark purple scale, from an empty day to the busiest days. This version of the
// calendar takes explicit level colors; it has no separate dark color scheme.
const CALENDAR_THEME = {
  level0: "#2a2040",
  level1: "#4b2a7a",
  level2: "#7c3aed",
  level3: "#9d6bff",
  level4: "#c9a8ff",
};

// Renders one account's real contribution calendar. The data comes from the
// public contributions API for the username; it is never modified here.
export default function GitHubActivity({ username }) {
  // Larger squares fill the card on wide screens; phones scroll sideways.
  const [wide, setWide] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= 1000
  );

  useEffect(() => {
    const onResize = () => setWide(window.innerWidth >= 1000);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="github-calendar">
      <GitHubCalendar
        username={username}
        blockSize={wide ? 15 : 12}
        blockMargin={4}
        fontSize={13}
        theme={CALENDAR_THEME}
      />
    </div>
  );
}
