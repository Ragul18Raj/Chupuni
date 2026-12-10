# CHUPUNI - WEB DEVELOPMENT RECAP
Welcome to CHUPUNI Learning Academy !!!

## Project structure

```
frontend/              Static site (HTML, CSS, JS)
  chupuni-home/        Home page — entry point (index.html)
  Course page/         Courses panel, loaded in an iframe on the home page
  Quiz page/           Quiz panel
  Remarks page/        Remarks panel
backend/               Server-side code (empty for now)
```

## Running locally

```
python -m http.server 5510 --directory frontend
```

Then open http://localhost:5510/chupuni-home/
