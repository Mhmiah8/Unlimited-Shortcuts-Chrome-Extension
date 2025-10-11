document.addEventListener("DOMContentLoaded", () => {
    const addButton = document.getElementById("add-shortcut-btn");
    const shortcutsContainer = document.getElementById("shortcuts");
    const searchBar = document.getElementById("search-bar");
    const modal = document.getElementById("shortcut-form");
    const closeModal = document.querySelector(".close");
    const form = document.getElementById("shortcut-form-content");
    let currentShortcut = null;

    // Load existing shortcuts from local storage
    chrome.storage.sync.get("shortcuts", (data) => {
        let shortcuts = data.shortcuts || [];
        shortcuts.forEach(shortcut => {
            renderShortcut(shortcut);
        });
    });

    // Add shortcut button functionality
    addButton.addEventListener("click", () => {
        currentShortcut = null;
        form.reset();
        modal.style.display = "block";
    });

    // Close modal functionality
    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    });

    // Handle form submission
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.getElementById("shortcut-name").value;
        const url = document.getElementById("shortcut-url").value;

        if (name && url) {
            chrome.storage.sync.get("shortcuts", (data) => {
                let shortcuts = data.shortcuts || [];
                if (currentShortcut) {
                    const index = shortcuts.findIndex(s => s.name === currentShortcut.name && s.url === currentShortcut.url);
                    if (index !== -1) {
                        shortcuts[index].name = name;
                        shortcuts[index].url = url;
                    }
                } else {
                    shortcuts.push({ name, url });
                }
                chrome.storage.sync.set({ shortcuts }, () => {
                    renderShortcuts();
                    modal.style.display = "none";
                    form.reset();
                });
            });
        }
    });

    function renderShortcut(shortcut) {
        const shortcutDiv = document.createElement("div");
        shortcutDiv.classList.add("shortcut");

        const faviconUrl = `https://www.google.com/s2/favicons?domain=${new URL(shortcut.url).hostname}`;
        const img = document.createElement("img");
        img.src = faviconUrl;
        img.alt = shortcut.name;
        img.classList.add("shortcut-icon");
        img.onerror = () => {
            img.style.display = "none";
            const text = document.createElement("span");
            text.textContent = shortcut.name.charAt(0).toUpperCase();
            text.classList.add("shortcut-icon");
            shortcutDiv.appendChild(text);
        };
        img.addEventListener("click", () => {
            currentShortcut = shortcut;
            document.getElementById("shortcut-name").value = shortcut.name;
            document.getElementById("shortcut-url").value = shortcut.url;
            modal.style.display = "block";
        });

        const link = document.createElement("a");
        link.href = shortcut.url;
        link.target = "_blank";
        link.textContent = shortcut.name;
        link.classList.add("shortcut-name");

        const removeButton = document.createElement("button");
        removeButton.textContent = "X";
        removeButton.classList.add("remove-button");
        removeButton.addEventListener("click", (event) => {
            event.stopPropagation();
            removeShortcut(shortcut);
        });

        shortcutDiv.appendChild(img);
        shortcutDiv.appendChild(link);
        shortcutDiv.appendChild(removeButton);
        shortcutsContainer.appendChild(shortcutDiv);
    }

    function removeShortcut(shortcut) {
        chrome.storage.sync.get("shortcuts", (data) => {
            let shortcuts = data.shortcuts || [];
            shortcuts = shortcuts.filter(s => s.name !== shortcut.name || s.url !== shortcut.url);
            chrome.storage.sync.set({ shortcuts }, () => {
                renderShortcuts();
            });
        });
    }

    function renderShortcuts() {
        shortcutsContainer.innerHTML = "";
        chrome.storage.sync.get("shortcuts", (data) => {
            let shortcuts = data.shortcuts || [];
            shortcuts.forEach(shortcut => {
                renderShortcut(shortcut);
            });
        });
    }

    searchBar.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            const query = searchBar.value;
            if (query) {
                chrome.search.query({ text: query });
            }
        }
    });
});
