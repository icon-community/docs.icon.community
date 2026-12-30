import React from "react";

// Closes the docs at the same moment as icon.community. Everything marked
// "after-close" is in the page from the start and stays hidden until CLOSE_AT
// (see globals.css). If this script does not run, the closed messages show.
// Before then, add ?close to any URL to preview.
const CLOSE_AT = Date.parse("2027-01-01T00:00:00Z");

const script = `if(Date.now()<${CLOSE_AT}&&!new URLSearchParams(location.search).has("close"))document.documentElement.setAttribute("data-before-close","")`;

export function CloseSwitch() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
