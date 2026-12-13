// ==========================================================
// vision.ts: colour palettes for colour-blind users, picked from
// a small menu and remembered in localStorage.
// The palettes themselves live in style.css.
// (The saved choice is applied early by a small script in index.html.)
// ==========================================================
const VISIONS = ["standard", "protan", "deutan", "tritan", "mono"];
const VISION_KEY = "good-enough:vision";
const isVision = (value) => VISIONS.includes(value);
function saveVision(vision) {
    try {
        localStorage.setItem(VISION_KEY, vision);
    }
    catch {
        // storage blocked: the choice still works for this visit
    }
}
/**
 * Connects the colour vision menu: a button that opens a list.
 * Follows the "listbox" pattern, so it works with the keyboard and
 * screen readers: arrows to move, Enter to choose, Escape to close.
 */
export function setupVision(button, label, menu) {
    const root = document.documentElement; // the <html> tag
    const options = [...menu.querySelectorAll("[role=option]")];
    let active = 0; // the option highlighted while the menu is open
    const nameOf = (option) => option.querySelector(".vision-option-name")?.textContent ?? "";
    // "standard" removes the attribute, so the normal palette applies
    const apply = (vision) => {
        if (vision === "standard")
            delete root.dataset.vision;
        else
            root.dataset.vision = vision;
        options.forEach((option) => {
            const isChosen = option.dataset.vision === vision;
            option.setAttribute("aria-selected", String(isChosen));
            if (isChosen) {
                label.textContent = nameOf(option);
                button.setAttribute("aria-label", `Colour vision: ${nameOf(option)}`);
            }
        });
    };
    const highlight = (index) => {
        active = (index + options.length) % options.length; // wraps around
        options.forEach((option, i) => option.classList.toggle("is-active", i === active));
        menu.setAttribute("aria-activedescendant", options[active].id);
    };
    const open = () => {
        menu.hidden = false;
        button.setAttribute("aria-expanded", "true");
        const chosen = options.findIndex((o) => o.getAttribute("aria-selected") === "true");
        highlight(Math.max(0, chosen));
        menu.focus();
    };
    const close = (returnFocus) => {
        if (menu.hidden)
            return;
        menu.hidden = true;
        button.setAttribute("aria-expanded", "false");
        if (returnFocus)
            button.focus();
    };
    const choose = (index) => {
        const vision = options[index].dataset.vision;
        if (!isVision(vision))
            return;
        apply(vision);
        saveVision(vision);
        close(true);
    };
    apply(isVision(root.dataset.vision) ? root.dataset.vision : "standard"); // what the HTML script chose
    button.addEventListener("click", () => (menu.hidden ? open() : close(true)));
    button.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            open();
        }
    });
    menu.addEventListener("keydown", (event) => {
        // Keep keys inside the menu: Space and R must not start or reset the timer
        event.stopPropagation();
        switch (event.key) {
            case "ArrowDown":
                highlight(active + 1);
                break;
            case "ArrowUp":
                highlight(active - 1);
                break;
            case "Home":
                highlight(0);
                break;
            case "End":
                highlight(options.length - 1);
                break;
            case "Enter":
            case " ":
                choose(active);
                break;
            case "Escape":
                close(true);
                break;
            case "Tab":
                close(false);
                return; // let Tab move the focus as usual
            default:
                return;
        }
        event.preventDefault();
    });
    options.forEach((option, i) => {
        option.addEventListener("click", () => choose(i));
        option.addEventListener("pointermove", () => highlight(i));
    });
    // A click anywhere else closes the menu
    document.addEventListener("pointerdown", (event) => {
        const target = event.target;
        if (!menu.contains(target) && !button.contains(target))
            close(false);
    });
}
