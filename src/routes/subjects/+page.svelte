
<script lang="ts">
    import SubjectCard from '#lib/components/SubjectCard.svelte';
    import { getContext } from 'svelte';
    import {
        PREFERENCES_KEY,
        type PreferencesContext
    } from '#lib/stores/preferences.svelte.ts';

    const { preferences } = getContext<PreferencesContext>(PREFERENCES_KEY);

    const subjects = [
        {
            key: 'math',
            icon: '∑',
            color: '#D6BD8A',
            href: '/subjects/matematika'
        },
        {
            key: 'javanese',
            icon: 'ꦧ',
            color: '#A8C8B7',
            href: '/subjects/bahasa-jawa'
        },
        {
            key: 'sports',
            icon: '↗',
            color: '#D6BD8A',
            href: '/subjects/pjok'
        },
        {
            key: 'indonesian',
            icon: 'ID',
            color: '#A8C8B7',
            href: '/subjects/bahasa-indonesia'
        },
        {
            key: 'religion',
            icon: '۞',
            color: '#D6BD8A',
            href: '/subjects/pai'
        },
        {
            key: 'history',
            icon: '◷',
            color: '#A8C8B7',
            href: '/subjects/sejarah'
        },
        {
            key: 'english',
            icon: 'EN',
            color: '#D6BD8A',
            href: '/subjects/bahasa-inggris'
        },
        {
            key: 'japanese',
            icon: 'あ',
            color: '#A8C8B7',
            href: '/subjects/bahasa-jepang'
        },
        {
            key: 'civics',
            icon: '◇',
            color: '#D6BD8A',
            href: ''
        }
    ] as const;

    const availableCount = $derived(
        subjects.filter((subject) => subject.href !== '').length
    );

    const comingSoonCount = $derived(
        subjects.length - availableCount
    );

    let language = $derived<'id' | 'en'>(
        preferences.language === 'en' ? 'en' : 'id'
    );

    const copy = {
        id: {
            breadcrumb: 'BERANDA',
            eyebrow: 'STUDYVAULT / PSAS GASAL 2026',
            title: 'Seluruh mata pelajaran.',
            description:
                'Pilih mata pelajaran untuk mulai memahami materi dan berlatih. Setiap ruang belajar dirancang untuk membantumu mempersiapkan diri menghadapi PSAS.',
            availableLabel: 'TERSEDIA',
            comingSoonLabel: 'SEDANG DISIAPKAN',
            openLabel: 'BUKA MATERI',
            subjectLabel: 'MATA PELAJARAN',
            readyLabel: 'SIAP DIPELAJARI',
            totalLabel: 'TOTAL MATA PELAJARAN',
            footer: 'BELAJAR SELANGKAH DEMI SELANGKAH'
        },
        en: {
            breadcrumb: 'HOME',
            eyebrow: 'STUDYVAULT / FIRST SEMESTER 2026',
            title: 'All subjects.',
            description:
                'Choose a subject to start learning and practicing. Each learning space is designed to help you prepare for your semester exams.',
            availableLabel: 'AVAILABLE',
            comingSoonLabel: 'COMING SOON',
            openLabel: 'OPEN MATERIALS',
            subjectLabel: 'SUBJECTS',
            readyLabel: 'READY TO STUDY',
            totalLabel: 'TOTAL SUBJECTS',
            footer: 'LEARN ONE STEP AT A TIME'
        }
    };

    const subjectNames: Record<
        string,
        { id: string; en: string }
    > = {
        math: { id: 'Matematika', en: 'Mathematics' },
        javanese: { id: 'Bahasa Jawa', en: 'Javanese' },
        sports: { id: 'PJOK', en: 'Physical Education' },
        indonesian: { id: 'Bahasa Indonesia', en: 'Indonesian' },
        religion: {
            id: 'Pendidikan Agama Islam',
            en: 'Islamic Education'
        },
        history: { id: 'Sejarah', en: 'History' },
        english: { id: 'Bahasa Inggris', en: 'English' },
        japanese: { id: 'Bahasa Jepang', en: 'Japanese' },
        civics: {
            id: 'Pendidikan Pancasila',
            en: 'Civics'
        }
    };

    const subjectCategories: Record<
        string,
        { id: string; en: string }
    > = {
        math: { id: 'Ilmu Pengetahuan', en: 'Science' },
        javanese: {
            id: 'Bahasa dan Sastra',
            en: 'Language and Literature'
        },
        sports: {
            id: 'Olahraga dan Kesehatan',
            en: 'Sports and Health'
        },
        indonesian: {
            id: 'Bahasa dan Sastra',
            en: 'Language and Literature'
        },
        religion: {
            id: 'Pendidikan Agama',
            en: 'Religious Education'
        },
        history: {
            id: 'Ilmu Sosial',
            en: 'Social Studies'
        },
        english: {
            id: 'Bahasa Asing',
            en: 'Foreign Language'
        },
        japanese: {
            id: 'Bahasa Asing',
            en: 'Foreign Language'
        },
        civics: {
            id: 'Pendidikan Kewarganegaraan',
            en: 'Civic Education'
        }
    };

    function tSubjects(key: string, lang: 'id' | 'en'): string {
        return subjectNames[key]?.[lang] ?? key;
    }

    function tCategories(key: string, lang: 'id' | 'en'): string {
        return subjectCategories[key]?.[lang] ?? key;
    }

    let t = $derived(copy[language]);
</script>

<svelte:head>
    <title>Mata Pelajaran — STUDYVAULT</title>
    <meta
        name="description"
        content="Daftar mata pelajaran untuk persiapan PSAS Gasal 2026."
    />
</svelte:head>

<main class="subjects-page">
    <div class="page-shell">
        <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">{t.breadcrumb}</a>
            <span>/</span>
            <span class="current">
                {language === 'id' ? 'MATA PELAJARAN' : 'SUBJECTS'}
            </span>
        </nav>

        <section class="page-hero">
            <div class="hero-copy">
                <p class="eyebrow">
                    <span class="eyebrow-line"></span>
                    {t.eyebrow}
                </p>

                <h1>{t.title}</h1>

                <p class="hero-description">{t.description}</p>
            </div>

            <div class="hero-stats">
                <div class="stat">
                    <strong>{String(availableCount).padStart(2, '0')}</strong>
                    <span>{t.readyLabel}</span>
                </div>

                <div class="stat-divider"></div>

                <div class="stat">
                    <strong>{String(comingSoonCount).padStart(2, '0')}</strong>
                    <span>{t.comingSoonLabel}</span>
                </div>

                <div class="stat-divider"></div>

                <div class="stat">
                    <strong>{String(subjects.length).padStart(2, '0')}</strong>
                    <span>{t.totalLabel}</span>
                </div>
            </div>
        </section>

        <section class="subjects-section">
            <div class="section-heading">
                <div>
                    <p class="eyebrow">{t.subjectLabel}</p>
                    <h2>
                        {language === 'id' ? 'Ruang belajar' : 'Learning spaces'}
                        <span>.</span>
                    </h2>
                </div>

                <span class="section-index">01 — 09</span>
            </div>

            <div class="subject-grid">
                {#each subjects as subject, i (subject.key)}
                    <SubjectCard
                        number={i + 1}
                        icon={subject.icon}
                        title={tSubjects(subject.key, language)}
                        category={tCategories(subject.key, language)}
                        available={subject.href !== ''}
                        href={subject.href}
                        openLabel={t.openLabel}
                        comingSoonLabel={t.comingSoonLabel}
                        accent={subject.color}
                    />
                {/each}
            </div>
        </section>

        <footer class="page-end">
            <span>{t.footer}</span>
            <span>STUDYVAULT © 2026</span>
        </footer>
    </div>
</main>

<style>
    .subjects-page {
        --page-bg: #101820;
        --surface: #192a32;
        --surface-hover: #20343c;
        --text: #f5f1e8;
        --muted: #9ba6a7;
        --border: rgba(245, 241, 232, 0.13);
        --gold: #d6bd8a;
        --mint: #a8c8b7;

        min-height: 100vh;
        background: var(--page-bg);
        color: var(--text);
    }

    :global([data-theme='light']) .subjects-page {
        --page-bg: #f5f1e8;
        --surface: #ebe6da;
        --surface-hover: #e2ddcf;
        --text: #192a32;
        --muted: #687678;
        --border: rgba(25, 42, 50, 0.16);
        --gold: #987a43;
        --mint: #527e6a;
    }

    .page-shell {
        width: min(1120px, calc(100% - 64px));
        margin-inline: auto;
        padding-block: 30px 24px;
    }

    .breadcrumb {
        display: flex;
        gap: 10px;
        color: var(--muted);
        font-size: 9px;
        letter-spacing: 1.3px;
    }

    .breadcrumb a {
        color: inherit;
        text-decoration: none;
    }

    .breadcrumb a:hover,
    .current {
        color: var(--gold);
    }

    .page-hero {
        margin-top: 55px;
        padding: 48px;
        border: 1px solid var(--border);
        background:
            radial-gradient(
                ellipse at 90% 15%,
                rgba(168, 200, 183, 0.1),
                transparent 40%
            ),
            linear-gradient(135deg, var(--surface), var(--page-bg));
    }

    .eyebrow {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 0;
        color: var(--mint);
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 2px;
    }

    .eyebrow-line {
        width: 25px;
        height: 1px;
        background: var(--mint);
    }

    .hero-copy h1 {
        margin: 22px 0 14px;
        font-family: var(--font-display, Georgia, serif);
        font-size: clamp(42px, 6vw, 68px);
        font-weight: 400;
        letter-spacing: -2px;
        line-height: 1.1;
    }

    .hero-description {
        max-width: 600px;
        margin: 0;
        color: var(--muted);
        font-size: 12px;
        line-height: 1.9;
    }

    .hero-stats {
        display: flex;
        align-items: center;
        gap: 28px;
        margin-top: 38px;
        padding-top: 25px;
        border-top: 1px solid var(--border);
    }

    .stat {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .stat strong {
        color: var(--gold);
        font-family: var(--font-display, Georgia, serif);
        font-size: 27px;
        font-weight: 400;
    }

    .stat span {
        color: var(--muted);
        font-size: 8px;
        letter-spacing: 1px;
    }

    .stat-divider {
        width: 1px;
        height: 35px;
        background: var(--border);
    }

    .subjects-section {
        padding-block: 75px 65px;
    }

    .section-heading {
        display: flex;
        justify-content: space-between;
        align-items: end;
        margin-bottom: 27px;
    }

    .section-heading h2 {
        margin: 12px 0 0;
        font-family: var(--font-display, Georgia, serif);
        font-size: clamp(30px, 4vw, 42px);
        font-weight: 400;
    }

    .section-heading h2 span {
        color: var(--gold);
    }

    .section-index {
        color: var(--muted);
        font-size: 9px;
        letter-spacing: 1.5px;
    }

    .subject-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 13px;
    }

    .page-end {
        display: flex;
        justify-content: space-between;
        gap: 15px;
        padding-block: 25px 5px;
        border-top: 1px solid var(--border);
        color: var(--muted);
        font-size: 8px;
        letter-spacing: 1.4px;
    }

    @media (max-width: 760px) {
        .page-shell {
            width: min(100% - 36px, 560px);
        }

        .page-hero {
            margin-top: 35px;
            padding: 32px 25px;
        }

        .subject-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .hero-stats {
            gap: 16px;
        }
    }

    @media (max-width: 480px) {
        .page-shell {
            width: calc(100% - 28px);
        }

        .page-hero {
            padding-inline: 19px;
        }

        .subject-grid {
            grid-template-columns: minmax(0, 1fr);
        }

        .hero-stats {
            gap: 10px;
        }

        .stat span {
            font-size: 7px;
            letter-spacing: 0.5px;
        }

        .page-end {
            font-size: 7px;
            letter-spacing: 0.8px;
        }
    }
</style>
