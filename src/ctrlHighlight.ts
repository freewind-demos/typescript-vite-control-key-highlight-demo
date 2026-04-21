let installed = false;

function setCtrlActive(active: boolean) {
  document.body.classList.toggle("ctrl-active", active);
}

export function installCtrlHighlight() {
  if (installed) {
    return;
  }

  installed = true;

  window.addEventListener("keydown", (event) => {
    if (event.key === "Control") {
      setCtrlActive(true);
    }
  });

  window.addEventListener("keyup", (event) => {
    if (event.key === "Control") {
      setCtrlActive(false);
    }
  });

  window.addEventListener("blur", () => {
    setCtrlActive(false);
  });
}
