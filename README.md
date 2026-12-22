# Maplewood Academy

A responsive public school website with fictional content and original campus artwork. It uses HTML and CSS, with a small Node.js server and no runtime dependencies or external services.

## Start and check

Use Node.js 22.13 or newer. `npm start` serves the site on port 3000 by default. To use a different port, run `PORT=3001 npm start`. No `.env` file is needed.

| Command                | Purpose                                                                                              |
| ---------------------- | ---------------------------------------------------------------------------------------------------- |
| `npm start`            | Serve the static website                                                                             |
| `npm run dev`          | Restart automatically on server-code changes. Restart manually after changing HTML, CSS, or artwork. |
| `npm ci`               | Install the development tools from the lockfile                                                      |
| `npm test`             | Check navigation targets and local assets                                                            |
| `npm run lint`         | Lint JavaScript and validate HTML                                                                    |
| `npm run format:check` | Check code formatting                                                                                |

There is no build step. The Preview tab uses the same start command.

## Make it your school’s site

Replace the school name, admissions steps, news, events, and office details in `public/index.html`. Update the palette in `public/styles.css` and replace the artwork in `public/crest.svg` and `public/campus.svg` if you have approved school assets. Change the campus image’s alternative text if you replace the illustration. Remove the sample notices only after replacing the fictional information.
