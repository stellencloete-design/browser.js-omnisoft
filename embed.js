function startOmniSoftEmbed() {
  const htmlUrl =
    "https://cdn.jsdelivr.net/gh/stellencloete-design/browser.js-omnisoft@ff874ef/index.html";

  const iframe = document.createElement("iframe");
  iframe.title = "Browser.js OmniSoft";
  iframe.allowFullscreen = true;
  iframe.style.cssText =
    "position:fixed;inset:0;width:100vw;height:100vh;margin:0;border:0;";
  iframe.setAttribute(
    "sandbox",
    "allow-scripts allow-same-origin allow-pointer-lock allow-forms allow-popups allow-modals allow-downloads"
  );
  document.documentElement.style.cssText = "width:100%;height:100%;margin:0";
  document.body.style.cssText = "width:100%;height:100%;margin:0;overflow:hidden";
  document.body.appendChild(iframe);

  fetch(htmlUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Could not load project: ${response.status}`);
      }
      return response.text();
    })
    .then((html) => {
      const blob = new Blob([html], { type: "text/html" });
      iframe.src = URL.createObjectURL(blob);
      iframe.addEventListener("load", () => URL.revokeObjectURL(iframe.src), {
        once: true,
      });
    })
    .catch((error) => {
      iframe.remove();
      document.body.textContent = error.message;
    });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startOmniSoftEmbed, {
    once: true,
  });
} else {
  startOmniSoftEmbed();
}