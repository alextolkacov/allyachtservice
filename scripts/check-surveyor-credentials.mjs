import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import process from 'node:process';

const projectRoot = resolve(import.meta.dirname, '..');
const read = (path) => readFileSync(resolve(projectRoot, path), 'utf8');
const failures = [];
const assert = (condition, message) => {
  if (!condition) failures.push(message);
};
const sha256 = (path) =>
  createHash('sha256')
    .update(readFileSync(resolve(projectRoot, path)))
    .digest('hex');

const component = read('src/components/SurveyorCredentials.astro');
const credentialData = read('src/data/surveyor-credentials.ts');
const graduateRegister = 'https://www.iims.org.uk/graduate-roll-of-honour/';
const qualification =
  'IIMS Professional Qualification in Yacht & Small Craft Marine Surveying';
const oldCredential =
  /IIMS[\s\u2010-\u2015-]+certified\b|certificad[oa]s? (?:por|del) (?:el )?IIMS|сертифицирова[\p{L}]*\s+IIMS|Yacht & Small Craft Professional Qualification/iu;
const textFiles = (directory, extensions) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    return entry.isDirectory()
      ? textFiles(path, extensions)
      : extensions.test(entry.name)
        ? [path]
        : [];
  });
for (const path of textFiles(
  resolve(projectRoot, 'src'),
  /\.(?:astro|tsx?|mdx?)$/u,
)) {
  assert(
    !oldCredential.test(readFileSync(path, 'utf8')),
    `${path} contains obsolete IIMS wording.`,
  );
}

assert(
  sha256('public/images/credentials/iims-logo.png') ===
    'ef95443745b76468768afde536da3396f9b9866e472939c3434ed0797f9cd2bb',
  'The supplied IIMS logo has changed.',
);
assert(
  sha256(
    'public/images/credentials/aleksandrs-tolkacovs-iims-certificate.pdf',
  ) === '943e1c27c50cbc338e2ad7ac1ee61776527912ed4b6daf665b0cc217bd4562a7',
  'The supplied IIMS certificate has changed.',
);
assert(
  sha256(
    'public/images/credentials/aleksandrs-tolkacovs-iims-certificate-preview.png',
  ) === '951651afc58f4c07ba32acbb343e4d66ada85af6b775198782a1cc790fce536c',
  'The IIMS certificate preview has changed.',
);
assert(
  component.includes('data-certificate-dialog') &&
    component.includes('dialog.showModal()') &&
    component.includes('href={copy.aboutHref}') &&
    component.includes('src={assets.certificate.previewSrc}') &&
    component.includes('href={assets.certificate.src}'),
  'The reusable credential component has lost its dialog or localized About link.',
);
assert(
  !component.includes('assets.logo') &&
    !component.includes('surveyor-credential-logo') &&
    !credentialData.includes('iims-logo.png') &&
    !credentialData.includes('logoAlt:'),
  'The IIMS logo is still configured for website display.',
);
assert(
  credentialData.includes(
    "aboutHref: '/about-us#professional-qualifications'",
  ) &&
    credentialData.includes(
      "aboutHref: '/es/about-us#professional-qualifications'",
    ) &&
    credentialData.includes(
      "aboutHref: '/ru/about-us#professional-qualifications'",
    ),
  'Localized credential links are incomplete.',
);

const pageExpectations = [
  ['src/pages/about-us.astro', 'locale="en" variant="full"'],
  ['src/pages/es/about-us.astro', 'locale="es" variant="full"'],
  ['src/pages/ru/about-us.astro', 'locale="ru" variant="full"'],
  ['src/pages/pre-purchase-survey.astro', 'locale="en"'],
  ['src/pages/insurance-survey.astro', 'locale="en"'],
  ['src/pages/valuation-damage-survey.astro', 'locale="en"'],
  ['src/pages/es/pre-purchase-survey.astro', 'locale="es"'],
  ['src/pages/es/insurance-survey.astro', 'locale="es"'],
  ['src/pages/es/valuation-damage-survey.astro', 'locale="es"'],
  ['src/pages/ru/pre-purchase-survey.astro', 'locale="ru"'],
  ['src/pages/ru/insurance-survey.astro', 'locale="ru"'],
  ['src/pages/ru/valuation-damage-survey.astro', 'locale="ru"'],
];
for (const [path, marker] of pageExpectations) {
  assert(
    read(path).includes(`<SurveyorCredentials ${marker}`),
    `${path} is missing its credential presentation.`,
  );
}

const builtAboutPages = [
  ['dist/about-us.html', 'Professional Qualifications'],
  ['dist/es/about-us.html', 'Cualificaciones profesionales'],
  ['dist/ru/about-us.html', 'Профессиональная квалификация'],
];
if (existsSync(resolve(projectRoot, 'dist'))) {
  for (const path of textFiles(
    resolve(projectRoot, 'dist'),
    /\.(?:html|css)$/u,
  )) {
    const source = readFileSync(path, 'utf8');
    assert(
      !/iims-logo\.png|surveyor-credential-logo/iu.test(source),
      `${path} still references the IIMS logo in rendered HTML or CSS.`,
    );
    assert(
      !oldCredential.test(source),
      `${path} contains obsolete IIMS wording in rendered output.`,
    );
    if (/\/yacht-survey-tips\/.*\.html$/u.test(path)) {
      const schemas = [
        ...source.matchAll(
          /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gu,
        ),
      ].flatMap((match) => JSON.parse(match[1]));
      const author = schemas.find(
        (entity) => entity['@type'] === 'Article',
      )?.author;
      assert(
        author?.name === 'Aleksandrs Tolkacovs' &&
          author['@id'] ===
            'https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs' &&
          author.hasCredential?.name === qualification &&
          !author.jobTitle.includes(qualification),
        `${path} must distinguish the author's stable identity, job title and personal qualification.`,
      );
    }
  }
  for (const [path, heading] of builtAboutPages) {
    const html = read(path);
    assert(
      html.includes('id="professional-qualifications"') &&
        html.includes(heading) &&
        html.includes('data-certificate-dialog') &&
        html.includes('data-certificate-open') &&
        html.includes('data-certificate-close') &&
        html.includes(
          '/images/credentials/aleksandrs-tolkacovs-iims-certificate-preview.png',
        ) &&
        html.includes(
          '/images/credentials/aleksandrs-tolkacovs-iims-certificate.pdf',
        ),
      `${path} is missing its localized full credential section.`,
    );
    assert(
      html.includes(`href="${graduateRegister}"`) &&
        /<figcaption[^>]*>[^<]+<\/figcaption>/u.test(html),
      `${path} is missing the issuer verification or the illustrative-image caption.`,
    );
    const schemas = [
      ...html.matchAll(
        /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gu,
      ),
    ].flatMap((match) => {
      const parsed = JSON.parse(match[1]);
      return Array.isArray(parsed) ? parsed : [parsed];
    });
    const personSchemas = schemas.filter(
      (schema) => schema['@type'] === 'Person',
    );
    const businessSchema = schemas.find(
      (schema) => schema['@id'] === 'https://www.allyachtservice.com/#business',
    );
    assert(
      personSchemas.length === 1 &&
        personSchemas[0]['@id'] ===
          'https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs' &&
        businessSchema?.founder?.['@id'] ===
          'https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs' &&
        personSchemas[0].hasCredential?.name === qualification &&
        !businessSchema.hasCredential,
      `${path} has unstable or duplicated Person/Business structured data.`,
    );
  }

  for (const [prefix, profile, report, scope, photographs, followUp] of [
    [
      '',
      'aleksandrs-tolkacovs',
      'survey-report-heading',
      'Scope and access:',
      'Findings and photographs:',
      'Priorities and next steps:',
    ],
    [
      '/es',
      'perfil-profesional',
      'informe-inspeccion',
      'Alcance y acceso:',
      'Hallazgos y fotografías:',
      'Prioridades y próximos pasos:',
    ],
    [
      '/ru',
      'aleksandrs-tolkacovs',
      'otchet',
      'Объём и доступ:',
      'Наблюдения и фотографии:',
      'Приоритеты и дальнейшие действия:',
    ],
  ]) {
    const about = read(`dist${prefix}/about-us.html`);
    const prePurchase = read(`dist${prefix}/pre-purchase-survey.html`);
    const profileHref = `${prefix}/about-us#${profile}`;
    assert(
      about.includes(`id="${profile}"`),
      `${profileHref} lacks a destination.`,
    );
    assert(
      about.includes(`href="${prefix}/pre-purchase-survey#${report}"`) &&
        prePurchase.includes(`id="${report}"`) &&
        [scope, photographs, followUp].every((label) =>
          prePurchase.includes(label),
        ),
      `${prefix || '/'} is missing the local pre-purchase report overview or its About link.`,
    );

    for (const path of [
      prefix ? `dist${prefix}.html` : 'dist/index.html',
      `dist${prefix}/buyer-representation.html`,
      `dist${prefix}/yacht-delivery.html`,
    ]) {
      assert(
        read(path).includes(`href="${profileHref}"`),
        `${path} is missing its localized profile link.`,
      );
    }

    for (const path of [
      'pre-purchase-survey',
      'insurance-survey',
      'valuation-damage-survey',
    ]) {
      const service = read(`dist${prefix}/${path}.html`);
      assert(
        service.includes(
          `href="${prefix}/about-us#professional-qualifications"`,
        ) &&
          !service.includes(graduateRegister) &&
          !/<dialog\b[^>]*\bdata-certificate-dialog\b/u.test(service),
        `${prefix}/${path} should link to the full proof instead of duplicating it.`,
      );
    }
  }
}

if (failures.length > 0) {
  process.stderr.write('Surveyor credential validation failed:\n');
  for (const failure of failures) process.stderr.write(`- ${failure}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write('Surveyor credential validation passed.\n');
}
