# vebhav.

My personal site. Projects, research, experience and resume.

Plain HTML, CSS and JavaScript with no frameworks or build step. The gears on the home page are drawn on a canvas, and the big one doubles as the menu.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server
```

## Layout

```
index.html
css/style.css
js/data.js     projects, research and experience
js/main.js     gears, page transitions, filters
assets/        resume images
```

To add a project, add an entry to `projects` in `js/data.js`.
