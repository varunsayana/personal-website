# Varun Sayana · Personal Portfolio

A personal portfolio for my engineering experience, education, and projects. The project write-ups bring the design decisions, implementation details, and supporting files together in one place.

[Live site](https://varunsayana.com) · [Projects](https://varunsayana.com/projects) · [Contact](https://varunsayana.com/contact)

![Preview of Varun Sayana’s portfolio homepage](public/portfolio-media/10-personal-website-image.png)

## Features

- Browse project write-ups with resource links for source code, CAD files, schematics, and reports.
- Explore experience and education with links to related work.
- Manage project write-ups, experience entries, and media in Payload CMS.
- Use the site on mobile or desktop in light or dark mode.

## Tech stack

Next.js, TypeScript, Tailwind CSS, shadcn/ui, and Payload CMS.

## Run locally

To run the site and CMS together, install Docker with Compose, then create a local environment file.

```sh
umask 077
cp .env.example .env
```

Run `openssl rand -hex 32` twice. Set `POSTGRES_PASSWORD` and `PAYLOAD_SECRET` in `.env` to the two different values, then start the app.

```sh
docker compose up -d --build --wait
```

Open the [site](http://localhost:3000) or create your local editor account at [Payload Admin](http://localhost:3000/admin).

## License

[MIT](LICENSE). Some components were adapted from [Ted’s portfolio](https://github.com/tedawf/tedawf.com).
