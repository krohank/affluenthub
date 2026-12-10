'use client';
/* Page markup for every route. All values ({v.*}) come from Site.renderVals() in Site.jsx. */
import React from 'react';
import { css as $css, s as $s } from '../lib/rt';
import WaIcon from './WaIcon';

export default function View({ v }) {
  return (
    <div className={$s(v?.rootCls)} style={$css(`--vh: ${$s(v?.vhpx)};`)} ref={v?.rf?.root}>
      {" "}
      <a className={"skip"} href={"/"} data-go={"main"}>
        {"Skip to content"}
      </a>
      {" "}
      <svg width={"0"} height={"0"} style={$css("position:absolute")} aria-hidden={"true"}>
        {" "}
        <defs>
          {" "}
          <symbol id={"leaf-broad"} viewBox={"0 0 200 420"}>
            <path d={"M100 0C168 58 196 168 176 268C160 344 124 392 102 420L98 420C76 392 40 344 24 268C4 168 32 58 100 0Z"} />
            <path d={"M99 420L101 420L101 30L99 30Z"} fill={"#0b120c"} />
            <path d={"M100 120 40 80M100 170 30 132M100 220 26 190M100 270 34 246M100 320 50 304M100 120 160 80M100 170 170 132M100 220 174 190M100 270 166 246M100 320 150 304"} stroke={"#0b120c"} strokeWidth={"2"} fill={"none"} />
          </symbol>
          {" "}
          <symbol id={"fern"} viewBox={"0 0 220 460"}>
            <path d={$s(v?.fernPath)} />
          </symbol>
          {" "}
          <symbol id={"leaf-blades"} viewBox={"0 0 300 420"}>
            <path d={"M150 420C120 300 60 180 10 120C80 170 130 250 156 340C160 240 140 120 110 20C170 110 190 230 172 350C200 260 240 190 290 150C250 230 200 320 168 420Z"} />
          </symbol>
          {" "}
          <symbol id={"wild-leaf"} viewBox={"0 0 24 24"}>
            <path d={"M20 3C10 3 4 8 4 15c0 2 .5 3.6 1.4 5L4 21.5 5.2 22.7l1.6-1.5C8.2 22 9.8 22.5 12 22.5 19 22.5 21 13 20 3ZM8.4 18.8C10 15 12.6 11.6 16 9c-2.6 3-4.6 6.3-6 10.2-.6-.1-1.1-.2-1.6-.4Z"} />
          </symbol>
          {" "}
        </defs>
        {" "}
      </svg>
      {" "}
      <canvas className={"dust"} ref={v?.rf?.dust} aria-hidden={"true"} />
      {" "}
      <div className={"veil"} ref={v?.rf?.veil} aria-hidden={"true"} />
      {" "}
      <header className={"nav"} ref={v?.rf?.nav}>
        {" "}
        <a className={"brand"} href={"/"} aria-label={"Affluent Hub home"}>
          {" "}
          <svg viewBox={"0 0 377 363"} aria-hidden={"true"}>
            <path d={"M2 363 136 0h83v363h-51V51L50 363Z M320 0h55v363h-55Z M79 155h296v51H60Z"} />
          </svg>
          {" "}
          <span>
            {"Affluent Hub"}
          </span>
          {" "}
        </a>
        {" "}
        <nav className={"nav-links"} aria-label={"Main"}>
          {" "}
          {(v?.navItems || []).map((n, $index) => (
            <React.Fragment key={$index}>
              <a href={$s(n?.href)} className={$s(n?.cls)} aria-current={$s(n?.cur)}>
                {`${$s(n?.t)}`}
              </a>
            </React.Fragment>
          ))}
          {" "}
        </nav>
        {" "}
        <div className={"nav-r"}>
          {" "}
          <button className={$s(v?.sndCls)} type={"button"} onClick={v?.toggleSound} aria-pressed={$s(v?.sndPressed)} aria-label={$s(v?.sndLabel)}>
            <span className={"bars"} aria-hidden={"true"}>
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className={"snd-t"}>
              {`${$s(v?.sndText)}`}
            </span>
          </button>
          {" "}
          {" "}
          <button className={"menu-btn"} type={"button"} onClick={v?.toggleMenu} aria-label={$s(v?.menuLabel)} aria-expanded={$s(v?.menuExp)} aria-controls={"jg-menu"}>
            {" "}
            {v?.menuOpen ? (
              <>
                <svg width={"18"} height={"18"} viewBox={"0 0 18 18"} aria-hidden={"true"}>
                  <path d={"M3 3l12 12M15 3L3 15"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                </svg>
              </>
            ) : null}
            {" "}
            {v?.menuClosed ? (
              <>
                <svg width={"18"} height={"18"} viewBox={"0 0 18 18"} aria-hidden={"true"}>
                  <path d={"M2 5h14M2 9h14M2 13h14"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} />
                </svg>
              </>
            ) : null}
            {" "}
          </button>
          {" "}
        </div>
        {" "}
      </header>
      {" "}
      <div className={$s(v?.menuCls)} id={"jg-menu"} data-lenis-prevent={""}>
        {" "}
        {v?.menuOpen ? (
          <>
            {" "}
            {(v?.navItems || []).map((n, $index) => (
              <React.Fragment key={$index}>
                <a href={$s(n?.href)} className={$s(n?.cls)}>
                  {`${$s(n?.t)}`}
                </a>
              </React.Fragment>
            ))}
            {" "}
            {" "}
          </>
        ) : null}
        {" "}
      </div>
      {" "}
      {v?.isHome ? (
        <>
          {" "}
          <nav className={"trail"} ref={v?.rf?.trail} aria-label={"Jungle journey"}>
            {" "}
            {(v?.trail || []).map((t, $index) => (
              <React.Fragment key={$index}>
                <a href={"/"} data-go={$s(t?.id)} aria-label={$s(t?.t)}>
                  <span>
                    {`${$s(t?.t)}`}
                  </span>
                </a>
              </React.Fragment>
            ))}
            {" "}
          </nav>
          {" "}
        </>
      ) : null}
      {" "}
      <main id={"main"}>
        {" "}
        {" "}
        {v?.isHome ? (
          <>
            {" "}
            {v?.mono ? (
              <section className={"mono"} ref={v?.rf?.mono} id={"intro"} aria-label={"Introduction"}>
                <div className={"mono-pin"}>
                  <canvas className={"mono-cv"} ref={v?.rf?.monoCv} aria-hidden={"true"} />
                  <div className={"mono-shade"} aria-hidden={"true"} />
                  <div className={"mono-copy"}>
                    <p className={"mono-line serif"}>{"Digital marketing, delivered."}</p>
                    <p className={"mono-sub"}>{"Strategy · Creative · Performance · AI automation"}</p>
                  </div>
                  <div className={"mono-cue"} aria-hidden={"true"}>
                    <span>{"Scroll to enter the jungle"}</span>
                    <i />
                  </div>
                  <a className={"wood-btn sm alt mono-skip"} href={"/"} data-go={"top"}>{"Skip intro"}</a>
                  <div className={"mono-dark"} aria-hidden={"true"} />
                </div>
              </section>
            ) : null}
            {" "}
            <section className={$s(v?.heroCls)} ref={v?.rf?.hero} data-trail={"0"} id={"top"}>
              {" "}
              {v?.storyMode ? (
                <>
                  <span className={"hero-anchor"} id={"welcome"} data-trail={"1"} aria-hidden={"true"} />
                </>
              ) : null}
              {" "}
              <div className={"hero-pin"}>
                {" "}
                <div className={"hero-media"} aria-hidden={"true"}>
                  {" "}
                  <picture>
                    <source media={$s(v?.heroMedia)} srcSet={$s(v?.heroPosterM)} />
                    <img className={"hero-poster"} src={$s(v?.heroPoster)} alt={""} />
                  </picture>
                  {" "}
                  <video className={"hero-vid"} ref={v?.rf?.heroVid} playsInline preload={"auto"} data-src-lg={$s(v?.A?.lionVid)} data-src-sm={$s(v?.A?.lionVidM)} data-scrub-lg={$s(v?.A?.s_lion)} data-scrub-sm={$s(v?.A?.s_lionM)} />
                  {" "}
                  <canvas className={"seq"} ref={v?.rf?.heroSeq} />
                  {" "}
                  <div className={"shafts"} />
                  {" "}
                  <div className={"mist"} />
                  {" "}
                  <div className={"hero-shade"} />
                  {" "}
                </div>
                {" "}
                <div className={"grain"} aria-hidden={"true"} />
                {" "}
                <div className={"lbox"} aria-hidden={"true"}>
                  <i />
                  <i />
                </div>
                {" "}
                <div className={"hero-copy"}>
                  {" "}
                  <p className={"lbl kick"}>
                    {"Mumbai · India and the Gulf"}
                  </p>
                  {" "}
                  <h1 className={"h1"}>
                    <span className={"h1a"}>
                      {(v?.heroWords || []).map((w, $index) => (
                        <React.Fragment key={$index}>
                          <span className={"w"}>
                            <i style={$css(`--i: ${$s(w?.i)};`)}>
                              {`${$s(w?.t)}`}
                            </i>
                          </span>
                          {w?.br ? <>{" "}<br /></> : " "}
                        </React.Fragment>
                      ))}
                    </span>
                    <span className={"h1b"}>
                      {"Strategy · Creative · Performance · AI automation"}
                    </span>
                  </h1>
                  {" "}
                  <p className={"hero-sub"}>
                    {"Google, Meta and LinkedIn campaigns run by senior strategists, with every lead called within the hour by our own team. Live dashboards, no bots, no black boxes."}
                  </p>
                  {" "}
                  <div className={"ctas"}>
                    <a className={"wood-btn mag"} href={"/"} data-go={"welcome"}>
                      {"Explore our world"}
                    </a>
                    <a className={"wood-btn alt mag"} href={"/"} data-go={"film"}>
                      {"Discover what we do"}
                    </a>
                  </div>
                  {" "}
                </div>
                {" "}
                <ul className={"proof"} aria-label={"Results so far"}>
                  {" "}
                  {(v?.proof || []).map((p, $index) => (
                    <React.Fragment key={$index}>
                      <li>
                        <b>
                          {`${$s(p?.v)}`}
                        </b>
                        <span>
                          {`${$s(p?.t)}`}
                        </span>
                      </li>
                    </React.Fragment>
                  ))}
                  {" "}
                </ul>
                {" "}
                <a className={"scroll-cue"} href={"/"} data-go={"welcome"}>
                  <b className={"cue-story"}>
                    {"Scroll to walk with the lion"}
                  </b>
                  <b className={"cue-plain"}>
                    {"Walk deeper"}
                  </b>
                  <span />
                </a>
                {" "}
                {v?.storyMode ? (
                  <>
                    {" "}
                    <div className={"say"} ref={v?.rf?.say}>
                      {" "}
                      <p className={"lbl say-lbl"}>
                        {"The lion · Guardian of the jungle"}
                      </p>
                      {" "}
                      {(v?.lionLines || []).map((l, $index) => (
                        <React.Fragment key={$index}>
                          <p className={"sl"} data-i={$s(l?.i)}>
                            {`${$s(l?.t)}`}
                          </p>
                        </React.Fragment>
                      ))}
                      {" "}
                    </div>
                    {" "}
                    {v?.hasCub ? (
                      <>
                        {" "}
                        <aside className={"cub"} ref={v?.rf?.cub} aria-label={"A message from the wild"}>
                          {" "}
                          <div className={"cub-art"} ref={v?.rf?.cubArt} aria-hidden={"true"} style={$css(`background-image: url('${$s(v?.A?.cubSheet)}'); --cbs: ${$s(v?.cubBs)}; --car: ${$s(v?.cubAr)};`)} />
                          {" "}
                          <div className={"cub-note"}>
                            <p className={"cub-lbl"}>
                              <svg aria-hidden={"true"}>
                                <use href={"#wild-leaf"} />
                              </svg>
                              {"A message from the wild · The cub"}
                            </p>
                            <p className={"cub-q"}>
                              {"“Please save our forest. I’m still growing up here.”"}
                            </p>
                          </div>
                          {" "}
                        </aside>
                        {" "}
                      </>
                    ) : null}
                    {" "}
                    <div className={"hero-rail"} aria-hidden={"true"}>
                      <i ref={v?.rf?.heroRail} />
                    </div>
                    {" "}
                  </>
                ) : null}
                {" "}
              </div>
              {" "}
            </section>
            {" "}
            <section className={"trust"} aria-label={"Some of the brands we work with"}>
              {" "}
              <div className={"wrap trust-head"}>
                <p className={"lbl"}>
                  {"Trusted by 150+ brands across India and the Gulf"}
                </p>
              </div>
              {" "}
              <div className={"marq"}>
                <div className={"marq-row"} ref={v?.rf?.marq1}>
                  {(v?.logos1 || []).map((lg, $index) => (
                    <React.Fragment key={$index}>
                      <img src={$s(lg?.src)} alt={$s(lg?.alt)} loading={"lazy"} decoding={"async"} style={$css(`--lh: ${$s(lg?.h)};`)} />
                    </React.Fragment>
                  ))}
                </div>
              </div>
              {" "}
              <div className={"marq"}>
                <div className={"marq-row"} ref={v?.rf?.marq2}>
                  {(v?.logos2 || []).map((lg, $index) => (
                    <React.Fragment key={$index}>
                      <img src={$s(lg?.src)} alt={$s(lg?.alt)} loading={"lazy"} decoding={"async"} style={$css(`--lh: ${$s(lg?.h)};`)} />
                    </React.Fragment>
                  ))}
                </div>
              </div>
              {" "}
            </section>
            {" "}
            {v?.speakMode ? (
              <>
                {" "}
                <section className={"speak"} ref={v?.rf?.speak} id={"welcome"} data-trail={"1"} aria-labelledby={"speak-h"}>
                  {" "}
                  <div className={"speak-pin"}>
                    {" "}
                    <div className={"speak-media"} aria-hidden={"true"}>
                      <img src={$s(v?.A?.portrait)} srcSet={`${$s(v?.A?.portraitM)} 900w, ${$s(v?.A?.portrait)} 1920w`} sizes={"(max-width: 860px) 100vw, 60vw"} alt={""} loading={"lazy"} decoding={"async"} />
                      <canvas className={"lv"} ref={v?.rf?.speakGl} />
                      <div className={"grain"} />
                    </div>
                    {" "}
                    <div className={"speak-copy"}>
                      {" "}
                      <p className={"lbl"} id={"speak-h"}>
                        {"The lion · Guardian of the jungle"}
                      </p>
                      {" "}
                      <div className={"dialog"}>
                        {" "}
                        {(v?.lionLines || []).map((l, $index) => (
                          <React.Fragment key={$index}>
                            <p className={$s(l?.cls)} data-i={$s(l?.i)}>
                              {`${$s(l?.t)}`}
                            </p>
                          </React.Fragment>
                        ))}
                        {" "}
                      </div>
                      {" "}
                      <div className={"duo"}>
                        {" "}
                        <div>
                          <p className={"lbl"}>
                            {"Brand and growth strategy"}
                          </p>
                          <p className={"duo-q"}>
                            {"Real growth is never accidental. It takes vision, intelligence, and the courage to lead."}
                          </p>
                        </div>
                        {" "}
                        <div>
                          <p className={"wild-lbl"}>
                            <svg aria-hidden={"true"}>
                              <use href={"#wild-leaf"} />
                            </svg>
                            {"A message from the wild"}
                          </p>
                          <p className={"wild-q"}>
                            {"“Protect the trees that protect us all.”"}
                          </p>
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </section>
                {" "}
              </>
            ) : null}
            {" "}
            <section className={"philo prl"} id={"philosophy"} data-trail={"2"}>
              {" "}
              <div className={"philo-media"} aria-hidden={"true"}>
                {" "}
                <img src={$s(v?.A?.valley)} srcSet={`${$s(v?.A?.valleyM)} 900w, ${$s(v?.A?.valley)} 1920w`} sizes={"100vw"} alt={""} loading={"lazy"} decoding={"async"} />
                {" "}
                <video ref={v?.rf?.philoVid} loop playsInline preload={"none"} data-src={$s(v?.A?.valleyVid)} />
                {" "}
                <canvas className={"seq"} ref={v?.rf?.philoSeq} />
                {" "}
                <div className={"mist"} />
                {" "}
                <div className={"grain"} />
                {" "}
              </div>
              {" "}
              <div className={"philo-in"}>
                {" "}
                <p className={"lbl rv"}>
                  {"The jungle’s philosophy"}
                </p>
                {" "}
                <h2 className={"philo-h"}>
                  <span className={"ph1 rv"}>
                    {"Nothing thrives alone."}
                  </span>
                  <span className={"ph2 rv"} style={$css("--d: .25s;")}>
                    {"Not a forest."}
                  </span>
                  <span className={"ph2 rv"} style={$css("--d: .45s;")}>
                    {"Not a community."}
                  </span>
                  <span className={"ph2 rv"} style={$css("--d: .65s;")}>
                    {"Not a business."}
                  </span>
                </h2>
                {" "}
                <p className={"rv"} style={$css("--d: .85s;")}>
                  {"A forest works because every part of it does its job. Growth works the same way: strategy, creative, media, automation and data, all feeding one living system."}
                </p>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
            {v?.filmMode ? (
              <>
                {" "}
                <section className={"film"} ref={v?.rf?.film} id={"film"} data-trail={"3"} aria-labelledby={"film-h"}>
                  {" "}
                  <div className={"film-pin"}>
                    {" "}
                    <div className={"film-media"} aria-hidden={"true"}>
                      {" "}
                      <img className={"film-plate"} src={$s(v?.filmPlate)} alt={""} decoding={"async"} />
                      {" "}
                      {(v?.beasts || []).map((b, $index) => (
                        <React.Fragment key={$index}>
                          {" "}
                          {b?.hasVid ? (
                            <>
                              <video className={"fv"} data-k={$s(b?.k)} playsInline preload={"none"} data-src={$s(b?.vid)} style={$css(`--ox: ${$s(b?.ox)};`)} />
                            </>
                          ) : null}
                          {" "}
                          {b?.noVid ? (
                            <>
                              <img className={"fv fi"} data-k={$s(b?.k)} src={$s(b?.still)} srcSet={`${$s(b?.stillM)} 900w, ${$s(b?.still)} 1920w`} sizes={"100vw"} alt={""} loading={"lazy"} decoding={"async"} style={$css(`--ox: ${$s(b?.ox)}; --ax: ${$s(b?.ax)}; --ay: ${$s(b?.ay)};`)} />
                            </>
                          ) : null}
                          {" "}
                        </React.Fragment>
                      ))}
                      {" "}
                      <canvas className={"lv"} ref={v?.rf?.filmGl} />
                      {" "}
                      <canvas className={"seq film-seq"} ref={v?.rf?.filmSeq} />
                      {" "}
                      {(v?.kids || []).map((kd, $index) => (
                        <React.Fragment key={$index}>
                          <div className={`kid kid-${$s(kd?.key)}`}>
                            <img src={$s(kd?.src)} alt={""} width={$s(kd?.w)} height={$s(kd?.h)} loading={"lazy"} decoding={"async"} />
                          </div>
                        </React.Fragment>
                      ))}
                      {" "}
                      <div className={"film-sweep"} />
                      {" "}
                      <div className={"film-grade"} />
                      {" "}
                      <div className={"mist"} />
                      {" "}
                    </div>
                    {" "}
                    <div className={"grain"} aria-hidden={"true"} />
                    {" "}
                    <div className={"lbox"} aria-hidden={"true"}>
                      <i />
                      <i />
                    </div>
                    {" "}
                    <div className={"film-intro"}>
                      {" "}
                      <p className={"lbl"}>
                        {"The pack"}
                      </p>
                      {" "}
                      <h2 className={"film-h"} id={"film-h"}>
                        {"Ten specialists."}<br /><em>{"One growth team."}</em>
                      </h2>
                      {" "}
                      <p>
                        {"Strategy, ads, AI, creative, SEO and more, each led by its own expert. Scroll, and they step out one by one."}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <ul className={"pack"} aria-label={"Our ten specialists"}>
                      {(v?.beasts || []).map((b, $index) => (
                        <li key={$index} className={"pk"} style={$css(`--n: ${$s(b?.pi)}; --fx: ${$s(b?.pkx)};`)}>
                          <a href={$s(b?.href)}>
                            <img src={$s(b?.gridImg)} alt={""} loading={"lazy"} decoding={"async"} />
                            <span className={"pk-no"}>{`${String((b?.pi || 0) + 1).padStart(2, '0')}`}</span>
                            <span className={"pk-t"}>
                              <b>{`${$s(b?.animal)}`}</b>
                              <span>{`${$s(b?.short)}`}</span>
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                    {" "}
                    <div className={"caps"}>
                      {" "}
                      {(v?.beasts || []).map((b, $index) => (
                        <React.Fragment key={$index}>
                          {" "}
                          <article className={$s(b?.capCls)} data-k={$s(b?.k)} aria-labelledby={`cap-${$s(b?.k)}`}>
                            {" "}
                            <p className={"cap-n"}>
                              <span>
                                {`Chapter ${$s(b?.n)}`}
                              </span>
                              <i />
                              <span>
                                {`${$s(b?.animal)}`}
                              </span>
                            </p>
                            {" "}
                            <h3 className={"cap-h"} id={`cap-${$s(b?.k)}`}>
                              {`${$s(b?.service)}`}
                            </h3>
                            {" "}
                            <p className={"cap-p"}>
                              {`${$s(b?.msg)}`}
                            </p>
                            {" "}
                            <p className={"cap-proof"}>
                              <b>
                                {`${$s(b?.proofH)}`}
                              </b>
                              {`${$s(b?.proofT)}`}
                            </p>
                            {" "}
                            <ul className={"chips"}>
                              {(b?.chips || []).map((li, $index) => (
                                <React.Fragment key={$index}>
                                  <li>
                                    {`${$s(li)}`}
                                  </li>
                                </React.Fragment>
                              ))}
                            </ul>
                            {" "}
                            <div className={"cap-links"}>
                              <a className={"wood-btn sm"} href={$s(b?.href)}>
                                {`${$s(b?.cta)} `}<svg className={"arr"} width={"14"} height={"14"} viewBox={"0 0 14 14"} aria-hidden={"true"}><path d={"M1 7h12M8 2l5 5-5 5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"} /></svg></a>
                              <a className={"wood-btn sm alt"} href={$s(b?.contactHref)} aria-label={`Contact us about ${$s(b?.short)}`}>
  {"Contact us"}
</a>
                            </div>
                            {" "}
                            <p className={"cap-wild-m"}>
                              <svg aria-hidden={"true"}>
                                <use href={"#wild-leaf"} />
                              </svg>
                              {`“${$s(b?.wildShort)}”`}
                            </p>
                            {" "}
                          </article>
                          {" "}
                        </React.Fragment>
                      ))}
                      {" "}
                      {(v?.beasts || []).map((b, $index) => (
                        <React.Fragment key={$index}>
                          {" "}
                          <aside className={$s(b?.wildCls)} data-k={$s(b?.k)}>
                            <p className={"wild-lbl"}>
                              <svg aria-hidden={"true"}>
                                <use href={"#wild-leaf"} />
                              </svg>
                              {`A message from the wild · ${$s(b?.animal)}`}
                            </p>
                            <p className={"wild-q"}>
                              {`“${$s(b?.wildShort)}”`}
                            </p>
                          </aside>
                          {" "}
                        </React.Fragment>
                      ))}
                      {" "}
                    </div>
                    {" "}
                    <div className={"rail"} ref={v?.rf?.rail}>
                      {" "}
                      <span className={"rail-c"}>
                        <b ref={v?.rf?.railN}>
                          {"01"}
                        </b>
                        {" / 10"}
                      </span>
                      {" "}
                      <span className={"rail-name"} ref={v?.rf?.railName} />
                      {" "}
                      <span className={"rail-bar"}>
                        <i ref={v?.rf?.railFill} />
                      </span>
                      {" "}
                      <span className={"rail-dots"}>
                        {(v?.beasts || []).map((b, $index) => (
                          <React.Fragment key={$index}>
                            <a href={"/"} data-beat={$s(b?.k)} aria-label={`Go to ${$s(b?.service)}`} />
                          </React.Fragment>
                        ))}
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </section>
                {" "}
              </>
            ) : null}
            {" "}
            {v?.gridMode ? (
              <>
                {" "}
                <section className={"film-grid"} id={"film"} data-trail={"3"} aria-labelledby={"film-hg"}>
                  {" "}
                  <div className={"wrap"}>
                    {" "}
                    <p className={"lbl"}>
                      {"Meet the specialists"}
                    </p>
                    {" "}
                    <h2 className={"film-h"} id={"film-hg"}>
                      {"Ten specialists. One growth team."}
                    </h2>
                    {" "}
                    <div className={"fg"}>
                      {" "}
                      {(v?.beasts || []).map((b, $index) => (
                        <React.Fragment key={$index}>
                          {" "}
                          <article className={"fg-card"}>
                            {" "}
                            <div className={"fg-media"}>
                              <img src={$s(b?.gridImg)} alt={$s(b?.alt)} loading={"lazy"} decoding={"async"} style={$css(`object-position: ${$s(b?.ox)} 50%;`)} />
                              {b?.kid ? (
                                <>
                                  <div className={`kid-still kid-${$s(b?.key)}`}>
                                    <img src={$s(b?.kid)} alt={$s(b?.kidAlt)} loading={"lazy"} decoding={"async"} />
                                  </div>
                                </>
                              ) : null}
                            </div>
                            {" "}
                            <div className={"fg-body"}>
                              <p className={"cap-n"}>
                                <span>
                                  {`Chapter ${$s(b?.n)}`}
                                </span>
                                <i />
                                <span>
                                  {`${$s(b?.animal)}`}
                                </span>
                              </p>
                              <h3>
                                {`${$s(b?.service)}`}
                              </h3>
                              <p>
                                {`${$s(b?.msg)}`}
                              </p>
                              <p className={"cap-proof"}>
                                <b>
                                  {`${$s(b?.proofH)}`}
                                </b>
                                {`${$s(b?.proofT)}`}
                              </p>
                              <p className={"fg-wild"}>
                                <span className={"wild-lbl"}>
                                  <svg aria-hidden={"true"}>
                                    <use href={"#wild-leaf"} />
                                  </svg>
                                  {"A message from the wild"}
                                </span>
                                {`“${$s(b?.wildShort)}”`}
                              </p>
                              <div className={"cap-links"}>
                                <a className={"wood-btn sm"} href={$s(b?.href)}>
                                  {`${$s(b?.cta)}`}<svg className={"arr"} width={"14"} height={"14"} viewBox={"0 0 14 14"} aria-hidden={"true"}><path d={"M1 7h12M8 2l5 5-5 5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"} /></svg></a>
                                <a className={"wood-btn sm alt"} href={$s(b?.contactHref)} aria-label={`Contact us about ${$s(b?.short)}`}>
  {"Contact us"}
</a>
                              </div>
                            </div>
                            {" "}
                          </article>
                          {" "}
                        </React.Fragment>
                      ))}
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </section>
                {" "}
              </>
            ) : null}
            {" "}
            <section className={"eco"} ref={v?.rf?.eco} id={"approach"} data-trail={"4"}>
              {" "}
              <div className={"wrap"}>
                {" "}
                <div className={"eco-head"}>
                  {" "}
                  <div>
                    <p className={"lbl rv"}>
                      {"Our approach to growth"}
                    </p>
                    <h2 className={"eco-h rv"}>
                      {"Different forces. One growth ecosystem."}
                    </h2>
                  </div>
                  {" "}
                  <p className={"rv"}>
                    {"Most agencies sell you one stream: ads, or SEO, or a website. We run them as one system, so strategy shapes the creative, the creative feeds the campaigns, the campaigns feed the automation, and the data tells everyone what to do next."}
                  </p>
                  {" "}
                </div>
                {" "}
                <svg className={"eco-svg"} viewBox={"0 0 1200 560"} role={"img"} aria-label={"Six streams, strategy, creative, advertising, automation, analytics and conversion, flowing into one pool labelled growth"}>
                  {" "}
                  {(v?.streams || []).map((s, $index) => (
                    <React.Fragment key={$index}>
                      {" "}
                      <path className={"st"} d={$s(s?.d)} stroke={$s(s?.c)} opacity={".35"} />
                      {" "}
                      <path className={"flow"} d={$s(s?.d)} style={$css(`animation-delay: ${$s(s?.dl)};`)} />
                      {" "}
                      <text x={$s(s?.x)} y={"34"} textAnchor={"middle"}>
                        {`${$s(s?.t)}`}
                      </text>
                      {" "}
                      <text className={"sub"} x={$s(s?.x)} y={"56"} textAnchor={"middle"}>
                        {`${$s(s?.sub)}`}
                      </text>
                      {" "}
                    </React.Fragment>
                  ))}
                  {" "}
                  <ellipse className={"pool"} cx={"600"} cy={"480"} rx={"210"} ry={"46"} fill={"rgba(201,164,92,.08)"} stroke={"rgba(201,164,92,.5)"} />
                  {" "}
                  <text className={"pool-t"} x={"600"} y={"490"} textAnchor={"middle"}>
                    {"Growth"}
                  </text>
                  {" "}
                </svg>
                {" "}
                <ol className={"eco-m"}>
                  {" "}
                  {(v?.streams || []).map((s, $index) => (
                    <React.Fragment key={$index}>
                      <li style={$css(`--c: ${$s(s?.c)};`)}>
                        <b>
                          {`${$s(s?.t)}`}
                        </b>
                        <span>
                          {`${$s(s?.sub)}`}
                        </span>
                      </li>
                    </React.Fragment>
                  ))}
                  {" "}
                  <li className={"eco-pool"}>
                    {"One growth system"}
                  </li>
                  {" "}
                </ol>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
            <section className={"res"} id={"results"} data-trail={"5"}>
              {" "}
              <div className={"res-bg"} aria-hidden={"true"}>
                <img src={$s(v?.A?.clearingM)} alt={""} loading={"lazy"} decoding={"async"} />
              </div>
              {" "}
              <div className={"wrap"}>
                {" "}
                <p className={"lbl rv"}>
                  {"Case studies and results"}
                </p>
                {" "}
                <h2 className={"res-h rv"}>
                  {"Results from the clearing."}
                </h2>
                {" "}
                <p className={"res-p rv"}>
                  {"Real clients, real campaigns. Where a number is shown, it is verified. Where it isn’t yet, we say so."}
                </p>
                {" "}
                <div className={"stats"}>
                  {" "}
                  {(v?.stats || []).map((s, $index) => (
                    <React.Fragment key={$index}>
                      <div className={"stat rv"} style={$css(`--d: ${$s(s?.d)};`)}>
                        <b>
                          <span className={"cnt"} data-to={$s(s?.to)} data-pre={$s(s?.pre)}>
                            {`${$s(s?.v)}`}
                          </span>
                          <small>
                            {`${$s(s?.u)}`}
                          </small>
                        </b>
                        <span>
                          {`${$s(s?.t)}`}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                <div className={"cases"}>
                  {" "}
                  {(v?.casesTop || []).map((c, $index) => (
                    <React.Fragment key={$index}>
                      {" "}
                      <article className={"case rv"} style={$css(`--d: ${$s(c?.d)};`)}>
                        {" "}
                        <div className={"case-top"}>
                          <span className={"tag"}>
                            {`${$s(c?.ind)}`}
                          </span>
                        </div>
                        {" "}
                        <h3>
                          {`${$s(c?.client)}`}
                        </h3>
                        {" "}
                        <dl>
                          <div>
                            <dt>
                              {"Challenge"}
                            </dt>
                            <dd>
                              {`${$s(c?.challenge)}`}
                            </dd>
                          </div>
                          <div>
                            <dt>
                              {"Strategy"}
                            </dt>
                            <dd>
                              {`${$s(c?.strategy)}`}
                            </dd>
                          </div>
                        </dl>
                        {" "}
                        <div className={"metric"}>
                          {" "}
                          {c?.hasMetric ? (
                            <>
                              <b>
                                {`${$s(c?.metric)}`}
                              </b>
                              <span>
                                {`${$s(c?.metricT)}`}
                              </span>
                            </>
                          ) : null}
                          {" "}
                          {c?.noMetric ? (
                            <>
                              <span className={"ph"}>
                                {"Verified metric to be added"}
                              </span>
                            </>
                          ) : null}
                          {" "}
                        </div>
                        {" "}
                      </article>
                      {" "}
                    </React.Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                <div className={"res-more rv"}>
                  <a className={"wood-btn"} href={"/work/"}>{"See every case study"}<svg className={"arr"} width={"14"} height={"14"} viewBox={"0 0 14 14"} aria-hidden={"true"}><path d={"M1 7h12M8 2l5 5-5 5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"} /></svg></a>
                </div>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
            <section className={"why"} id={"why"} data-trail={"6"}>
              {" "}
              <div className={"wrap"}>
                {" "}
                <div className={"why-head"}>
                  {" "}
                  <div>
                    <p className={"lbl rv"}>
                      {"Why Affluent Hub"}
                    </p>
                    <h2 className={"why-h rv"}>
                      {"Intelligence behind every move."}
                    </h2>
                  </div>
                  {" "}
                  <p className={"rv"}>
                    {"The lion leads, but the jungle only works because every specialist is good at its job. Here is what that means when you hire us."}
                  </p>
                  {" "}
                </div>
                {" "}
                <ol className={"why-list"}>
                  {" "}
                  {(v?.why || []).map((w, $index) => (
                    <React.Fragment key={$index}>
                      <li className={"rv"} style={$css(`--d: ${$s(w?.d)};`)}>
                        <span className={"why-n"}>
                          {`${$s(w?.n)} · ${$s(w?.animal)}`}
                        </span>
                        <h3>
                          {`${$s(w?.t)}`}
                        </h3>
                        <p>
                          {`${$s(w?.p)}`}
                        </p>
                      </li>
                    </React.Fragment>
                  ))}
                  {" "}
                </ol>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
            <section className={"cons"} ref={v?.rf?.cons} id={"conservation"} data-trail={"7"}>
              {" "}
              <div className={"cons-pin"}>
                {" "}
                <img className={"cons-a"} src={$s(v?.A?.felled)} srcSet={`${$s(v?.A?.felledM)} 900w, ${$s(v?.A?.felled)} 1920w`} sizes={"100vw"} alt={"A patch of forest with tree stumps where trees have been cut down"} loading={"lazy"} decoding={"async"} />
                {" "}
                <img className={"cons-b"} src={$s(v?.A?.canopy)} srcSet={`${$s(v?.A?.canopyM)} 900w, ${$s(v?.A?.canopy)} 1920w`} sizes={"100vw"} alt={"A thriving rainforest canopy at golden hour"} loading={"lazy"} decoding={"async"} />
                {" "}
                <div className={"grain"} aria-hidden={"true"} />
                {" "}
                <div className={"cons-t cons-t1"}>
                  <p className={"lbl cons-lbl"}>
                    {"A message from the wild"}
                  </p>
                  <h2 className={"cons-h"}>
                    {"We share this planet."}
                    <br />
                    {"We share this future."}
                  </h2>
                </div>
                {" "}
                <div className={"cons-t cons-t2"}>
                  <h2 className={"cons-h"}>
                    {"Do not cut down the future. Protect the forests that protect us."}
                  </h2>
                  <a className={"wood-btn sm alt"} href={"https://www.wwfindia.org/"} target={"_blank"} rel={"noopener"}>{"Learn about forest and wildlife conservation"}<svg className={"arr"} width={"14"} height={"14"} viewBox={"0 0 14 14"} aria-hidden={"true"}><path d={"M1 7h12M8 2l5 5-5 5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.6"} strokeLinecap={"round"} strokeLinejoin={"round"} /></svg></a>
                  <p className={"cons-note"}>
                    {"Affluent Hub is a marketing agency, not a conservation charity. This is our way of using our voice."}
                  </p>
                </div>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
            <section className={"cta prl"} id={"contact-cta"} data-trail={"8"}>
              {" "}
              <div className={"cta-bg"} aria-hidden={"true"}>
                <img src={$s(v?.A?.clearing)} srcSet={`${$s(v?.A?.clearingM)} 900w, ${$s(v?.A?.clearing)} 1920w`} sizes={"100vw"} alt={""} loading={"lazy"} decoding={"async"} />
                <canvas className={"lv"} ref={v?.rf?.ctaGl} />
              </div>
              {" "}
              <div className={"grain"} aria-hidden={"true"} />
              {" "}
              <div className={"wrap"}>
                <div className={"cta-in"}>
                  {" "}
                  <p className={"lbl rv"}>
                    {"The lion returns"}
                  </p>
                  {" "}
                  <h2 className={"cta-h rv"}>
                    {"Ready to make your next move?"}
                  </h2>
                  {" "}
                  <p className={"rv"}>
                    {"Tell us where you want to grow. We’ll help you explore the strategy, creative, and intelligent systems that can move your business forward."}
                  </p>
                  {" "}
                  <div className={"ctas rv"}>
                    <a className={"wood-btn mag"} href={$s(v?.waLink)} target={"_blank"} rel={"noopener"}>
                      {"Book a strategy call"}
                    </a>
                  </div>
                  {" "}
                </div>
              </div>
              {" "}
            </section>
            {" "}
            <section className={"final"} ref={v?.rf?.final} id={"final"} data-trail={"9"}>
              {" "}
              <div className={"final-pin"}>
                {" "}
                <img src={$s(v?.A?.canopy)} srcSet={`${$s(v?.A?.canopyM)} 900w, ${$s(v?.A?.canopy)} 1920w`} sizes={"100vw"} alt={"An endless rainforest canopy stretching to the horizon at sunset"} loading={"lazy"} decoding={"async"} />
                {" "}
                <canvas className={"lv"} ref={v?.rf?.finalGl} aria-hidden={"true"} />
                {" "}
                <div className={"grain"} aria-hidden={"true"} />
                {" "}
                <div className={"final-in"}>
                  {" "}
                  <h2 className={"final-h"}>
                    {(v?.finalWords || []).map((w, $index) => (
                      <React.Fragment key={$index}>
                        <span className={"fw"} style={$css(`--i: ${$s(w?.i)};`)}>
                          {`${$s(w?.t)}`}
                        </span>
                        {" "}
                      </React.Fragment>
                    ))}
                  </h2>
                  {" "}
                  <p className={"final-sig"}>
                    {"Affluent Hub — Growth with intelligence. Creativity with purpose."}
                  </p>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
          </>
        ) : null}
        {" "}
        {" "}
        {v?.isServices ? (
          <>
            {" "}
            <section className={"phero prl"}>
              {" "}
              <div className={"phero-bg"}>
                <img src={$s(v?.A?.valley)} srcSet={`${$s(v?.A?.valleyM)} 900w, ${$s(v?.A?.valley)} 1920w`} sizes={"100vw"} alt={"A misty rainforest valley with a clear stream"} />
              </div>
              {" "}
              <div className={"wrap"}>
                <p className={"lbl"}>
                  {"Services"}
                </p>
                <h1>
                  {"Every force in the jungle has a role."}
                </h1>
                <p>
                  {"Ten specialists, one team. Pick the one you need, or let the lion bring them together into one growth system."}
                </p>
              </div>
              {" "}
            </section>
            {" "}
            <section className={"sec"} style={$css("padding-top: 40px;")}>
              {" "}
              <div className={"wrap"}>
                {" "}
                <div className={"dir"}>
                  {" "}
                  {(v?.services || []).map((a, $index) => (
                    <React.Fragment key={$index}>
                      <a href={"/"} data-go={$s(a?.sid)}>
                        <img src={$s(a?.imgM)} alt={""} loading={"lazy"} decoding={"async"} style={$css(`object-position: ${$s(a?.posTile)};`)} />
                        <span className={"dir-t"}>
                          <small>
                            {`${$s(a?.n)} · ${$s(a?.animal)}`}
                          </small>
                          <b>
                            {`${$s(a?.service)}`}
                          </b>
                        </span>
                      </a>
                    </React.Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
            <div>
              {" "}
              {(v?.services || []).map((a, $index) => (
                <React.Fragment key={$index}>
                  {" "}
                  <section className={"svc"} id={$s(a?.sid)}>
                    {" "}
                    <div className={"svc-media"}>
                      <img src={$s(a?.img)} srcSet={`${$s(a?.imgM)} 900w, ${$s(a?.img)} 1920w`} sizes={"(max-width: 860px) 100vw, 50vw"} alt={$s(a?.alt)} loading={"lazy"} decoding={"async"} style={$css(`object-position: ${$s(a?.posTile)};`)} />
                    </div>
                    {" "}
                    <div className={"svc-copy"}>
                      {" "}
                      <p className={"sc-lbl"}>
                        <b>
                          {`${$s(a?.n)}`}
                        </b>
                        <strong>
                          {`${$s(a?.animal)}`}
                        </strong>
                      </p>
                      {" "}
                      <h2>
                        {`${$s(a?.service)}`}
                      </h2>
                      {" "}
                      <p className={"svc-msg"}>
                        {`${$s(a?.msg)}`}
                      </p>
                      {" "}
                      <ul className={"svc-list"}>
                        {(a?.list || []).map((li, $index) => (
                          <React.Fragment key={$index}>
                            <li>
                              {`${$s(li)}`}
                            </li>
                          </React.Fragment>
                        ))}
                      </ul>
                      {" "}
                      <div className={"svc-wild"}>
                        <p className={"wild-lbl"}>
                          <svg aria-hidden={"true"}>
                            <use href={"#wild-leaf"} />
                          </svg>
                          {"A message from the wild"}
                        </p>
                        <p className={"wild-q"}>
                          {`“${$s(a?.wild)}”`}
                        </p>
                      </div>
                      {" "}
                      <div className={"cap-links svc-actions"}>
                        <a className={"wood-btn"} href={$s(a?.contactHref)}>
                          {`Talk to us about ${$s(a?.short)}`}
                        </a>
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </section>
                  {" "}
                </React.Fragment>
              ))}
              {" "}
            </div>
            {" "}
          </>
        ) : null}
        {" "}
        {" "}
        {v?.isWork ? (
          <>
            {" "}
            <section className={"phero prl"}>
              {" "}
              <div className={"phero-bg"}>
                <img src={$s(v?.A?.clearing)} srcSet={`${$s(v?.A?.clearingM)} 900w, ${$s(v?.A?.clearing)} 1920w`} sizes={"100vw"} alt={"A peaceful forest clearing beside a stream"} />
              </div>
              {" "}
              <div className={"wrap"}>
                <p className={"lbl"}>
                  {"Case studies"}
                </p>
                <h1>
                  {"Proof, not promises."}
                </h1>
                <p>
                  {"Client, challenge, strategy, execution and outcome for work we have run. Verified numbers only. Where a figure is still being confirmed, we mark it."}
                </p>
              </div>
              {" "}
            </section>
            {" "}
            <section className={"sec"} style={$css("padding-top: 40px;")}>
              {" "}
              <div className={"wrap"}>
                {" "}
                <div className={"stats"} style={$css("margin-top: 0;")}>
                  {" "}
                  {(v?.stats || []).map((s, $index) => (
                    <React.Fragment key={$index}>
                      <div className={"stat"}>
                        <b>
                          {`${$s(s?.v)}`}
                          <small>
                            {`${$s(s?.u)}`}
                          </small>
                        </b>
                        <span>
                          {`${$s(s?.t)}`}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                {(v?.cases || []).map((c, $index) => (
                  <React.Fragment key={$index}>
                    {" "}
                    <article className={"case-row"}>
                      {" "}
                      <div>
                        <span className={"tag"}>
                          {`${$s(c?.ind)}`}
                        </span>
                        <h3>
                          {`${$s(c?.client)}`}
                        </h3>
                        <p className={"intro"}>
                          {`${$s(c?.intro)}`}
                        </p>
                      </div>
                      {" "}
                      <dl className={"case-grid"}>
                        {" "}
                        <div>
                          <dt>
                            {"Challenge"}
                          </dt>
                          <dd>
                            {`${$s(c?.challenge)}`}
                          </dd>
                        </div>
                        {" "}
                        <div>
                          <dt>
                            {"Strategy"}
                          </dt>
                          <dd>
                            {`${$s(c?.strategy)}`}
                          </dd>
                        </div>
                        {" "}
                        <div className={"wide"}>
                          <dt>
                            {"Execution"}
                          </dt>
                          <dd>
                            {`${$s(c?.execution)}`}
                          </dd>
                        </div>
                        {" "}
                        <div>
                          <dt>
                            {"Verified result"}
                          </dt>
                          <dd>
                            {c?.hasMetric ? (
                              <>
                                <b className={"serif"} style={$css("font-size: 24px; color: var(--gold2); font-weight: 400;")}>
                                  {`${$s(c?.metric)}`}
                                </b>
                                <br />
                                {`${$s(c?.metricT)}`}
                              </>
                            ) : null}
                            {c?.noMetric ? (
                              <>
                                <span className={"ph"}>
                                  {"Verified metric to be added"}
                                </span>
                              </>
                            ) : null}
                          </dd>
                        </div>
                        {" "}
                        <div>
                          <dt>
                            {"Business outcome"}
                          </dt>
                          <dd>
                            {`${$s(c?.outcome)}`}
                          </dd>
                        </div>
                        {" "}
                      </dl>
                      {" "}
                    </article>
                    {" "}
                  </React.Fragment>
                ))}
                {" "}
              </div>
              {" "}
            </section>
            {" "}
          </>
        ) : null}
        {" "}
        {" "}
        {v?.isAbout ? (
          <>
            {" "}
            <section className={"phero prl"}>
              {" "}
              <div className={"phero-bg"}>
                <img src={$s(v?.A?.portrait)} srcSet={`${$s(v?.A?.portraitM)} 900w, ${$s(v?.A?.portrait)} 1920w`} sizes={"100vw"} alt={"A male lion looking calmly into the camera"} style={$css("object-position: 75% 40%;")} />
              </div>
              {" "}
              <div className={"wrap"}>
                <p className={"lbl"}>
                  {"About us"}
                </p>
                <h1>
                  {"We are Affluent Hub."}
                </h1>
                <p>
                  {"An AI-powered digital marketing and growth agency based in Mumbai. We build brands and drive sales for businesses across India and the Gulf."}
                </p>
              </div>
              {" "}
            </section>
            {" "}
            <section className={"sec"}>
              {" "}
              <div className={"wrap"}>
                {" "}
                <p className={"lbl"}>
                  {"Our philosophy"}
                </p>
                {" "}
                <h2 className={"sec-h"}>
                  {"Growth should work like a healthy forest."}
                </h2>
                {" "}
                <p className={"sec-p"}>
                  {"Strong roots, every part doing its job, and nothing destroyed along the way. We combine strategy, creative, media, automation and analytics under one roof, and we measure ourselves on leads, sales and revenue, not on likes."}
                </p>
                {" "}
                <div className={"vals"}>
                  {" "}
                  {(v?.values || []).map((v, $index) => (
                    <React.Fragment key={$index}>
                      <div className={"val"}>
                        <img src={$s(v?.img)} alt={""} loading={"lazy"} decoding={"async"} style={$css(`object-position: ${$s(v?.pos)};`)} />
                        <div>
                          <small>
                            {`${$s(v?.animal)}`}
                          </small>
                          <h3>
                            {`${$s(v?.t)}`}
                          </h3>
                          <p>
                            {`${$s(v?.p)}`}
                          </p>
                        </div>
                      </div>
                    </React.Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
            <section className={"sec"} style={$css("padding-top: 0;")}>
              {" "}
              <div className={"wrap"}>
                {" "}
                <div className={"stats"} style={$css("margin-top: 0;")}>
                  {" "}
                  {(v?.stats || []).map((s, $index) => (
                    <React.Fragment key={$index}>
                      <div className={"stat"}>
                        <b>
                          {`${$s(s?.v)}`}
                          <small>
                            {`${$s(s?.u)}`}
                          </small>
                        </b>
                        <span>
                          {`${$s(s?.t)}`}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                <p className={"lbl"} style={$css("margin-top: 40px;")}>
                  {"The team"}
                </p>
                {" "}
                <h2 className={"sec-h"}>
                  {"The people behind the pack."}
                </h2>
                {" "}
                <div className={"team"}>
                  {" "}
                  {(v?.team || []).map((t, $index) => (
                    <React.Fragment key={$index}>
                      <div className={"tm"}>
                        <i aria-hidden={"true"} />
                        <b>
                          {`${$s(t?.role)}`}
                        </b>
                        <span>
                          {"Name, photo and bio to be added"}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
                <div className={"office"}>
                  {" "}
                  <div>
                    <p className={"lbl"}>
                      {"Our den"}
                    </p>
                    <h3 className={"serif"} style={$css("font-size: 30px; font-weight: 380; margin: 14px 0 8px;")}>
                      {"Kohinoor Square, Mumbai"}
                    </h3>
                    <p>
                      {"39th floor, Kohinoor Square, Ram Ganesh Gadkari Chowk, Dadar West, Mumbai 400028. Monday to Friday, 9am to 6pm IST."}
                    </p>
                  </div>
                  {" "}
                  <div style={$css("align-self: end;")}>
                    <a className={"wood-btn"} href={"/contact/"}>
                      {"Visit or call us"}
                    </a>
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
          </>
        ) : null}
        {" "}
        {" "}
        {v?.isInsights ? (
          <>
            {" "}
            <section className={"phero prl"}>
              {" "}
              <div className={"phero-bg"}>
                <img src={$s(v?.A?.owl)} srcSet={`${$s(v?.A?.owlM)} 900w, ${$s(v?.A?.owl)} 1920w`} sizes={"100vw"} alt={"An eagle-owl watching from an ancient branch at dusk"} style={$css("object-position: 70% 50%;")} />
              </div>
              {" "}
              <div className={"wrap"}>
                <p className={"lbl"}>
                  {"Insights"}
                </p>
                <h1>
                  {"Discoveries from the jungle."}
                </h1>
                <p>
                  {"Field notes on advertising, automation, search and analytics, from the specialists who run them every day. The first articles are on their way."}
                </p>
              </div>
              {" "}
            </section>
            {" "}
            <section className={"sec"}>
              {" "}
              <div className={"wrap"}>
                {" "}
                <div className={"arts"}>
                  {" "}
                  {(v?.articles || []).map((r, $index) => (
                    <React.Fragment key={$index}>
                      <article className={"art"}>
                        <img src={$s(r?.img)} alt={""} loading={"lazy"} decoding={"async"} style={$css(`object-position: ${$s(r?.pos)};`)} />
                        <div>
                          <small>
                            {`${$s(r?.by)}`}
                          </small>
                          <h3>
                            {`${$s(r?.t)}`}
                          </h3>
                          <p>
                            {`${$s(r?.p)}`}
                          </p>
                          <em>
                            {"Coming soon"}
                          </em>
                        </div>
                      </article>
                    </React.Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
          </>
        ) : null}
        {" "}
        {" "}
        {v?.isContact ? (
          <>
            {" "}
            <section className={"contact-split"}>
              {" "}
              <div className={"cs-media"}>
                {" "}
                <img src={$s(v?.A?.clearing)} srcSet={`${$s(v?.A?.clearingM)} 900w, ${$s(v?.A?.clearing)} 1920w`} sizes={"(max-width: 860px) 100vw, 50vw"} alt={"A lion resting beside a stream in a quiet forest clearing"} />
                {" "}
                <div className={"cs-quote"}>
                  <p className={"wild-lbl"}>
                    <svg aria-hidden={"true"}>
                      <use href={"#wild-leaf"} />
                    </svg>
                    {"The lion"}
                  </p>
                  <p>
                    {"“The clearing is always open. Tell us where you want to go.”"}
                  </p>
                </div>
                {" "}
              </div>
              {" "}
              <div className={"cs-body"}>
                {" "}
                {" "}
                <h1>
                  {"Ready to make your next move?"}
                </h1>
                {" "}
                <p>
                  {"Tell us where you want to grow. A strategist will call you to set up a free strategy session."}
                </p>
                {" "}
                {v?.sent ? (
                  <>
                    {" "}
                    <div className={"sent"} role={"status"}>
                      <b>
                        {`${$s(v?.sentTitle)}`}
                      </b>
                      <p>
                        {`${$s(v?.sentText)}`}
                      </p>
                      <div style={$css("display: flex; flex-wrap: wrap; gap: 12px; margin-top: 20px;")}>
                        <a className={$s(v?.sentWaCls)} href={$s(v?.sentWa)} target={"_blank"} rel={"noopener"}>
                          {`${$s(v?.sentWaLabel)}`}
                        </a>
                        {v?.mailFail ? (
                          <a className={"wood-btn alt"} href={$s(v?.sentMail)}>
                            {"Email connect@afluenthub.com"}
                          </a>
                        ) : null}
                      </div>
                    </div>
                    {" "}
                  </>
                ) : null}
                {" "}
                {v?.notSent ? (
                  <>
                    {" "}
                    <form className={"form"} onSubmit={v?.onSubmit} ref={v?.rf?.form}>
                      {" "}
                      <div className={"field"}>
                        <label htmlFor={"f-name"}>
                          {"Your name "}
                          <em>
                            {"*"}
                          </em>
                        </label>
                        <input id={"f-name"} name={"name"} type={"text"} autoComplete={"name"} required placeholder={" "} />
                      </div>
                      {" "}
                      <div className={"field"}>
                        <label htmlFor={"f-phone"}>
                          {"Phone "}
                          <em>
                            {"*"}
                          </em>
                        </label>
                        <input id={"f-phone"} name={"phone"} type={"tel"} autoComplete={"tel"} required pattern={"[0-9+\\s\\(\\)\\-]{10,}"} title={"Please enter a phone number with at least 10 digits"} placeholder={"+91"} />
                      </div>
                      {" "}
                      <div className={"field"}>
                        <label htmlFor={"f-email"}>
                          {"Email"}
                        </label>
                        <input id={"f-email"} name={"email"} type={"email"} autoComplete={"email"} placeholder={" "} />
                      </div>
                      {" "}
                      <div className={"field"}>
                        <label htmlFor={"f-co"}>
                          {"Company"}
                        </label>
                        <input id={"f-co"} name={"company"} type={"text"} autoComplete={"organization"} placeholder={" "} />
                      </div>
                      {" "}
                      <div className={"field"}>
                        <label htmlFor={"f-svc"}>
                          {"What do you need?"}
                        </label>
                        <select id={"f-svc"} name={"service"} ref={v?.rf?.svcSel} data-lenis-prevent={""}>
                          {(v?.svcOptions || []).map((o, $index) => (
                            <React.Fragment key={$index}>
                              <option value={$s(o?.v)}>
                                {`${$s(o?.t)}`}
                              </option>
                            </React.Fragment>
                          ))}
                        </select>
                      </div>
                      {" "}
                      <div className={"field"}>
                        <label htmlFor={"f-budget"}>
                          {"Monthly budget"}
                        </label>
                        <select id={"f-budget"} name={"budget"} data-lenis-prevent={""}>
                          <option>
                            {"Not sure yet"}
                          </option>
                          <option>
                            {"Under ₹1 lakh"}
                          </option>
                          <option>
                            {"₹1–5 lakh"}
                          </option>
                          <option>
                            {"₹5–20 lakh"}
                          </option>
                          <option>
                            {"Above ₹20 lakh"}
                          </option>
                        </select>
                      </div>
                      {" "}
                      <div className={"field field-w"}>
                        <label htmlFor={"f-msg"}>
                          {"Where do you want to grow?"}
                        </label>
                        <textarea id={"f-msg"} name={"message"} placeholder={"What you sell, who you sell to, and what you have tried so far"} data-lenis-prevent={""} />
                      </div>
                      {" "}
                      <input type={"text"} name={"_honey"} tabIndex={-1} autoComplete={"off"} aria-hidden={"true"} style={$css("position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0;")} />
                      <div className={"form-end"}>
                        <button className={"wood-btn"} type={"submit"} disabled={!!v?.sending} aria-busy={v?.sending ? "true" : "false"}>
                          {`${$s(v?.sendLabel)}`}
                        </button>
                        <span className={"form-note"}>
                          {"We only use your details to contact you about this request."}
                        </span>
                      </div>
                      {" "}
                    </form>
                    {" "}
                  </>
                ) : null}
                {" "}
                <div className={"reach"}>
                  {" "}
                  <a href={"tel:+918779777421"}>
                    <small>
                      {"Call"}
                    </small>
                    <span>
                      {"+91 87797 77421"}
                    </span>
                  </a>
                  {" "}
                  <a href={$s(v?.waLink)} target={"_blank"} rel={"noopener"}>
                    <small>
                      {"WhatsApp"}
                    </small>
                    <span>
                      {"Book a strategy call"}
                    </span>
                  </a>
                  {" "}
                  <a href={"mailto:connect@afluenthub.com"}>
                    <small>
                      {"Email"}
                    </small>
                    <span>
                      {"connect@afluenthub.com"}
                    </span>
                  </a>
                  {" "}
                  <div>
                    <small>
                      {"Office"}
                    </small>
                    <span>
                      {"39th floor, Kohinoor Square, Dadar West, Mumbai"}
                    </span>
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
          </>
        ) : null}
        {" "}
        {" "}
        {v?.isPrivacy ? (
          <>
            {" "}
            <section className={"sec"} style={$css("padding-top: 140px;")}>
              {" "}
              <div className={"wrap legal"}>
                {" "}
                <p className={"lbl"}>
                  {"Privacy and terms"}
                </p>
                {" "}
                <h1 className={"sec-h"}>
                  {"Privacy policy"}
                </h1>
                {" "}
                <p className={"notice"}>
                  {"Placeholder. Affluent Hub’s final privacy policy and terms must be written or approved by its legal adviser before launch."}
                </p>
                {" "}
                <h2>
                  {"What we collect"}
                </h2>
                <p>
                  {`Details you send us through the contact form, by phone, WhatsApp or email: your name, phone number, email address, company and project details. Contact-form submissions are passed to our inbox through ${$s(v?.relayName)}, a form-to-email service.`}
                </p>
                {" "}
                <h2>
                  {"How we use it"}
                </h2>
                <p>
                  {"Only to respond to your enquiry and to provide the services you ask for. We do not sell your data."}
                </p>
                {" "}
                <h2>
                  {"Cookies and analytics"}
                </h2>
                <p>
                  {"Describe any analytics, advertising pixels and cookie choices here once they are installed."}
                </p>
                {" "}
                <h2>
                  {"Contact"}
                </h2>
                <p>
                  {"Questions about your data: connect@afluenthub.com"}
                </p>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
          </>
        ) : null}
        {" "}
        {" "}
        {v?.isLost ? (
          <>
            {" "}
            <section className={"lost"}>
              {" "}
              <div className={"phero-bg"} style={$css("position: absolute; inset: 0;")}>
                <img src={$s(v?.A?.valley)} srcSet={`${$s(v?.A?.valleyM)} 900w, ${$s(v?.A?.valley)} 1920w`} sizes={"100vw"} alt={""} />
              </div>
              {" "}
              <div className={"wrap"} style={$css("position: relative; z-index: 3;")}>
                <p className={"lbl"}>
                  {"Error 404"}
                </p>
                <h1 className={"sec-h"}>
                  {"You’ve wandered off the trail."}
                </h1>
                <p className={"sec-p"} style={$css("margin-bottom: 30px;")}>
                  {"This page doesn’t exist, or the path has grown over. Let the lion lead you back."}
                </p>
                <a className={"wood-btn"} href={"/"}>
                  {"Back to the jungle"}
                </a>
              </div>
              {" "}
            </section>
            {" "}
          </>
        ) : null}
        {" "}
      </main>
      {" "}
      <footer className={"foot"}>
        {" "}
        <div className={"wrap"}>
          {" "}
          <div className={"foot-grid"}>
            {" "}
            <div>
              {" "}
              <a className={"brand"} href={"/"}>
                <svg viewBox={"0 0 377 363"} aria-hidden={"true"}>
                  <path d={"M2 363 136 0h83v363h-51V51L50 363Z M320 0h55v363h-55Z M79 155h296v51H60Z"} />
                </svg>
                <span>
                  {"Affluent Hub"}
                </span>
              </a>
              {" "}
              <p className={"foot-tag"}>
                {"Growth with intelligence. Creativity with purpose."}
              </p>
              {" "}
            </div>
            {" "}
            <div>
              <h3>
                {"Explore"}
              </h3>
              <ul>
                <li>
                  <a href={"/services/"}>
                    {"Services"}
                  </a>
                </li>
                <li>
                  <a href={"/work/"}>
                    {"Case studies"}
                  </a>
                </li>
                <li>
                  <a href={"/about/"}>
                    {"About us"}
                  </a>
                </li>
                <li>
                  <a href={"/insights/"}>
                    {"Insights"}
                  </a>
                </li>
                <li>
                  <a href={"/contact/"}>
                    {"Contact"}
                  </a>
                </li>
              </ul>
            </div>
            {" "}
            <div>
              <h3>
                {"Specialists"}
              </h3>
              <ul>
                {(v?.footSvc || []).map((f, $index) => (
                  <React.Fragment key={$index}>
                    <li>
                      <a href={$s(f?.href)}>
                        {`${$s(f?.t)}`}
                      </a>
                    </li>
                  </React.Fragment>
                ))}
              </ul>
            </div>
            {" "}
            <div>
              <h3>
                {"Contact"}
              </h3>
              <ul>
                <li>
                  <a href={"tel:+918779777421"}>
                    {"+91 87797 77421"}
                  </a>
                </li>
                <li>
                  <a href={$s(v?.waLink)} target={"_blank"} rel={"noopener"}>
                    {"WhatsApp"}
                  </a>
                </li>
                <li>
                  <a href={"mailto:connect@afluenthub.com"}>
                    {"connect@afluenthub.com"}
                  </a>
                </li>
                <li>
                  {"Kohinoor Square, Dadar West, Mumbai"}
                </li>
                <li>
                  {"Mon–Fri, 9am–6pm IST"}
                </li>
              </ul>
            </div>
            {" "}
          </div>
          {" "}
          <div className={"foot-base"}>
            <span>
              {"© 2026 Affluent Hub"}
            </span>
            <span>
              <a href={"/privacy/"}>
                {"Privacy and terms"}
              </a>
            </span>
          </div>
          {" "}
        </div>
        {" "}
      </footer>
      {" "}
      <a className={"wa-fab"} href={$s(v?.wa?.page)} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Chat with us on WhatsApp"}>
        <WaIcon />
        <span className={"wa-fab-t"}>
          {"Chat on WhatsApp"}
        </span>
      </a>
    </div>
  );
}
