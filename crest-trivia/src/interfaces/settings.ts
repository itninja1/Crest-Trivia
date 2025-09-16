export default interface Settings {
    competition: ("ALL" | "WC" | "CL " | "BL1" | "DED" | "BSA" | "PD" | "FL1" | "ELC"
        | "PPL" | "EC" | "SA" | "PL")
    sfx: number
    music: number
    name?: string
}