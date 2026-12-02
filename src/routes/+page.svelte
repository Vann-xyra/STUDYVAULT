<script lang="ts">
    import { getContext } from 'svelte';
    import SubjectCard from '#lib/components/SubjectCard.svelte';
    import {
        PREFERENCES_KEY,
        type PreferencesContext
    } from '#lib/stores/preferences.svelte.ts';

    const { preferences } = getContext<PreferencesContext>(PREFERENCES_KEY);

    const translations = {
        id: {
            navHome: 'Beranda',
            navSubjects: 'Mata Pelajaran',
            startLearning: 'Mulai Belajar',
            eyebrow: 'PERSIAPAN PENILAIAN AKHIR SEMESTER',
            heroTitle: 'Persiapkan dirimu.',
            heroSubtitle: 'Raih hasil terbaik.',
            heroDescription:
                'Ruang belajar digital untuk membantumu memahami materi, memperdalam pengetahuan, dan berlatih menghadapi Penilaian Sumatif Akhir Semester Gasal 2026.',
            exploreSubjects: 'Jelajahi Materi',
            heroNote: 'SATU LANGKAH LEBIH DEKAT MENUJU HASIL TERBAIK',
            visualTitle: 'YOUR EXAMINATION JOURNEY',
            visualQuote: 'Persiapan yang baik dimulai dari langkah kecil.',
            visualCaption: 'LEARN · UNDERSTAND · PRACTICE',
            sectionEyebrow: 'KOLEKSI PEMBELAJARAN',
            sectionTitle: 'Temukan mata',
            sectionTitleAccent: 'pelajaranmu.',
            sectionDescription:
                'Pilih mata pelajaran untuk mulai mempelajari materi dan mengerjakan latihan soal.',
            subjectCount: 'MATA PELAJARAN',
            available: 'MATERI TERSEDIA',
            comingSoon: 'SEGERA HADIR',
            openMaterial: 'BUKA MATERI',
            comingSoonLabel: 'SEDANG DISIAPKAN',
            examLabel: 'PENILAIAN SUMATIF AKHIR SEMESTER',
            examPeriod: 'GASAL 2026',
            footerQuote: 'Belajar hari ini, persiapkan masa depan.',
            footerCaption: 'RUANG UNTUK BELAJAR DAN BERKEMBANG',
            rights: '© 2026 STUDYVAULT. SELURUH HAK CIPTA DILINDUNGI.',
            subjects: {
                math: 'Matematika',
                javanese: 'Bahasa Jawa',
                sports: 'PJOK',
                indonesian: 'Bahasa Indonesia',
                religion: 'Pendidikan Agama Islam',
                history: 'Sejarah',
                english: 'Bahasa Inggris',
                japanese: 'Bahasa Jepang',
                civics: 'Pendidikan Pancasila'
            },
            categories: {
                math: 'Numerik & Logika',
                javanese: 'Bahasa & Budaya',
                sports: 'Olahraga & Kesehatan',
                indonesian: 'Literasi & Komunikasi',
                religion: 'Agama & Karakter',
                history: 'Sejarah & Peradaban',
                english: 'Bahasa Asing',
                japanese: 'Bahasa Asing',
                civics: 'Kewarganegaraan'
            }
        },
        en: {
            navHome: 'Home',
            navSubjects: 'Subjects',
            startLearning: 'Start Learning',
            eyebrow: 'FINAL SEMESTER EXAM PREPARATION',
            heroTitle: 'Prepare yourself.',
            heroSubtitle: 'Achieve your best.',
            heroDescription:
                'A digital learning space to help you understand lessons, deepen your knowledge, and practice for the 2026 Odd Semester Final Assessment.',
            exploreSubjects: 'Explore Subjects',
            heroNote: 'ONE STEP CLOSER TO YOUR BEST RESULTS',
            visualTitle: 'YOUR EXAMINATION JOURNEY',
            visualQuote: 'Great preparation begins with small steps.',
            visualCaption: 'LEARN · UNDERSTAND · PRACTICE',
            sectionEyebrow: 'YOUR LEARNING COLLECTION',
            sectionTitle: 'Explore your',
            sectionTitleAccent: 'subjects.',
            sectionDescription:
                'Choose a subject to explore learning materials and practice questions.',
            subjectCount: 'SUBJECTS',
            available: 'MATERIAL AVAILABLE',
            comingSoon: 'COMING SOON',
            openMaterial: 'OPEN MATERIAL',
            comingSoonLabel: 'IN PREPARATION',
            examLabel: 'FINAL SEMESTER ASSESSMENT',
            examPeriod: 'ODD SEMESTER 2026',
            footerQuote: 'Learn today, prepare for tomorrow.',
            footerCaption: 'A SPACE TO LEARN AND GROW',
            rights: '© 2026 STUDYVAULT. ALL RIGHTS RESERVED.',
            subjects: {
                math: 'Mathematics',
                javanese: 'Javanese Language',
                sports: 'Physical Education',
                indonesian: 'Indonesian Language',
                religion: 'Islamic Religious Education',
                history: 'History',
                english: 'English',
                japanese: 'Japanese Language',
                civics: 'Pancasila Education'
            },
            categories: {
                math: 'Numerical & Logic',
                javanese: 'Language & Culture',
                sports: 'Sports & Health',
                indonesian: 'Literacy & Communication',
                religion: 'Religion & Character',
                history: 'History & Civilization',
                english: 'Foreign Language',
                japanese: 'Foreign Language',
                civics: 'Citizenship'
            }
        }
    };

    const t = $derived(translations[preferences.language]);

    const subjects = $derived([
        {
            key: 'math',
            icon: '∑',
            color: '#D6BD8A',
            available: true,
            href: '/subjects/matematika'
        },
        {
            key: 'javanese',
            icon: 'ꦧ',
            color: '#A8C8B7',
            available: true,
            href: '/subjects/bahasa-jawa'
        },
        {
            key: 'sports',
            icon: '↗',
            color: '#D6BD8A',
            available: true,
            href: '/subjects/pjok'
        },
        {
            key: 'indonesian',
            icon: 'ID',
            color: '#A8C8B7',
            available: true,
            href: '/subjects/bahasa-indonesia'
        },
        {
           key: 'religion',
           icon: '۞',
           color: '#D6BD8A',
           available: true,
           href: '/subjects/pai'
        },
        {
            key: 'history',
            icon: '◷',
            color: '#A8C8B7',
            available: true,
            href: '/subjects/sejarah'
        },
        {
            key: 'english',
            icon: 'EN',
            color: '#D6BD8A',
            available: true,
            href: '/subjects/bahasa-inggris'
        },
        {
           key: 'japanese',
           icon: 'あ',
           color: '#A8C8B7',
           available:  true,
           href: '/subjects/bahasa-jepang'
        },
        {
            key: 'civics',
            icon: '◇',
            color: '#D6BD8A',
            available: false,
            href: ''
        }
    ]);

    const availableCount = $derived(
        subjects.filter((subject) => subject.available).length
    );

    const comingSoonCount = $derived(subjects.length - availableCount);
</script>

<svelte:head>
    <title>STUDYVAULT — PSAS Gasal 2026</title>
    <meta
        name="description"
        content="STUDYVAULT — Ruang belajar digital untuk persiapan PSAS Gasal 2026. Pelajari materi dan kerjakan latihan soal."
    />
</svelte:head>

<div class="page-shell" data-theme={preferences.theme}>
    <main>
        <section id="home" class="hero">
            <div class="hero-content">
                <div class="eyebrow">
                    <span class="eyebrow-line"></span>
                    {t.eyebrow}
                </div>

                <div class="exam-label">
                    <span class="exam-dot"></span>
                    PSAS GASAL 2026
                </div>

                <h1>
                    {t.heroTitle}<br />
                    <span>{t.heroSubtitle}</span>
                </h1>

                <p class="hero-description">
                    {t.heroDescription}
                </p>

                <div class="hero-buttons">
                    <a href="#subjects" class="primary-button">
                        {t.exploreSubjects}
                        <span>↗</span>
                    </a>
                </div>

                <div class="hero-note">
                    <span class="note-dot"></span>
                    <span>{t.heroNote}</span>
                </div>
            </div>

            <div class="hero-visual">
                <div class="visual-glow"></div>

                <div class="visual-frame">
                    <div class="frame-top">
                        <span>{t.visualTitle}</span>
                        <span>2026</span>
                    </div>

                    <div class="visual-symbol">S.</div>

                    <div class="visual-quote">
                        <span class="quote-line"></span>
                        <p>{t.visualQuote}</p>
                        <span class="quote-caption">{t.visualCaption}</span>
                    </div>

                    <div class="frame-bottom">
                        <span>PSAS GASAL</span>
                        <span>STUDYVAULT®</span>
                    </div>
                </div>
            </div>

            <div class="hero-index">
                01 — {t.examLabel}
            </div>
        </section>

        <section class="intro-strip">
            <div class="intro-item">
                <span class="intro-number">09</span>
                <div>
                    <strong>{t.subjectCount}</strong>
                    <span>{t.examPeriod}</span>
                </div>
            </div>

            <div class="intro-divider"></div>

            <div class="intro-item">
                <span class="intro-number">
                    {String(availableCount).padStart(2, '0')}
                </span>
                <div>
                    <strong>{t.available}</strong>
                    <span>{t.openMaterial}</span>
                </div>
            </div>

            <div class="intro-divider"></div>

            <div class="intro-item">
                <span class="intro-number">
                    {String(comingSoonCount).padStart(2, '0')}
                </span>
                <div>
                    <strong>{t.comingSoon}</strong>
                    <span>{t.comingSoonLabel}</span>
                </div>
            </div>
        </section>

        <section id="subjects" class="subjects-section">
            <div class="section-header">
                <div>
                    <span class="section-kicker">{t.sectionEyebrow}</span>
                    <h2>
                        {t.sectionTitle}
                        <span>{t.sectionTitleAccent}</span>
                    </h2>
                    <p>{t.sectionDescription}</p>
                </div>

                <div class="subject-counter">
                    <span>09</span>
                    <small>{t.subjectCount}</small>
                </div>
            </div>

            <div class="subject-grid">
                {#each subjects as subject, i (subject.key)}
                    <SubjectCard
                        number={i + 1}
                        icon={subject.icon}
                        title={t.subjects[subject.key as keyof typeof t.subjects]}
                        category={t.categories[subject.key as keyof typeof t.categories]}
                        available={subject.available}
                        href={subject.href}
                        openLabel={t.openMaterial}
                        comingSoonLabel={t.comingSoonLabel}
                        accent={subject.color}
                    />
                {/each}
            </div>
        </section>

        <section id="about" class="quote-section">
            <span class="section-kicker">{t.visualCaption}</span>
            <h2>"{t.footerQuote}"</h2>
            <p>{t.footerCaption}</p>
        </section>
    </main>
</div>

<style>
    .page-shell {
        --page-bg: #101820;
        --page-surface: #15242c;
        --page-card: #192a32;
        --page-card-hover: #20343c;
        --page-text: #f5f1e8;
        --page-muted: #9ba6a7;
        --page-border: rgba(245, 241, 232, 0.12);
        --page-soft-border: rgba(245, 241, 232, 0.07);
        --page-gold: #d6bd8a;
        --page-mint: #a8c8b7;
        width: 100%;
        min-height: 100vh;
        overflow-x: clip;
        background: var(--page-bg);
        color: var(--page-text);
        font-family: var(--font-sans);
        transition: background 0.3s ease, color 0.3s ease;
    }

    .page-shell[data-theme='light'] {
        --page-bg: #f5f1e8;
        --page-surface: #ebe6dc;
        --page-card: #fffdf8;
        --page-card-hover: #f0e9db;
        --page-text: #172630;
        --page-muted: #788184;
        --page-border: rgba(16, 24, 32, 0.13);
        --page-soft-border: rgba(16, 24, 32, 0.08);
        --page-gold: #987b4b;
    }

    .hero {
        position: relative;
        min-height: 620px;
        padding: 90px 10% 100px;
        display: grid;
        grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
        align-items: center;
        gap: 65px;
        overflow: hidden;
    }

    .hero-content {
        position: relative;
        z-index: 2;
        min-width: 0;
    }

    .eyebrow,
    .section-kicker {
        color: var(--page-gold);
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 2.5px;
    }

    .eyebrow {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .eyebrow-line {
        width: 30px;
        height: 1px;
        background: var(--page-gold);
    }

    .exam-label {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        margin-top: 34px;
        padding: 9px 13px;
        border: 1px solid var(--page-border);
        color: var(--page-gold);
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 2px;
    }

    .exam-dot,
    .note-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--page-mint);
    }

    .hero h1 {
        margin: 23px 0 20px;
        font-family: var(--font-display);
        font-size: clamp(40px, 5vw, 66px);
        font-weight: 400;
        line-height: 1.18;
        letter-spacing: -1.8px;
    }

    .hero h1 span,
    .section-header h2 span {
        color: var(--page-gold);
        font-style: italic;
    }

    .hero-description {
        max-width: 460px;
        color: var(--page-muted);
        font-size: 13px;
        line-height: 2;
    }

    .hero-buttons {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 20px;
        margin-top: 32px;
    }

    .primary-button {
        padding: 13px 20px;
        background: var(--page-gold);
        color: #101820;
        font-size: 11px;
        font-weight: 700;
        transition: 0.3s;
    }

    .primary-button:hover {
        filter: brightness(1.1);
        transform: translateY(-2px);
    }

    .primary-button span {
        margin-left: 15px;
    }

    .hero-note {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 48px;
        color: var(--page-muted);
        font-size: 9px;
        letter-spacing: 1.4px;
    }

    .hero-visual {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        min-width: 0;
    }

    .visual-glow {
        position: absolute;
        width: 280px;
        height: 280px;
        background: rgba(214, 189, 138, 0.09);
        filter: blur(80px);
        border-radius: 50%;
    }

    .visual-frame {
        position: relative;
        width: 100%;
        max-width: 340px;
        aspect-ratio: 0.82;
        padding: 22px;
        border: 1px solid rgba(214, 189, 138, 0.35);
        background: linear-gradient(145deg, #20343c, #14232a 70%);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        box-shadow: 0 25px 70px rgba(0, 0, 0, 0.2);
    }

    .page-shell[data-theme='light'] .visual-frame {
        background: linear-gradient(145deg, #e4dccb, #f5f1e8 75%);
    }

    .frame-top,
    .frame-bottom {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        color: #a9b3b3;
        font-size: 8px;
        letter-spacing: 1.5px;
    }

    .page-shell[data-theme='light'] .frame-top,
    .page-shell[data-theme='light'] .frame-bottom {
        color: #788184;
    }

    .visual-symbol {
        text-align: center;
        color: #a8c8b7;
        font-family: var(--font-display);
        font-size: clamp(100px, 15vw, 170px);
        font-weight: 400;
    }

    .visual-quote {
        text-align: center;
    }

    .quote-line {
        display: block;
        width: 35px;
        height: 1px;
        margin: 0 auto 15px;
        background: var(--page-gold);
    }

    .visual-quote p {
        color: #f5f1e8;
        font-family: var(--font-display);
        font-size: 19px;
        line-height: 1.5;
    }

    .page-shell[data-theme='light'] .visual-quote p {
        color: #172630;
    }

    .quote-caption {
        color: #a9b3b3;
        font-size: 8px;
        letter-spacing: 2px;
    }

    .page-shell[data-theme='light'] .quote-caption {
        color: #788184;
    }

    .hero-index {
        position: absolute;
        bottom: 35px;
        left: 10%;
        color: var(--page-muted);
        font-size: 9px;
        letter-spacing: 2px;
    }

    .intro-strip {
        padding: 32px 10%;
        display: grid;
        grid-template-columns: 1fr 1px 1fr 1px 1fr;
        align-items: center;
        gap: 30px;
        background: var(--page-surface);
        border-top: 1px solid var(--page-soft-border);
        border-bottom: 1px solid var(--page-soft-border);
    }

    .intro-item {
        display: flex;
        align-items: center;
        gap: 17px;
        min-width: 0;
    }

    .intro-number {
        color: var(--page-gold);
        font-family: var(--font-display);
        font-size: 37px;
    }

    .intro-item div {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    .intro-item strong {
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 1px;
    }

    .intro-item div span {
        color: var(--page-muted);
        font-size: 9px;
    }

    .intro-divider {
        width: 1px;
        height: 40px;
        background: var(--page-border);
    }

    .subjects-section {
        padding: 105px 10%;
    }

    .section-header {
        display: flex;
        justify-content: space-between;
        align-items: end;
        gap: 20px;
    }

    .section-header h2 {
        margin: 18px 0 10px;
        font-family: var(--font-display);
        font-size: clamp(35px, 4vw, 49px);
        font-weight: 400;
    }

    .section-header p {
        color: var(--page-muted);
        font-size: 12px;
        line-height: 1.8;
    }

    .subject-counter {
        display: flex;
        flex-direction: column;
        align-items: end;
        color: var(--page-gold);
    }

    .subject-counter span {
        font-family: var(--font-display);
        font-size: 40px;
    }

    .subject-counter small {
        color: var(--page-muted);
        font-size: 9px;
        letter-spacing: 2px;
    }

    .subject-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
        margin-top: 40px;
    }

    .quote-section {
        padding: 90px 10%;
        text-align: center;
        background: var(--page-surface);
        border-top: 1px solid var(--page-soft-border);
    }

    .quote-section h2 {
        max-width: 750px;
        margin: 28px auto 17px;
        font-family: var(--font-display);
        font-size: clamp(28px, 4vw, 43px);
        font-weight: 400;
        line-height: 1.5;
    }

    .quote-section p {
        color: var(--page-muted);
        font-size: 10px;
        letter-spacing: 1.5px;
    }

    @media (max-width: 900px) {
        .hero {
            padding-right: 7%;
            padding-left: 7%;
            gap: 30px;
        }

        .intro-strip,
        .subjects-section,
        .quote-section {
            padding-right: 7%;
            padding-left: 7%;
        }

        .subject-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @media (max-width: 650px) {
        .hero {
            grid-template-columns: minmax(0, 1fr);
            padding: 65px 7% 85px;
            gap: 48px;
        }

        .hero h1 {
            font-size: clamp(38px, 10vw, 53px);
        }

        .hero-visual {
            width: 85%;
            margin: 0 auto;
        }

        .visual-frame {
            max-width: 300px;
        }

        .hero-index {
            left: 7%;
        }

        .intro-strip {
            grid-template-columns: 1fr;
            gap: 18px;
            padding-top: 28px;
            padding-bottom: 28px;
        }

        .intro-divider {
            width: 100%;
            height: 1px;
        }

        .intro-number {
            font-size: 31px;
        }

        .subjects-section {
            padding-top: 75px;
            padding-bottom: 75px;
        }

        .section-header {
            align-items: start;
        }

        .section-header h2 {
            font-size: 36px;
        }

        .section-header p {
            max-width: 270px;
        }

        .subject-counter {
            display: none;
        }

        .subject-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 12px;
            margin-top: 30px;
        }

        .quote-section {
            padding-top: 70px;
            padding-bottom: 70px;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .page-shell *,
        .page-shell *::before,
        .page-shell *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
        }
    }
</style>