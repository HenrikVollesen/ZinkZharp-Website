export default function (eleventyConfig) {

    eleventyConfig.addPassthroughCopy({
        "src/css": "css",
        "src/js": "js",
        "src/images": "images"
    });

    return {
        dir: {
            input: "src",
            output: "_site",
            includes: "_includes"
        },

        templateFormats: ["njk", "html"],

        pathPrefix: process.env.ELEVENTY_PATH_PREFIX || "/"
    };
}
