<div align="center">

# Celina Linhares Advocacia

**A law firm website where a tangled case straightens out as you scroll.**

<img src="docs/thread.gif" width="800" alt="A tangled green thread unwinds while the page scrolls and becomes a straight line connecting the four steps of the service">

[Live site](https://celina-linhares-advocacia.vercel.app) · [Português](#em-português)

</div>

## The idea

People look for a lawyer when life is tangled and the legal words make it worse. So the page opens with a knot and the scroll puts it in order: the same thread becomes the line that connects the four steps of the service.

It also had to be a site a lawyer would sign. The palette is sober, and there are no invented numbers, testimonials or promises, following the Brazilian Bar rules on advertising.

Celina Linhares is a fictional lawyer, created for this project. Her portrait is AI-generated.

## Worth a look

- **One continuous thread.** Drawn on canvas from 2,200 points, with over and under crossings. On phones it turns vertical and runs beside the steps.
- **Practice areas in plain words.** Each one lists common situations and what to bring to the first meeting.
- **A form that ends on WhatsApp.** The chosen subject is already selected, fields are validated, and the visitor reviews the message before sending.
- **Accessible.** No WCAG AA issues found with axe in five screen sizes. Keyboard navigation and reduced motion are supported.

## Where to look in the code

| Path | What it does |
| --- | --- |
| `src/components/Thread` | Thread geometry, drawing and scroll |
| `src/components/Pages/Home/sections` | One folder per section of the page |
| `src/mock` and `src/services` | Content in JSON, read through a service layer |
| `src/styles` and `src/app/tokens.css` | Colors, type scale and breakpoints |

**Stack:** Next.js 15, React 18, TypeScript, styled-components, React Hook Form, Yup, Vitest and Testing Library.

## Running it

```bash
yarn
yarn dev
```

`yarn test`, `yarn typecheck` and `yarn lint` run the checks.

## Em português

Site para um escritório de advocacia fictício. A página abre com um fio embolado que se organiza conforme a rolagem, até virar a linha que liga os quatro passos do atendimento. O conteúdo fala a língua de quem procura ajuda e respeita as regras de publicidade da OAB.

## License

Public for viewing only. See [LICENSE](LICENSE).

Designed and built by [Arthur Moreira Ramos](https://www.arthur-moreira-ramos.com.br).
