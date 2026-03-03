export const b2Data = {
    hero: {
        title: "B-2 SPIRIT",
        subtitle: "Stealth Strategic Bomber",
        manufacturer: "Northrop Grumman",
        crew: "2",
        range: "6,000+ nautical miles",
    },
    design: {
        title: "Stealth Design",
        subtitle: "Flying Wing Airframe",
        features: [
            "No traditional fuselage or tail",
            "Continuous curved stealth surfaces",
            "Carbon-graphite composite structure",
            "Radar-absorbent material coating",
            "Computer-controlled fly-by-wire stabilization",
        ],
        specs: {
            "Radar Signature": "Low Observable",
            "Structure": "Carbon-Graphite Composite",
            "Control System": "Fly-by-Wire",
        },
    },
    systems: {
        title: "Internal Systems",
        subtitle: "Embedded Engines + Dual Bomb Bays",
        description: [
            "Engines buried within the wing to reduce radar and thermal signature",
            "Cold air mixed with exhaust to reduce infrared visibility",
            "Internal weapon carriage preserves stealth profile",
        ],
        specs: {
            "Engines": "4 × General Electric F118-GE-100",
            "Thrust": "17,300 lbf thrust each",
            "Afterburners": "None",
            "Payload": "Internal payload bays",
            "Capacity": "Up to 40,000 lb",
        },
    },
    specsGrid: [
        { label: "Role", value: "Strategic Bomber" },
        { label: "Crew", value: "2 (Pilot & Commander)" },
        { label: "Range", value: "6,000 nmi (Unrefueled)" },
        { label: "Service Ceiling", value: "50,000 ft" },
        { label: "Speed", value: "High Subsonic (Mach 0.95)" },
        { label: "Engines", value: "4x F118-GE-100" },
    ],
    capabilities: [
        {
            title: "Conventional Strike",
            description: "Capable of delivering massive firepower in a single pass with precise targeting.",
        },
        {
            title: "Long-Range Penetration",
            description: "Designed to penetrate sophisticated enemy defenses unobserved.",
        },
        {
            title: "High-Altitude Profile",
            description: "Operates effectively at extreme altitudes to maintain strategic advantage.",
        },
        {
            title: "Low-Observable Design",
            description: "Multi-spectral stealth reduces acoustic, infrared, visual and radar signatures.",
        }
    ]
};
