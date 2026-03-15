# Samaya Watch Website

A multi-page front-end website for a watch brand named **Samaya**.

The project includes a home page, product catalog, blog section, research page, about-us pages, and a feedback form. It is built with plain HTML, CSS, and JavaScript.

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla)

## Project Structure

```text
samayaWatchWebsite/
|- Homepage/
|  |- home.html
|  |- Style.css
|  |- script.js
|  `- Images/
|- Product/
|  |- product.html
|  |- product.css
|  `- images/
|- Blog/
|  |- blog.html
|  |- blog.css
|  |- blogCon1.html ... blogCon5.html
|  |- contain.css
|  |- image/
|  `- video/
|- Aboutuspage/
|  |- About-us/
|  |  |- about.html
|  |  |- about.css
|  |  |- about.js
|  |  |- aboutAkriti.html
|  |  |- aboutBibek.html
|  |  |- aboutNishan.html
|  |  `- AboutRicky.html
|  `- Feedback-Form/
|     |- feedback.html
|     |- feedback.css
|     `- feedback.js
|- Researchpage/
|  |- Research.html
|  `- style.css
`- Documentation/
```

## How to Run Locally

Because this is a static website, you can run it with any local web server.

### Option 1: VS Code Live Server (Recommended)

1. Open the project folder in VS Code.
2. Open `Homepage/home.html`.
3. Start Live Server ("Go Live").
4. Use the navbar to browse all pages.

### Option 2: Python HTTP Server

Run this from the project root:

```bash
python -m http.server 5500
```

Then open:

```text
http://localhost:5500/Homepage/home.html
```

## Main Pages

- Home: `Homepage/home.html`
- Product: `Product/product.html`
- Blog: `Blog/blog.html`
- Research: `Researchpage/Research.html`
- About Us: `Aboutuspage/About-us/about.html`
- Feedback Form: `Aboutuspage/Feedback-Form/feedback.html`

## Notes

- Some links and asset paths use absolute-style routes (for example `/Homepage/...`). Run the site from the project root using a local server so these paths resolve correctly.
- If deployed to a case-sensitive server (common on Linux), make sure folder names and URL paths match exactly (for example `Product` vs `product`).

## Future Improvements

- Add a single shared header/footer component pattern to reduce duplication.
- Add responsive refinements for smaller screens.
- Add form validation and success/error handling improvements.
- Add SEO metadata and page descriptions.

## License

No license file is currently included in this repository.
