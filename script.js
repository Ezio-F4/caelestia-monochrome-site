const previewStage = document.querySelector("#preview-stage");
const viewButtons = document.querySelectorAll(".view-button");

for (const button of viewButtons) {
  button.addEventListener("click", () => {
    const view = button.dataset.view;
    previewStage.dataset.view = view;

    for (const otherButton of viewButtons) {
      const selected = otherButton === button;
      otherButton.classList.toggle("is-selected", selected);
      otherButton.setAttribute("aria-pressed", String(selected));
    }
  });
}

const commandByDistro = {
  arch: {
    command: "git clone https://github.com/Ezio-F4/caelestia-monochrome-site.git\ncd caelestia-monochrome-site\n./setup.sh",
    note: "Arch Linux · pacman will ask before installing packages.",
  },
  ubuntu: {
    command: "git clone https://github.com/Ezio-F4/caelestia-monochrome-site.git\ncd caelestia-monochrome-site\n./setup.sh",
    note: "Ubuntu 24.04+ · apt will ask before installing packages.",
  },
};

const installTabs = document.querySelectorAll(".install-tab");
const installCommand = document.querySelector("#install-command");
const installFootnote = document.querySelector("#install-footnote");

for (const tab of installTabs) {
  tab.addEventListener("click", () => {
    const selection = commandByDistro[tab.dataset.distro];
    installCommand.textContent = selection.command;
    installFootnote.textContent = selection.note;

    for (const otherTab of installTabs) {
      const selected = otherTab === tab;
      otherTab.classList.toggle("is-selected", selected);
      otherTab.setAttribute("aria-selected", String(selected));
    }
  });
}

const copyButton = document.querySelector("#copy-command");
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(installCommand.textContent);
    copyButton.textContent = "COPIED";
    window.setTimeout(() => { copyButton.textContent = "COPY"; }, 1600);
  } catch (error) {
    copyButton.textContent = "COPY FAILED";
    window.setTimeout(() => { copyButton.textContent = "COPY"; }, 1600);
  }
});
