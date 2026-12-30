import React from "react";

export function ArchiveBanner() {
  return (
    <div className="after-close w-full border-b border-amber-300 bg-amber-100 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100">
      <p className="mx-auto max-w-[90rem] px-4 py-2">
        <strong>ICON is closed.</strong> This documentation is an archive, kept as a historical record and no longer maintained. Do not stake, bond, register a validator, bridge or send funds based on these pages.
      </p>
    </div>
  );
}
