import Image from "next/image";
import { BugleBanner } from "./_components/bugle-masthead";

export default function NotFound() {
  return (
    <main id="front-page" tabIndex={-1}>
      <div className="edition-page front-edition" id="top">
        <header className="max-shell masthead bugle-masthead" role="banner">
          <div className="bugle-ears">
            <div className="bugle-ear bugle-ear--static">
              <span className="bugle-ear-kicker">Pressroom Sabotage:</span>
              <span className="bugle-ear-title">THAT DEV from Vadodara IS A MENACE!</span>
              <span className="bugle-ear-footer">Suspect Still Coding: PAGE 404</span>
            </div>
            <div className="bugle-ear bugle-ear--static">
              <span className="bugle-ear-kicker">Missing Dispatch:</span>
              <span className="bugle-ear-title">Local Dev Hacked into Heavily Secured Premises</span>
              <span className="bugle-ear-footer">Jameson Demands Answers</span>
            </div>
          </div>

          <div className="edition-line folio bugle-dateline">
            <span>ERROR EDITION · PAGE 404</span>
            <span>CORRUPTED DISPATCH</span>
          </div>

          <BugleBanner />
        </header>

        <section
          id="front-content"
          className="bugle-front bugle-not-found-front max-shell"
          aria-labelledby="front-title"
          tabIndex={-1}
        >
          <div className="bugle-front-columns">
            <div className="bugle-left-col">
              <p className="bugle-kicker">STOP THE PRESSES · FILE HAS GONE MISSING</p>
              <h1 id="front-title" className="bugle-name-headline">
                <span className="headline-line">
                  <span>ERROR 404</span>
                </span>
              </h1>

              <div className="bugle-split-story">
                <p className="bugle-menace-line">
                  <span className="headline-line">
                    <span>MENACE</span>
                  </span>
                  <span className="headline-line">
                    <span>STRIKES</span>
                  </span>
                  <span className="headline-line">
                    <span>AGAIN??</span>
                  </span>
                </p>

                <p className="bugle-sub-headline">
                  <span className="headline-line">
                    <span>THAT</span>
                  </span>
                  <span className="headline-line">
                    <span>LOCAL</span>
                  </span>
                  <span className="headline-line">
                    <span>CODER</span>
                  </span>
                  <span className="headline-line">
                    <span>VANISHED!</span>
                  </span>
                </p>
              </div>

              <div className="bugle-action-strip bugle-not-found-action">
                {/* Full navigation to `/` so the pre-hydration intro script runs cleanly without client-rendering <script>. */}
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/" className="bugle-action-btn">
                  &larr; RETURN TO FRONT PAGE
                </a>
              </div>

              <div className="bugle-black-box">
                <p>
                  Get me pictures of Spider-Man and find out who pulled
                  this URL off the printing press!<br></br>
                  Else, I&rsquo;m gonna put some dirt in your eyes.
                </p>
              </div>
            </div>

            <figure className="front-portrait bugle-photo-col">
              <div className="photo bugle-portrait bugle-jonah-photo">
                <Image
                  src="/images/hero/jonah.png"
                  alt="J. Jonah Jameson pointing angrily at his Daily Bugle desk"
                  width={2496}
                  height={1664}
                  sizes="(max-width: 650px) 92vw, 54vw"
                  priority
                />
              </div>
            </figure>
          </div>

          <p className="bugle-bottom-bar">
            CODE-SLINGER AT LARGE?? THAT MASKED DEVELOPER SABOTAGED THE ARCHIVES.
          </p>

          <p className="bugle-tagline bugle-tagline--bottom">
            Page Not Found
          </p>
        </section>
      </div>
    </main>
  );
}
