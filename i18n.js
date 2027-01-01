(function () {
  var STORAGE_KEY = "er68-lang";

  var strings = {
    en: {
      "common.triviaName": "AI Trivia Night",
      "common.playlistName": "Playlist Builder",
      "common.learnMore": "Learn more →",
      "common.appStore": "Download on the App Store",
      "common.googlePlay": "Get it on Google Play",
      "common.contactSupport": "Contact support",
      "common.sendFeedback": "Send feedback",
      "common.getInTouch": "Get in touch",
      "nav.aria": "Main navigation",
      "nav.home": "Home",
      "nav.support": "Support",
      "nav.lang": "Language",
      "footer.copyright": "© 2026 EugeneR68 Software LLC. All rights reserved.",
      "footer.privacy": "Privacy",
      "footer.terms": "Terms",
      "footer.contact": "Contact",

      "index.title": "EugeneR68 Software LLC — Apple & Android Application Development",
      "index.description": "EugeneR68 Software LLC builds thoughtful, practical, AI-powered applications for Apple and Android platforms.",
      "index.heroEyebrow": "New software business • Apps for Apple platforms",
      "index.heroTitle": "Application development",
      "index.heroTitle2": "for Apple & Android.",
      "index.heroLead": "EugeneR68 Software LLC builds thoughtful, modern applications for iPhone, iPad, Android, Mac, and the web — from AI-powered entertainment to practical digital libraries and productivity tools.",
      "index.viewApps": "View launched apps",
      "index.previewAria": "Product preview",
      "index.screenKicker": "Product Studio",
      "index.screenMeta": "iOS • Android • AI",
      "index.screenTitle": "Useful apps with a little bit of magic.",
      "index.screenBody": "Clean interfaces, practical workflows, and intelligent features designed to make everyday digital experiences simpler, smarter, and more enjoyable.",
      "index.whatTitle": "What we build",
      "index.whatLead": "Independent software with professional polish: mobile apps, AI-assisted products, cloud-backed services, and practical tools that solve real user problems.",
      "index.card1Title": "Apple & Android apps",
      "index.card1Body": "Polished mobile experiences for iPhone, iPad, and Android platforms.",
      "index.card2Title": "AI-powered features",
      "index.card2Body": "Personalization, content generation, smart workflows, and adaptive experiences.",
      "index.card3Title": "Cloud & backend systems",
      "index.card3Body": "APIs, app services, data flows, subscriptions, and deployment-ready cloud architecture.",
      "index.appsTitle": "Launched applications",
      "index.appsLead": "The company is new, but the product work has already begun — with apps on Apple and Google platforms, plus Playlist Builder for Mac and iPhone.",
      "index.appTrivia": "AI-powered trivia for solo players, families, friends, and party hosts.",
      "index.appEbook": "An OPDS catalog browser, eBook library, and EPUB/PDF reader.",
      "index.appPlaylist": "Build Music app playlists from library artists or a manual list, with language filters and drafts.",
      "index.noticeTitle": "Small company. Serious software.",
      "index.noticeBody": "EugeneR68 Software LLC is focused on building attractive, reliable, user-friendly applications for modern mobile platforms — with special attention to AI, content, entertainment, reading, and productivity.",

      "trivia.title": "AI Trivia Night — AI Trivia That Gets You Thinking",
      "trivia.description": "AI-powered trivia for solo players, families, friends, and party hosts.",
      "trivia.heroEyebrow": "AI-powered trivia • iPhone, iPad & Android",
      "trivia.heroTitle2": "Smarter questions. Limitless fun.",
      "trivia.heroLead": "Turn any night into a trivia night. Create personalized quizzes by theme, difficulty, and age group — then play solo, with family, or as the host of a full party game.",
      "trivia.screenMeta": "Fresh every game",
      "trivia.screenTitle": "No recycled trivia.",
      "trivia.screenBody": "Choose your topic, tune the difficulty, set the age group, and let AI build questions tailored to your audience.",
      "trivia.screenFeatureTitle": "Team or Solo",
      "trivia.screenFeatureBody": "Host the room or challenge yourself.",
      "trivia.sectionTitle": "Built for real game nights",
      "trivia.sectionLead": "Whether you are entertaining friends, playing with kids, or sharpening your own brain, AI Trivia Night adapts the experience to the moment.",
      "trivia.card1Title": "Personalized quizzes",
      "trivia.card1Body": "Choose themes, difficulty levels, and age group — the app adapts questions on the fly using AI.",
      "trivia.card2Title": "Always original",
      "trivia.card2Body": "No repeats, no memorization, no stale question packs. Every game can feel fresh.",
      "trivia.card3Title": "Party mode & solo play",
      "trivia.card3Body": "Challenge yourself or compete with friends. The quiz scales to match your crowd.",
      "trivia.heroArtAlt": "Friends sharing a trivia game on an iPad",
      "trivia.tvBadge": "Apple TV • Coming soon",
      "trivia.tvTitle": "Bring quiz night to the big screen.",
      "trivia.tvBody": "Version 4.0 brings AI Trivia Night to Apple TV. Gather friends in the living room, choose your quiz, and run the whole team game with the TV remote.",
      "trivia.tvFeature1": "2–4 teams and a live scoreboard",
      "trivia.tvFeature2": "AI-generated questions, timed rounds and answer explanations",
      "trivia.tvFeature3": "English, Russian or bilingual quizzes",
      "trivia.betaTitle": "Try the beta",
      "trivia.betaQRAlt": "Scan to join AI Trivia Night beta in TestFlight",
      "trivia.betaInstructions": "Scan on your iPhone or iPad and accept the invitation in TestFlight. Open TestFlight on Apple TV using the same Apple Account; the TV build appears when available to your tester group.",
      "trivia.betaButton": "Join on TestFlight",
      "trivia.tvNote": "Apple TV availability is pending App Store approval.",
      "trivia.tvArtAlt": "Friends playing a trivia game on the living-room television",
      "trivia.noticeTitle": "Simple, fun interface",
      "trivia.noticeBody": "Minimalist design, zero distractions — just questions, answers, explanations, scores, and bragging rights.",

      "ebook.title": "EbookLib — Personal Library, eBook Reader & Audiobook Player",
      "ebook.description": "EbookLib 6.1 brings EPUB, PDF, FB2, M4B and MP3 books together, with iCloud sync and CarPlay.",
      "ebook.heroEyebrow": "Version 6.1 • TestFlight beta",
      "ebook.heroTitle2": "Your library. Read and listen anywhere.",
      "ebook.heroLead": "Discover books in OPDS catalogs and web stores, organize your own library, read eBooks and listen to audiobooks on iPhone, iPad and with CarPlay.",
      "ebook.betaButton": "Join the 6.1 beta",
      "ebook.storeButton": "Current App Store release",
      "ebook.betaNote": "The 6.1 features shown here are in beta. The App Store link opens the current production version.",
      "ebook.artAlt": "Illustration of the EbookLib audiobook library on iPhone and its CarPlay player",
      "ebook.artCaption": "EbookLib 6.1 • Your audiobook library on the road (illustration)",
      "ebook.sectionTitle": "One library. More ways to enjoy books.",
      "ebook.sectionLead": "From finding a new read to continuing the same audiobook in the car, keep your own collection under one roof.",
      "ebook.f1Title": "Full CarPlay integration",
      "ebook.f1Body": "Browse audiobooks, resume playback, navigate chapters and use car controls. Navigation prompts pause the book and playback resumes afterward.",
      "ebook.f2Title": "M4B and MP3 audiobooks",
      "ebook.f2Body": "Dedicated audiobook library and player, chapter navigation, background playback, a persistent mini-player, covers and metadata editing.",
      "ebook.f3Title": "Built-in eBook reader",
      "ebook.f3Body": "Read EPUB, PDF and FB2 in the app. Use tables of contents, bookmarks, reading progress and customizable reading settings.",
      "ebook.f4Title": "Import books and collections",
      "ebook.f4Body": "Import individual eBooks, audiobook files, MP3 book folders or entire folder collections into your selected library folders.",
      "ebook.f5Title": "Discover and organize",
      "ebook.f5Body": "Browse and search saved OPDS catalogs and web stores, download books, and search or sort your eBook and audiobook libraries.",
      "ebook.f6Title": "iCloud synchronization",
      "ebook.f6Body": "Sync catalogs, reading and listening positions across iPhone and iPad when using the same iCloud library folders.",
      "ebook.f7Title": "Offline listening and reading",
      "ebook.f7Body": "Keep downloaded books available offline. Offload local iCloud copies to save space, retain library metadata and download when needed.",
      "ebook.f8Title": "Your own collection",
      "ebook.f8Body": "Separate eBook and audiobook library folders. Organize by author, series and recent activity, and keep track of what you are reading or listening to.",
      "ebook.noticeTitle": "A complete app for book enthusiasts",
      "ebook.noticeBody": "EbookLib brings discovery, organization, reading and listening together. Your books, your library, your way.",

      "playlist.title": "Playlist Builder — Build playlists from your favorite artists",
      "playlist.description": "Build Music app playlists from library artists or a manual list, with language filters and iCloud sync.",
      "playlist.heroEyebrow": "Music playlists • Mac & iPhone",
      "playlist.heroTitle2": "Your artists. Your languages. Your mix.",
      "playlist.heroLead": "Build playlists in the Music app from library artists or a manual list. Filter by language, preview tracks, save drafts, and sync artist tags with iCloud.",
      "playlist.screenMeta": "3 clear steps",
      "playlist.screenTitle": "Artists. Details. Build.",
      "playlist.screenBody": "Choose artists and languages, set playlist options, then preview and create — with reports for confirmed, pending, and skipped tracks.",
      "playlist.screenFeatureTitle": "Language-aware",
      "playlist.screenFeatureBody": "Tag artists and filter playlists by the languages you want.",
      "playlist.sectionTitle": "Built for Music library playlists",
      "playlist.sectionLead": "Whether you want a random mix from favorites or a curated manual list, Playlist Builder keeps the flow simple from setup to results.",
      "playlist.card1Title": "Artist sources",
      "playlist.card1Body": "Pull from your Music library list or build a manual artist list — then shape the playlist with per-artist and total track limits.",
      "playlist.card2Title": "Language filtering",
      "playlist.card2Body": "Tag artists with up to five playlist languages, sync tags via iCloud, and include or exclude unmapped artists.",
      "playlist.card3Title": "Preview & drafts",
      "playlist.card3Body": "Preview before you create, save and import drafts, and review confirmed, pending, and skipped tracks after a build.",
      "playlist.noticeTitle": "Independent Music companion",
      "playlist.noticeBody": "Playlist Builder is an independent app and is not affiliated with, endorsed by, or sponsored by Apple Inc. “Music” refers to the Music app and related services on your device.",

      "privacy.title": "Privacy Policy — EugeneR68 Software LLC",
      "privacy.description": "Privacy Policy for EugeneR68 Software LLC apps.",
      "privacy.heroEyebrow": "Privacy Policy",
      "privacy.heroTitle": "Privacy matters.",
      "privacy.heroTitle2": "Simple, clear, and respectful.",
      "privacy.heroLead": "Last updated: July 26, 2025",
      "privacy.boxTitle": "Privacy Policy",
      "privacy.p1": "This app does not collect, store, or share any personal information.",
      "privacy.p2": "We do not use third-party analytics, advertising, or tracking tools.",
      "privacy.p3": "If you have any questions, please <a class=\"app-link\" href=\"feedback-form.html\">contact us</a>.",

      "terms.title": "Terms of Service — AI Trivia Night",
      "terms.description": "Terms of Service for AI Trivia Night.",
      "terms.heroEyebrow": "Terms of Service",
      "terms.heroTitle": "Terms of Service",
      "terms.heroTitle2": "For AI Trivia Night.",
      "terms.heroLead": "Effective Date: July 14, 2025",
      "terms.intro": "Welcome to AI Trivia Night, an AI-powered quiz generation app. By using our app, you agree to the following terms. Please read them carefully.",
      "terms.h1": "1. Subscriptions and In-App Purchases",
      "terms.p1": "AI Trivia Night may offer subscriptions and in-app purchases. Available options may include weekly, monthly, yearly, or limited-time access passes, depending on the platform and current app configuration.",
      "terms.p2": "Payment will be charged to your Apple ID or Google account at the confirmation of purchase.",
      "terms.hRenew": "Auto-renewal",
      "terms.pRenew1": "Auto-renewable subscriptions automatically renew unless auto-renew is turned off at least 24 hours before the end of the current period.",
      "terms.pRenew2": "Your account may be charged for renewal within 24 hours prior to the end of the current period, at the cost of the chosen plan.",
      "terms.hManage": "Managing purchases",
      "terms.pManage1": "You can manage or cancel subscriptions through your App Store or Google Play account settings after purchase.",
      "terms.pManage2": "Refunds are handled by Apple or Google and are subject to their refund policies.",
      "terms.h2": "2. Use of the App",
      "terms.pUse": "AI Trivia Night is intended for entertainment purposes. You must not use the app for any unlawful or harmful activities.",
      "terms.h3": "3. User Content",
      "terms.pContent": "Any content you generate or submit via the app remains your responsibility. We do not claim ownership of your content, but we may use aggregated, anonymized usage data to improve the app.",
      "terms.h4": "4. Changes to the Terms",
      "terms.pChanges": "We may update these Terms of Service from time to time. We will notify you of significant changes via the app or by email when appropriate.",
      "terms.h5": "5. Contact Us",
      "terms.pContact": "If you have questions about these terms or the app, please <a class=\"app-link\" href=\"feedback-form.html\">contact us</a>. Also see our <a class=\"app-link\" href=\"privacy.html\">Privacy Policy</a>.",

      "support.title": "Contact Support — EugeneR68 Software LLC",
      "support.description": "Contact support for EugeneR68 Software LLC apps.",
      "support.heroEyebrow": "Support & feedback",
      "support.heroTitle": "Contact support",
      "support.heroTitle2": "Questions, issues, ideas.",
      "support.heroLead": "Need help with AI Trivia Night, EbookLib, Playlist Builder, or another EugeneR68 Software LLC product? Tell us what happened and how we can help.",
      "support.infoTitle": "What to include",
      "support.infoLead": "The more detail you provide, the faster we can understand the issue. Tiny bug reports are good. Specific bug reports are beautiful.",
      "support.q1Title": "App name",
      "support.q1Body": "AI Trivia Night, EbookLib, Playlist Builder, or another product.",
      "support.q2Title": "Device & version",
      "support.q2Body": "iPhone, iPad, Mac, Android device, OS version, and app version if available.",
      "support.q3Title": "What happened",
      "support.q3Body": "Steps to reproduce the issue, screenshots, or the exact error message.",
      "support.formTitle": "Contact Support",
      "support.formSubtitle": "This secure form uses your existing Formspree endpoint and Google reCAPTCHA verification.",
      "support.labelName": "Your Name",
      "support.labelEmail": "Your Email",
      "support.labelMessage": "Issue / Feature Request",
      "support.submit": "Send",
      "support.fineprint": "Protected by Google reCAPTCHA. Your message will be submitted through the support form.",

      "animood.title": "AniMood – Your mood, your anime self",
      "animood.tagline": "Your Mood, Anime-fied!",
      "animood.aboutTitle": "About AniMood",
      "animood.aboutBody": "AniMood is a magical AI-powered app that turns your photo into a popular Anime studio-style avatar that reflects your current mood. Whether you’re happy, sad, angry, or excited — just pick a photo, select how you feel, and let the AniMood magic do the rest.",
      "animood.featuresTitle": "Key Features",
      "animood.f1": "Take a photo or choose one from your gallery",
      "animood.f2": "Select your current mood from a simple list",
      "animood.f3": "AI transforms your photo into a popular Anime studio style' avatar",
      "animood.f4": "Supports a variety of moods: happy, sad, angry, excited, and more",
      "animood.f5": "Save or share your mood avatar with friends",
      "animood.f6": "Powered by a custom-trained model for authentic animation-inspired results",
      "animood.startTitle": "Get Started",
      "animood.startBody": "Download AniMood from the App Store and express yourself in the most enchanting way possible. It’s your face, your feelings — reimagined through the lens of magical animation.",
      "animood.footer": "© 2025 EugeneR. All rights reserved.",

      "spb.title": "Simple Playlist Maker",
      "spb.sub": "Auto-generate playlists for Spotify from your artist list",
      "spb.aboutTitle": "About Playlist Maker",
      "spb.aboutBody": "Playlist Maker is an iOS app that creates playlists from a user-provided list of artists. These playlists could be imported to user's personal Spotify account You can type artist names manually, paste a list from the clipboard, or import artists from CSV or TXT files. The app helps you control variety and structure, so your playlist feels balanced instead of repetitive.",
      "spb.featuresTitle": "Key Features",
      "spb.f1": "Create playlists from an artist list (manual entry, paste, or CSV/TXT import)",
      "spb.f2": "Set the total number of tracks",
      "spb.f3": "Limit tracks per artist to keep a good mix",
      "spb.f4": "Shuffle the playlist for variety",
      "spb.f5": "Prefer original versions when available",
      "spb.f6": "Auto-generate playlist names with an optional current date",
      "spb.f7": "Dry Run mode: preview the track list without creating a playlist on Spotify",
      "spb.f8": "Localization: the app follows your iPhone language (Russian supported)",
      "spb.howTitle": "How It Works",
      "spb.howBody": "First, sign in to your Spotify account. Then choose your playlist settings, enter a playlist name (optionally with today’s date), and run a Dry Run to review the generated track list. If everything looks right, create the playlist in Spotify and start listening.",
      "spb.privacyTitle": "Privacy",
      "spb.privacyBody": "Your Spotify account data is not stored or shared by the app. Authentication is used only to create playlists in your own Spotify account.",
      "spb.note": "Spotify is a trademark of Spotify AB. This app is not affiliated with or endorsed by Spotify.",
      "spb.startTitle": "Get Started",
      "spb.startBody": "Download Simple Playlist Maker from the Apple App Store and build playlists from your artist lists in seconds.",
      "spb.footer": "© 2025 Eugene Roitberg. All rights reserved."
    },
    ru: {
      "common.triviaName": "КвИИз",
      "common.playlistName": "Playlist Builder",
      "common.learnMore": "Подробнее →",
      "common.appStore": "Скачать в App Store",
      "common.googlePlay": "Скачать в Google Play",
      "common.contactSupport": "Связаться с поддержкой",
      "common.sendFeedback": "Отправить отзыв",
      "common.getInTouch": "Связаться с нами",
      "nav.aria": "Основная навигация",
      "nav.home": "Главная",
      "nav.support": "Поддержка",
      "nav.lang": "Язык",
      "footer.copyright": "© 2026 EugeneR68 Software LLC. Все права защищены.",
      "footer.privacy": "Конфиденциальность",
      "footer.terms": "Условия",
      "footer.contact": "Контакты",

      "index.title": "EugeneR68 Software LLC — разработка приложений для Apple и Android",
      "index.description": "EugeneR68 Software LLC создаёт продуманные практичные приложения с ИИ для платформ Apple и Android.",
      "index.heroEyebrow": "Новая софтверная компания • Приложения для платформ Apple",
      "index.heroTitle": "Разработка приложений",
      "index.heroTitle2": "для Apple и Android.",
      "index.heroLead": "EugeneR68 Software LLC создаёт продуманные современные приложения для iPhone, iPad, Android, Mac и веба — от развлечений на базе ИИ до удобных электронных библиотек и инструментов для продуктивности.",
      "index.viewApps": "Смотреть приложения",
      "index.previewAria": "Превью продукта",
      "index.screenKicker": "Студия продуктов",
      "index.screenMeta": "iOS • Android • ИИ",
      "index.screenTitle": "Полезные приложения с каплей магии.",
      "index.screenBody": "Чистый интерфейс, удобные сценарии и умные функции, которые делают повседневный цифровой опыт проще, умнее и приятнее.",
      "index.whatTitle": "Что мы создаём",
      "index.whatLead": "Независимый софт с профессиональной отделкой: мобильные приложения, продукты с ИИ, облачные сервисы и практичные инструменты, которые решают реальные задачи.",
      "index.card1Title": "Приложения для Apple и Android",
      "index.card1Body": "Отточенный мобильный опыт для iPhone, iPad и платформ Android.",
      "index.card2Title": "Функции на базе ИИ",
      "index.card2Body": "Персонализация, генерация контента, умные сценарии и адаптивный опыт.",
      "index.card3Title": "Облако и серверная часть",
      "index.card3Body": "API, сервисы приложений, потоки данных, подписки и готовая к запуску облачная архитектура.",
      "index.appsTitle": "Опубликованные приложения",
      "index.appsLead": "Компания молодая, но продукты уже есть — приложения для Apple и Google, а также Playlist Builder для Mac и iPhone.",
      "index.appTrivia": "Викторина на базе ИИ для одиночной игры, семьи, друзей и ведущих вечеринок.",
      "index.appEbook": "Браузер OPDS-каталогов, библиотека электронных книг и читалка EPUB/PDF.",
      "index.appPlaylist": "Создавайте плейлисты в «Музыке» из исполнителей библиотеки или ручного списка, с фильтрами по языку и черновиками.",
      "index.noticeTitle": "Небольшая компания. Серьёзный софт.",
      "index.noticeBody": "EugeneR68 Software LLC создаёт привлекательные, надёжные и удобные приложения для современных мобильных платформ — с особым вниманием к ИИ, контенту, развлечениям, чтению и продуктивности.",

      "trivia.title": "КвИИз — викторина с ИИ, которая заставляет думать",
      "trivia.description": "Викторина на базе ИИ для одиночной игры, семьи, друзей и ведущих вечеринок.",
      "trivia.heroEyebrow": "Викторина на базе ИИ • iPhone, iPad и Android",
      "trivia.heroTitle2": "Умные вопросы. Бесконечное веселье.",
      "trivia.heroLead": "Превратите любой вечер в КвИИз. Создавайте персональные викторины по теме, сложности и возрасту — играйте в одиночку, с семьёй или как ведущий полноценной вечеринки.",
      "trivia.screenMeta": "Новая игра каждый раз",
      "trivia.screenTitle": "Никаких повторных вопросов.",
      "trivia.screenBody": "Выберите тему, настройте сложность и возраст — ИИ составит вопросы под вашу аудиторию.",
      "trivia.screenFeatureTitle": "Команда или соло",
      "trivia.screenFeatureBody": "Ведите игру или бросьте вызов себе.",
      "trivia.sectionTitle": "Для настоящих игровых вечеров",
      "trivia.sectionLead": "Друзья, дети или тренировка ума — КвИИз подстраивается под момент.",
      "trivia.card1Title": "Персональные викторины",
      "trivia.card1Body": "Тема, сложность, возраст — приложение адаптирует вопросы на лету с помощью ИИ.",
      "trivia.card2Title": "Всегда оригинально",
      "trivia.card2Body": "Без повторов, зубрёжки и устаревших пакетов вопросов. Каждая игра может быть новой.",
      "trivia.card3Title": "Режим вечеринки и соло",
      "trivia.card3Body": "Играйте сами или соревнуйтесь с друзьями. Викторина масштабируется под компанию.",
      "trivia.heroArtAlt": "Друзья играют в викторину на iPad",
      "trivia.tvBadge": "Apple TV • Скоро",
      "trivia.tvTitle": "Квиз на большом экране.",
      "trivia.tvBody": "В версии 4.0 КвИИз появится на Apple TV. Соберите друзей в гостиной, выберите викторину и управляйте командной игрой с помощью пульта.",
      "trivia.tvFeature1": "2–4 команды и табло результатов",
      "trivia.tvFeature2": "Вопросы от ИИ, таймер и объяснения ответов",
      "trivia.tvFeature3": "Викторины на английском, русском или на двух языках",
      "trivia.betaTitle": "Попробуйте бета-версию",
      "trivia.betaQRAlt": "Отсканируйте QR-код, чтобы присоединиться к тестированию КвИИза в TestFlight",
      "trivia.betaInstructions": "Отсканируйте QR-код на iPhone или iPad и примите приглашение в TestFlight. Откройте TestFlight на Apple TV с тем же аккаунтом Apple: ТВ-версия появится, когда будет доступна вашей группе тестирования.",
      "trivia.betaButton": "Присоединиться в TestFlight",
      "trivia.tvNote": "Версия для Apple TV ожидает одобрения App Store.",
      "trivia.tvArtAlt": "Друзья играют в викторину на телевизоре в гостиной",
      "trivia.noticeTitle": "Простой и весёлый интерфейс",
      "trivia.noticeBody": "Минимум отвлечений — только вопросы, ответы, пояснения, очки и повод похвастаться.",

      "ebook.title": "EbookLib — личная библиотека, читалка и плеер аудиокниг",
      "ebook.description": "EbookLib 6.1 объединяет книги EPUB, PDF, FB2, M4B и MP3 с синхронизацией через iCloud и поддержкой CarPlay.",
      "ebook.heroEyebrow": "Версия 6.1 • Бета в TestFlight",
      "ebook.heroTitle2": "Ваша библиотека. Читайте и слушайте где угодно.",
      "ebook.heroLead": "Находите книги в OPDS-каталогах и интернет-магазинах, организуйте личную библиотеку, читайте и слушайте аудиокниги на iPhone, iPad и в автомобиле через CarPlay.",
      "ebook.betaButton": "Присоединиться к бете 6.1",
      "ebook.storeButton": "Текущая версия в App Store",
      "ebook.betaNote": "Возможности версии 6.1 пока доступны в бете. Ссылка App Store ведёт на текущую общедоступную версию.",
      "ebook.artAlt": "Иллюстрация библиотеки аудиокниг EbookLib на iPhone и плеера CarPlay",
      "ebook.artCaption": "EbookLib 6.1 • Ваша библиотека аудиокниг в дороге (иллюстрация)",
      "ebook.sectionTitle": "Одна библиотека. Больше способов наслаждаться книгами.",
      "ebook.sectionLead": "От поиска новой книги до продолжения прослушивания в автомобиле — вся ваша коллекция в одном приложении.",
      "ebook.f1Title": "Полноценная интеграция с CarPlay",
      "ebook.f1Body": "Просматривайте аудиокниги, продолжайте прослушивание, переходите между главами и управляйте воспроизведением с экрана автомобиля. Книга приостанавливается на время подсказок навигатора и продолжает звучать после них.",
      "ebook.f2Title": "Аудиокниги M4B и MP3",
      "ebook.f2Body": "Отдельная библиотека и плеер аудиокниг, переходы по главам, фоновое воспроизведение, мини-плеер, обложки и редактор метаданных.",
      "ebook.f3Title": "Встроенная читалка",
      "ebook.f3Body": "Читайте EPUB, PDF и FB2 в приложении. Пользуйтесь оглавлением, закладками, сохранением прогресса и настройками чтения.",
      "ebook.f4Title": "Импорт книг и коллекций",
      "ebook.f4Body": "Импортируйте отдельные электронные книги, аудиофайлы, папки с MP3-книгами и целые коллекции в выбранные папки библиотеки.",
      "ebook.f5Title": "Поиск и организация",
      "ebook.f5Body": "Просматривайте и ищите книги в сохранённых OPDS-каталогах и интернет-магазинах, скачивайте книги, ищите и сортируйте их в обеих библиотеках.",
      "ebook.f6Title": "Синхронизация через iCloud",
      "ebook.f6Body": "Синхронизируйте каталоги, позиции чтения и прослушивания между iPhone и iPad при использовании общих папок iCloud.",
      "ebook.f7Title": "Чтение и прослушивание без интернета",
      "ebook.f7Body": "Скачанные книги доступны офлайн. Выгружайте локальные копии из iCloud для экономии места, сохраняя метаданные, и загружайте их при необходимости.",
      "ebook.f8Title": "Ваша собственная коллекция",
      "ebook.f8Body": "Раздельные папки электронных и аудиокниг. Организуйте книги по авторам, сериям и недавней активности, отслеживайте, что читаете и слушаете.",
      "ebook.noticeTitle": "Полноценное приложение для любителей книг",
      "ebook.noticeBody": "EbookLib объединяет поиск, организацию, чтение и прослушивание. Ваши книги, ваша библиотека, ваши правила.",

      "playlist.title": "Playlist Builder — создавайте плейлисты из любимых исполнителей",
      "playlist.description": "Создавайте плейлисты в приложении «Музыка» из исполнителей библиотеки или ручного списка, с фильтрами по языку и синхронизацией через iCloud.",
      "playlist.heroEyebrow": "Плейлисты «Музыки» • Mac и iPhone",
      "playlist.heroTitle2": "Ваши исполнители. Ваши языки. Ваш микс.",
      "playlist.heroLead": "Создавайте плейлисты в приложении «Музыка» из исполнителей библиотеки или ручного списка. Фильтруйте по языку, смотрите предпросмотр, сохраняйте черновики и синхронизируйте метки через iCloud.",
      "playlist.screenMeta": "3 простых шага",
      "playlist.screenTitle": "Исполнители. Детали. Сборка.",
      "playlist.screenBody": "Выберите исполнителей и языки, задайте параметры плейлиста, затем сделайте предпросмотр и создайте — с отчётами по подтверждённым, ожидающим и пропущенным трекам.",
      "playlist.screenFeatureTitle": "С учётом языка",
      "playlist.screenFeatureBody": "Помечайте исполнителей и фильтруйте плейлисты по нужным языкам.",
      "playlist.sectionTitle": "Для плейлистов из библиотеки «Музыки»",
      "playlist.sectionLead": "Случайный микс из избранного или свой список исполнителей — Playlist Builder ведёт от настройки до результата.",
      "playlist.card1Title": "Источники исполнителей",
      "playlist.card1Body": "Берите список из библиотеки «Музыки» или собирайте вручную — затем задавайте лимиты треков на исполнителя и всего.",
      "playlist.card2Title": "Фильтрация по языку",
      "playlist.card2Body": "До пяти языков плейлиста, синхронизация меток через iCloud, включение или исключение исполнителей без меток.",
      "playlist.card3Title": "Предпросмотр и черновики",
      "playlist.card3Body": "Смотрите треки до создания, сохраняйте и импортируйте черновики, проверяйте подтверждённые, ожидающие и пропущенные треки.",
      "playlist.noticeTitle": "Независимый компаньон «Музыки»",
      "playlist.noticeBody": "Playlist Builder — независимое приложение и не связано с Apple Inc., не одобрено и не спонсируется ею. «Музыка» означает приложение «Музыка» и связанные сервисы на устройстве.",

      "privacy.title": "Политика конфиденциальности — EugeneR68 Software LLC",
      "privacy.description": "Политика конфиденциальности приложений EugeneR68 Software LLC.",
      "privacy.heroEyebrow": "Политика конфиденциальности",
      "privacy.heroTitle": "Конфиденциальность важна.",
      "privacy.heroTitle2": "Просто, ясно и с уважением.",
      "privacy.heroLead": "Последнее обновление: 26 июля 2025",
      "privacy.boxTitle": "Политика конфиденциальности",
      "privacy.p1": "Это приложение не собирает, не хранит и не передаёт персональные данные.",
      "privacy.p2": "Мы не используем стороннюю аналитику, рекламу и инструменты отслеживания.",
      "privacy.p3": "Если у вас есть вопросы, пожалуйста, <a class=\"app-link\" href=\"feedback-form.html\">свяжитесь с нами</a>.",

      "terms.title": "Условия использования — КвИИз",
      "terms.description": "Условия использования КвИИз.",
      "terms.heroEyebrow": "Условия использования",
      "terms.heroTitle": "Условия использования",
      "terms.heroTitle2": "Для КвИИз.",
      "terms.heroLead": "Дата вступления в силу: 14 июля 2025",
      "terms.intro": "Добро пожаловать в КвИИз — приложение для генерации викторин на базе ИИ. Используя приложение, вы соглашаетесь с этими условиями. Пожалуйста, прочитайте их внимательно.",
      "terms.h1": "1. Подписки и встроенные покупки",
      "terms.p1": "КвИИз может предлагать подписки и встроенные покупки. Доступные варианты могут включать недельную, месячную, годовую подписку или временный доступ — в зависимости от платформы и текущей конфигурации приложения.",
      "terms.p2": "Оплата списывается с вашего Apple ID или аккаунта Google после подтверждения покупки.",
      "terms.hRenew": "Автопродление",
      "terms.pRenew1": "Автоматически продлеваемые подписки продлеваются, если автопродление не отключено как минимум за 24 часа до окончания текущего периода.",
      "terms.pRenew2": "С вашего аккаунта может быть списана плата за продление в течение 24 часов до окончания текущего периода по цене выбранного плана.",
      "terms.hManage": "Управление покупками",
      "terms.pManage1": "Подписками можно управлять или отменять их в настройках аккаунта App Store или Google Play после покупки.",
      "terms.pManage2": "Возвраты обрабатываются Apple или Google в соответствии с их политиками возврата.",
      "terms.h2": "2. Использование приложения",
      "terms.pUse": "КвИИз предназначен для развлечения. Нельзя использовать приложение для незаконных или вредоносных действий.",
      "terms.h3": "3. Пользовательский контент",
      "terms.pContent": "Любой контент, который вы создаёте или отправляете через приложение, остаётся вашей ответственностью. Мы не претендуем на права на ваш контент, но можем использовать агрегированные обезличенные данные об использовании для улучшения приложения.",
      "terms.h4": "4. Изменения условий",
      "terms.pChanges": "Мы можем время от времени обновлять эти Условия использования. О существенных изменениях мы сообщим в приложении или по электронной почте, когда это уместно.",
      "terms.h5": "5. Связаться с нами",
      "terms.pContact": "Если у вас есть вопросы об этих условиях или приложении, пожалуйста, <a class=\"app-link\" href=\"feedback-form.html\">свяжитесь с нами</a>. Также см. нашу <a class=\"app-link\" href=\"privacy.html\">Политику конфиденциальности</a>.",

      "support.title": "Связаться с поддержкой — EugeneR68 Software LLC",
      "support.description": "Связаться с поддержкой приложений EugeneR68 Software LLC.",
      "support.heroEyebrow": "Поддержка и отзывы",
      "support.heroTitle": "Связаться с поддержкой",
      "support.heroTitle2": "Вопросы, проблемы, идеи.",
      "support.heroLead": "Нужна помощь с КвИИз, EbookLib, Playlist Builder или другим продуктом EugeneR68 Software LLC? Расскажите, что произошло и чем мы можем помочь.",
      "support.infoTitle": "Что указать",
      "support.infoLead": "Чем больше деталей, тем быстрее мы разберёмся. Короткие сообщения полезны. Конкретные — ещё лучше.",
      "support.q1Title": "Название приложения",
      "support.q1Body": "КвИИз, EbookLib, Playlist Builder или другой продукт.",
      "support.q2Title": "Устройство и версия",
      "support.q2Body": "iPhone, iPad, Mac, устройство Android, версия ОС и версия приложения, если известна.",
      "support.q3Title": "Что произошло",
      "support.q3Body": "Шаги для воспроизведения, скриншоты или точный текст ошибки.",
      "support.formTitle": "Связаться с поддержкой",
      "support.formSubtitle": "Эта защищённая форма использует ваш текущий endpoint Formspree и проверку Google reCAPTCHA.",
      "support.labelName": "Ваше имя",
      "support.labelEmail": "Ваш email",
      "support.labelMessage": "Проблема / предложение",
      "support.submit": "Отправить",
      "support.fineprint": "Защищено Google reCAPTCHA. Сообщение будет отправлено через форму поддержки.",

      "animood.title": "AniMood – ваше настроение, ваше аниме-я",
      "animood.tagline": "Ваше настроение в стиле аниме!",
      "animood.aboutTitle": "О AniMood",
      "animood.aboutBody": "AniMood — приложение с ИИ, которое превращает ваше фото в аватар в стиле популярной аниме-студии и отражает ваше текущее настроение. Радость, грусть, злость или восторг — выберите фото, укажите, как вы себя чувствуете, и пусть AniMood сделает остальное.",
      "animood.featuresTitle": "Ключевые возможности",
      "animood.f1": "Сделайте фото или выберите его из галереи",
      "animood.f2": "Выберите текущее настроение из простого списка",
      "animood.f3": "ИИ превращает фото в аватар в стиле популярной аниме-студии",
      "animood.f4": "Разные настроения: радость, грусть, злость, восторг и другие",
      "animood.f5": "Сохраняйте аватар или делитесь им с друзьями",
      "animood.f6": "На основе собственной обученной модели для узнаваемого анимационного стиля",
      "animood.startTitle": "Начало работы",
      "animood.startBody": "Скачайте AniMood из App Store и выразите себя самым волшебным способом. Это ваше лицо и ваши чувства — заново увиденные через призму волшебной анимации.",
      "animood.footer": "© 2025 EugeneR. Все права защищены.",

      "spb.title": "Simple Playlist Maker",
      "spb.sub": "Автоматическое создание плейлистов для Spotify по списку исполнителей",
      "spb.aboutTitle": "О Playlist Maker",
      "spb.aboutBody": "Playlist Maker — iOS-приложение, которое создаёт плейлисты из списка исполнителей. Эти плейлисты можно импортировать в личный аккаунт Spotify. Вы можете ввести имена исполнителей вручную, вставить список из буфера обмена или импортировать исполнителей из файлов CSV или TXT. Приложение помогает контролировать разнообразие и структуру, чтобы плейлист звучал сбалансированно, а не однообразно.",
      "spb.featuresTitle": "Ключевые возможности",
      "spb.f1": "Создание плейлистов из списка исполнителей (ручной ввод, вставка или импорт CSV/TXT)",
      "spb.f2": "Задать общее число треков",
      "spb.f3": "Ограничить число треков на исполнителя, чтобы сохранить микс",
      "spb.f4": "Перемешать плейлист для разнообразия",
      "spb.f5": "Предпочитать оригинальные версии, если они доступны",
      "spb.f6": "Автоматически генерировать названия плейлистов с опциональной текущей датой",
      "spb.f7": "Режим Dry Run: предварительный просмотр списка треков без создания плейлиста в Spotify",
      "spb.f8": "Локализация: приложение следует языку iPhone (поддерживается русский)",
      "spb.howTitle": "Как это работает",
      "spb.howBody": "Сначала войдите в аккаунт Spotify. Затем выберите настройки плейлиста, введите название (при желании с сегодняшней датой) и запустите Dry Run, чтобы просмотреть список треков. Если всё в порядке — создайте плейлист в Spotify и слушайте.",
      "spb.privacyTitle": "Конфиденциальность",
      "spb.privacyBody": "Данные вашего аккаунта Spotify не хранятся и не передаются приложением. Авторизация нужна только для создания плейлистов в вашем аккаунте Spotify.",
      "spb.note": "Spotify является товарным знаком Spotify AB. Это приложение не связано со Spotify и не одобрено им.",
      "spb.startTitle": "Начало работы",
      "spb.startBody": "Скачайте Simple Playlist Maker из Apple App Store и собирайте плейлисты из списков исполнителей за секунды.",
      "spb.footer": "© 2025 Eugene Roitberg. Все права защищены."
    }
  };

  function browserPrefersRussian() {
    var list = [];
    if (navigator.languages && navigator.languages.length) {
      list = navigator.languages;
    } else if (navigator.language) {
      list = [navigator.language];
    }
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i] || "").toLowerCase();
      if (code === "ru" || code.indexOf("ru-") === 0) return true;
    }
    return false;
  }

  function detectLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var fromQuery = params.get("lang");
      if (fromQuery === "ru" || fromQuery === "en") return fromQuery;
    } catch (e) {}

    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "ru" || stored === "en") return stored;
    } catch (e2) {}

    return browserPrefersRussian() ? "ru" : "en";
  }

  function t(lang, key) {
    var table = strings[lang] || strings.en;
    if (table[key] != null) return table[key];
    return strings.en[key];
  }

  function apply(lang) {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(lang, el.getAttribute("data-i18n"));
      if (value != null) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var value = t(lang, el.getAttribute("data-i18n-html"));
      if (value != null) el.innerHTML = value;
    });

    document.querySelectorAll("[data-i18n-content]").forEach(function (el) {
      var value = t(lang, el.getAttribute("data-i18n-content"));
      if (value != null) el.setAttribute("content", value);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var value = t(lang, el.getAttribute("data-i18n-alt"));
      if (value != null) el.setAttribute("alt", value);
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      var value = t(lang, el.getAttribute("data-i18n-aria-label"));
      if (value != null) el.setAttribute("aria-label", value);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var value = t(lang, el.getAttribute("data-i18n-placeholder"));
      if (value != null) el.setAttribute("placeholder", value);
    });

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-lang") === lang ? "true" : "false");
    });

    document.querySelectorAll("[data-i18n-lang-link]").forEach(function (link) {
      var url = new URL(link.getAttribute("data-i18n-lang-link"), window.location.href);
      url.searchParams.set("lang", lang);
      link.href = url.href;
    });

    var switcher = document.querySelector(".lang-switcher");
    if (switcher) switcher.setAttribute("aria-label", t(lang, "nav.lang"));
  }

  function setLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
    if (document.documentElement.hasAttribute("data-share-language")) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        history.replaceState(null, "", url.href);
      } catch (e) {}
    }
    apply(lang);
  }

  function injectStyles() {
    if (document.getElementById("er68-i18n-styles")) return;
    var style = document.createElement("style");
    style.id = "er68-i18n-styles";
    style.textContent =
      ".header-end{display:flex;align-items:center;gap:16px;margin-left:auto;flex:0 0 auto;}" +
      ".lang-switcher{display:inline-flex;align-items:center;gap:2px;padding:4px;border:1px solid rgba(255,255,255,.16);border-radius:999px;background:rgba(255,255,255,.07);flex:0 0 auto;}" +
      ".lang-switcher button{appearance:none;width:auto!important;min-width:0;margin:0!important;border:0!important;background:transparent!important;color:rgba(247,248,255,.62)!important;font:inherit!important;font-size:13px!important;font-weight:700!important;letter-spacing:.04em;min-height:32px!important;height:32px;padding:0 10px!important;border-radius:999px!important;box-shadow:none!important;cursor:pointer;transform:none!important;}" +
      ".lang-switcher button[aria-pressed=\"true\"]{background:#fff!important;color:#09111f!important;}" +
      ".lang-switcher--overlay{position:absolute;top:16px;right:16px;z-index:20;background:rgba(11,16,32,.82);backdrop-filter:blur(12px);}" +
      ".lang-switcher--fixed{position:fixed;top:12px;right:12px;z-index:40;background:rgba(11,16,32,.9);backdrop-filter:blur(12px);}" +
      "@media (max-width:900px){.header-end nav{display:none;}}";
    document.head.appendChild(style);
  }

  function createSwitcher(lang) {
    var switcher = document.createElement("div");
    switcher.className = "lang-switcher";
    switcher.setAttribute("role", "group");
    switcher.setAttribute("aria-label", t(lang, "nav.lang"));
    ["en", "ru"].forEach(function (code) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-set-lang", code);
      btn.setAttribute("aria-pressed", code === lang ? "true" : "false");
      btn.textContent = code.toUpperCase();
      btn.addEventListener("click", function () {
        setLang(code);
      });
      switcher.appendChild(btn);
    });
    return switcher;
  }

  function mountSwitcher(lang) {
    if (document.querySelector(".lang-switcher")) return;
    injectStyles();
    var switcher = createSwitcher(lang);
    var brandedHeader = document.querySelector(".page > header");
    if (brandedHeader) {
      var nav = brandedHeader.querySelector("nav");
      var wrap = document.createElement("div");
      wrap.className = "header-end";
      if (nav) {
        nav.replaceWith(wrap);
        wrap.appendChild(nav);
        wrap.appendChild(switcher);
      } else {
        wrap.appendChild(switcher);
        brandedHeader.appendChild(wrap);
      }
      return;
    }

    var header = document.querySelector("header");
    if (header) {
      if (window.getComputedStyle(header).position === "static") {
        header.style.position = "relative";
      }
      switcher.classList.add("lang-switcher--overlay");
      header.appendChild(switcher);
      return;
    }

    switcher.classList.add("lang-switcher--fixed");
    document.body.appendChild(switcher);
  }

  function init() {
    var lang = detectLang();
    mountSwitcher(lang);
    apply(lang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
