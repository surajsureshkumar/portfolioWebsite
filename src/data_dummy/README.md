# Dummy data

The site reads its content from `src/data/`, which is gitignored so personal
details stay off GitHub. This folder is the tracked template: same filenames,
same exported names, same shapes, with placeholder values.

To use it:

```
cp -r src/data_dummy src/data
```

Then edit the files in `src/data/`. Nothing imports `src/data_dummy` directly,
so it never ships in the build.

| File | Exports | Shown in |
| --- | --- | --- |
| `personal.ts` | `personalInformation` | name, location, About me, social dock |
| `contact.ts` | `contact` | contact dock (phone, email, WhatsApp) |
| `experience.ts` | `experience` | work experience timeline |
| `projects.ts` | `projects` | projects section |
| `education.ts` | `education` | education timeline |
| `certifications.ts` | `certifications` | certifications (not currently rendered) |

The field types live in `src/types/types.ts`.
