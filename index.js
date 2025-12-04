/**
 * Creates a gradient CSS object with the given colors.
 * @param {string[]} colors 
 */
export default function createGradient(colors) {
    let background_image = "-webkit-linear-gradient(45deg";

    for (let i = 0; i < colors.length; i++) {

        background_image += `, ${colors[i]}`;

        if (i == colors.length) {
            background_image += ");";
        }
    }

    const gradient = {
        "backgroundImage": background_image,
        "backgroundClip": "text",
        "WebkitBackgroundClip": "text",
        "TextFillColor": "transparent",
        "WebkitTextFillColor": "transparent"
    };

    return gradient;
}