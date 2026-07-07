/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `image-handoff` command */
  export type ImageHandoff = ExtensionPreferences & {
  /** Image Directory - Directory to scan for images. */
  "imageDirectory": string
}
}

declare namespace Arguments {
  /** Arguments passed to the `image-handoff` command */
  export type ImageHandoff = {}
}

