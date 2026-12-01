// Compatibility for existing Playground entry pages that mount a backdrop
// before loading the scene. The room now owns its background in both themes.
const backdrop = { draw() {}, setTheme() {} };
export function mountPlaygroundSky() { return backdrop; }
