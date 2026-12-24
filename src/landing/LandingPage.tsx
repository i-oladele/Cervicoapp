import { useEffect } from "react";
import svgPaths from "../imports/svg-zo5315z5zy";
import { useLanguage } from "../app/components/LanguageContext";
import { screeningFacilities, studyInfo } from "../app/studyInfo";
import { copy, questions, steps } from "./content";
import homeEn from "./screens/home-en.png";
import homeYo from "./screens/home-yo.png";
import calEn from "./screens/cal-en.png";
import calYo from "./screens/cal-yo.png";

const screens = { home: { en: homeEn, yo: homeYo }, cal: { en: calEn, yo: calYo } };

function Logo({ className, mono = false }: { className: string; mono?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 346.363 350" fill="none" aria-hidden="true">
      <path clipRule="evenodd" fillRule="evenodd" d={svgPaths.p3df51c70} fill="#9FE29A" />
      <path clipRule="evenodd" fillRule="evenodd" d={svgPaths.p1fc2e200} fill={mono ? "#ffffff" : "#008080"} />
      <circle cx="173.457" cy="28.2504" r="28.2504" fill="#9FE29A" />
    </svg>
  );
}

function Phone({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  return (
    <div className="phone">
      <img src={src} alt={alt} width={780} height={1688} loading={eager ? "eager" : "lazy"} />
    </div>
  );
}

export function LandingPage() {
  const { language, setLanguage, t } = useLanguage();
  const c = (key: keyof typeof copy) => copy[key][language];
  // The app reads the same parameter, so it opens in the language chosen here.
  const appUrl = `/?lang=${language}`;

  useEffect(() => {
    const url = new URL(window.location.href);
    if (language === "en" && !url.searchParams.has("lang")) return;
    url.searchParams.set("lang", language);
    window.history.replaceState(null, "", url);
  }, [language]);

  return (
    <>
      <a className="skip" href="#main">{c("skip")}</a>

      <header className="hero">
        <Logo className="hero-mark" mono />
        <div className="wrap bar">
          <span className="brand"><Logo className="brand-mark" mono />{t("welcome.brand")}</span>
          <div className="languages" role="group" aria-label={t("welcome.selectLanguage")}>
            <button type="button" lang="en" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>English</button>
            <button type="button" lang="yo" aria-pressed={language === "yo"} onClick={() => setLanguage("yo")}>Yorùbá</button>
          </div>
        </div>
        <div className="wrap hero-grid">
          <div className="hero-text">
            <h1>{c("heroTitle")}</h1>
            <p className="lead">{t("welcome.subtitle")}</p>
            <a className="cta" href={appUrl}>{t("welcome.getStarted")}</a>
            <p className="hero-note">{c("heroNote")}</p>
          </div>
          <Phone src={screens.home[language]} alt={c("homeAlt")} eager />
        </div>
      </header>

      <main id="main">
        <section className="wrap section steps">
          <h2>{c("stepsTitle")}</h2>
          <ol>
            {steps.map((step) => (
              <li key={step.title.en}>
                <h3>{step.title[language]}</h3>
                <p>{step.body[language]}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="tint">
          <div className="wrap section booking">
            <Phone src={screens.cal[language]} alt={c("calendarAlt")} />
            <div>
              <h2>{c("bookTitle")}</h2>
              <p>{c("bookBody")}</p>
              <ul className="reminders">
                <li>{t("push.twoDays")}</li>
                <li>{t("push.oneDay")}</li>
                <li>{t("push.morning")}</li>
              </ul>
              <h3 className="hospitals-title">{c("hospitalsTitle")}</h3>
              <dl className="hospitals">
                {screeningFacilities.map((f) => (
                  <div key={f.id}>
                    <dt>{f.name}</dt>
                    <dd>{f.details[language] || f.details.en || t("library.facilityFallback")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="wrap section study">
          <div className="study-intro">
            <h2>{c("studyTitle")}</h2>
            {t("consent.purposeText").split("\n\n").map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="study-terms">
            <h3>{c("privacyTitle")}</h3>
            <p>{t("consent.confidentiality2")} {t("consent.confidentiality6")}</p>
            <h3>{c("choiceTitle")}</h3>
            <p>{t("consent.voluntary1")} {t("consent.voluntary3")} {t("consent.voluntary4")}</p>
          </div>
        </section>

        <section className="wrap section questions">
          <h2>{c("questionsTitle")}</h2>
          <div>
            {questions.map((item) => (
              <details key={item.q.en}>
                <summary>{item.q[language]}</summary>
                <p>{item.a[language]}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="closing">
          <div className="wrap">
            <h2>{c("closingTitle")}</h2>
            <p>{c("closingBody")}</p>
            <a className="cta" href={appUrl}>{c("openApp")}</a>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <div>
          <p className="footer-title">{t("consent.contactTitle")}</p>
          <p>{studyInfo.researcherName}, {studyInfo.institution}</p>
          <p><a href={`tel:${studyInfo.researcherPhone.replace(/\s/g, "")}`}>{studyInfo.researcherPhone}</a></p>
          <p><a href={`mailto:${studyInfo.researcherEmail}`}>{studyInfo.researcherEmail}</a></p>
        </div>
        <div>
          <p className="footer-title">{t("consent.ethics")}</p>
          <p>{studyInfo.ethicsApprovalNumber}</p>
          <p className="disclaimer">{c("disclaimer")}</p>
        </div>
      </footer>
    </>
  );
}
