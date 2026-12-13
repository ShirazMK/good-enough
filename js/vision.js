// ==========================================================
// vision.ts: colour palettes for colour-blind users, remembered
// in localStorage. The palettes themselves live in style.css.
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
/** Connects the colour vision list. */
export function setupVision(select) {
    const root = document.documentElement; // the <html> tag
    // "standard" removes the attribute, so the normal palette applies
    const apply = (vision) => {
        if (vision === "standard")
            delete root.dataset.vision;
        else
            root.dataset.vision = vision;
        select.value = vision;
    };
    apply(isVision(root.dataset.vision) ? root.dataset.vision : "standard"); // what the HTML script chose
    select.addEventListener("change", () => {
        const vision = isVision(select.value) ? select.value : "standard";
        apply(vision);
        saveVision(vision);
    });
}
