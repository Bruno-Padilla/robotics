// Title case
export function toTitleCase(text) {
    return text
        .replaceAll("-", " ")
        .split(" ")
        .map((word) => word.at(0).toUpperCase() + word.toLowerCase().slice(1))
        .join(" ");
}

// Kebab case
export function toKebabCase(text) {
    return text
        .toLowerCase()
        .replaceAll(" ", "-");
}