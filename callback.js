(() => {
  "use strict";

  const params = new URLSearchParams(window.location.search);
  const code = params.get("code");
  const state = params.get("state");
  const error = params.get("error");
  const errorDescription = params.get("error_description");
  const icon = document.getElementById("status-icon");
  const message = document.getElementById("message");
  const successPanel = document.getElementById("success-panel");
  const errorPanel = document.getElementById("error-panel");
  const errorDetails = document.getElementById("error-details");
  const callbackUrl = document.getElementById("callback-url");
  const copyButton = document.getElementById("copy-button");
  const copyResult = document.getElementById("copy-result");

  if (error) {
    showError(errorDescription || `Etsy a renvoyé l'erreur : ${error}`);
    return;
  }

  if (!code || !state) {
    showError("Cette page n'a pas reçu de code d'autorisation Etsy. Elle doit être ouverte automatiquement après Start Etsy OAuth.");
    return;
  }

  icon.textContent = "OK";
  icon.className = "status-icon success";
  message.textContent = "Autorisation Etsy reçue avec succès.";
  callbackUrl.value = window.location.href;
  successPanel.classList.remove("hidden");

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      copyResult.textContent = "URL copiée. Colle-la maintenant dans POD Trend Builder.";
    } catch {
      callbackUrl.focus();
      callbackUrl.select();
      copyResult.textContent = "Sélection effectuée. Utilise Ctrl+C pour copier.";
    }
  });

  function showError(details) {
    icon.textContent = "!";
    icon.className = "status-icon failure";
    message.textContent = "La connexion Etsy n'a pas pu être terminée.";
    errorDetails.textContent = details;
    errorPanel.classList.remove("hidden");
  }
})();
