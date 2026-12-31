/** Joins class names, leaving out what is switched off. */
export function cx(...names: (string | false | undefined)[]): string | undefined {
    const joined = names.filter(Boolean).join(" ");

    return joined === "" ? undefined : joined;
}
