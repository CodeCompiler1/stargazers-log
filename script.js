const list = document.querySelector("#starred");
const status = document.querySelector("#status");

async function loadEvents() {
  try {
    status.textContent = "Loading starred repositories.";

    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Could not load repositories (HTTP ${response.status})`);
    }

    const events = await response.json();

    if (!Array.isArray(events)) {
      throw new Error("The repository data must be an array.");
    }

    list.replaceChildren();

    events.forEach((event) => {
      if (
        typeof event.name !== "string" ||
        typeof event.starred !== "string"
      ) {
        throw new Error("The repository data contains an invalid entry.");
      }

      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });

    status.textContent =
      events.length === 1
        ? "Loaded 1 starred repository."
        : `Loaded ${events.length} starred repositories.`;
  } catch (error) {
    status.textContent = "Unable to load starred repositories.";
    console.error(error);

    list.replaceChildren();
  }
}

loadEvents();