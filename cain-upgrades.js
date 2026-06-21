(function () {
    const UPGRADE_KEY = "cain-upgrade-pack";
    const ABEL_KEY = "cain-abel-settings";

    function safeArray(value) {
        return Array.isArray(value) ? value.filter((item) => typeof item === "string").slice(0, 50) : [];
    }

    function validateUpgradePack(pack) {
        if (!pack || typeof pack !== "object") throw new Error("Upgrade pack must be a JSON object.");
        const clean = {
            name: typeof pack.name === "string" ? pack.name.slice(0, 80) : "Unnamed local upgrade",
            version: typeof pack.version === "string" ? pack.version.slice(0, 30) : "0.0.0",
            catchphrases: safeArray(pack.catchphrases),
            jokes: safeArray(pack.jokes),
            tips: safeArray(pack.tips),
            commands: {}
        };

        if (pack.commands && typeof pack.commands === "object" && !Array.isArray(pack.commands)) {
            Object.entries(pack.commands).slice(0, 50).forEach(([trigger, response]) => {
                if (typeof trigger === "string" && typeof response === "string") {
                    clean.commands[trigger.toLowerCase().slice(0, 60)] = response.slice(0, 600);
                }
            });
        }

        return clean;
    }

    function getUpgradePack() {
        const raw = localStorage.getItem(UPGRADE_KEY);
        if (!raw) return null;
        return validateUpgradePack(JSON.parse(raw));
    }

    function saveUpgradePack(pack) {
        const clean = validateUpgradePack(pack);
        localStorage.setItem(UPGRADE_KEY, JSON.stringify(clean));
        return clean;
    }

    function clearUpgradePack() {
        localStorage.removeItem(UPGRADE_KEY);
    }

    function applyUpgradePack(brain, pack) {
        if (!pack) return brain;
        brain.catchphrases.push(...pack.catchphrases);
        brain.jokes.push(...pack.jokes);
        brain.tips.push(...pack.tips);
        brain.customCommands = { ...(brain.customCommands || {}), ...pack.commands };
        return brain;
    }

    function downloadJson(filename, value) {
        const blob = new Blob([JSON.stringify(value, null, 2)], { type: "application/json" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.click();
        URL.revokeObjectURL(link.href);
    }

    function getAbelSettings() {
        const fallback = { enabled: false, endpoint: "http://127.0.0.1:43110/message" };
        const raw = localStorage.getItem(ABEL_KEY);
        if (!raw) return fallback;
        return { ...fallback, ...JSON.parse(raw) };
    }

    function saveAbelSettings(settings) {
        const clean = {
            enabled: Boolean(settings.enabled),
            endpoint: typeof settings.endpoint === "string" ? settings.endpoint.trim() : ""
        };
        localStorage.setItem(ABEL_KEY, JSON.stringify(clean));
        return clean;
    }

    function isLocalEndpoint(endpoint) {
        try {
            const url = new URL(endpoint);
            return ["localhost", "127.0.0.1", "::1"].includes(url.hostname);
        } catch {
            return false;
        }
    }

    async function askAbel(message) {
        const settings = getAbelSettings();
        if (!settings.enabled || !settings.endpoint) return null;
        if (!isLocalEndpoint(settings.endpoint)) {
            throw new Error("Abel endpoint must be localhost, 127.0.0.1, or ::1 for local-only safety.");
        }

        const response = await fetch(settings.endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ source: "cain", message })
        });
        if (!response.ok) throw new Error(`Abel returned ${response.status}`);
        const data = await response.json();
        return typeof data.reply === "string" ? data.reply : null;
    }

    window.CainUpgradeManager = {
        validateUpgradePack,
        getUpgradePack,
        saveUpgradePack,
        clearUpgradePack,
        applyUpgradePack,
        downloadJson
    };

    window.CainAbelBridge = {
        getAbelSettings,
        saveAbelSettings,
        askAbel,
        isLocalEndpoint
    };
}());
