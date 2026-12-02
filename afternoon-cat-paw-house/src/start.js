/* Local bootstrap. Everything loads via relative paths; index.html also works from disk. */
const mount = document.getElementById("mount");
const cottage = startCottage(mount, {
  paused: document.hidden,
  onStart() {},
  onReady() {},
  onFallback: (error) => console.warn("Software drawing mode:", error),
  onError: (error) => {
    console.error(error);
    document.getElementById("error").classList.remove("hidden");
  },
});
cottage.setKittenArt(
  Object.fromEntries(
    ["front", "step", "away"].map((pose) => [
      pose,
      "assets/storybook_kitten_" + pose + ".webp",
    ]),
  ),
);
document.addEventListener("visibilitychange", () =>
  cottage.setPaused(document.hidden),
);
