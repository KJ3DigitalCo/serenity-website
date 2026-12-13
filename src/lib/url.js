// Prefix a root path with the deploy base, so the site also works from a
// GitHub Pages subfolder (kj3digitalco.github.io/serenity-website/).
export const url = (path) => import.meta.env.BASE_URL + path.replace(/^\//, '')
