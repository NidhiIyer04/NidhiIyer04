// Draws the lake at the bottom of my profile. Every lantern is a day I built something in
// the past year: a year ago is on the left, today is on the right, and busier days are bigger.
// GitHub runs this every night. To try it: node scripts/lanterns.mjs --sample > lake.svg
const WIDTH = 1000, HEIGHT = 340, SHORE = 236

// The same number in always gives the same "random" number out, so the lake doesn't jump around.
const shuffle = (n) => {
    const x = Math.sin(n * 127.1 + 11.7) * 43758.5453
    return x - Math.floor(x)
}
const round = (n) => Math.round(n * 10) / 10
const many = (count, draw) => Array.from({ length: count }, (_, i) => draw(i, (k) => shuffle(i * 7 + k))).join('')

function lantern({ count }, i, all) {
    const rise = 26 + shuffle(i) * 20
    const x = 34 + (i / (all.length - 1)) * (WIDTH - 68)
    const size = Math.min(1.75, 0.75 + 0.22 * Math.log2(count))
    // A negative delay starts each one part of the way up, so the sky is never empty.
    const time = `animation-duration:${round(rise)}s;animation-delay:-${round(shuffle(i + 400) * rise)}s`
    const still = round(-shuffle(i + 800) * 190) // where it hangs if the visitor asked for no motion
    return `<g transform="translate(${round(x)} ${SHORE + 20})">` +
        `<ellipse class="glint" style="${time}" rx="${round(7 * size)}" ry="${round(15 * size)}" fill="url(#warm)"/>` +
        `<g class="rise" style="${time};--still:${still}px"><g class="sway" style="animation-duration:${round(5 + shuffle(i + 90) * 4)}s"><use href="#lantern" transform="scale(${round(size * 10) / 10})"/></g></g></g>`
}

const house = (x, y, w, h, wall, roof) => `<g transform="translate(${x} ${y})"><path d="M0 0v${-h}h${w}V0z" fill="${wall}"/><path d="M${-5} ${-h}L${w / 2} ${-h - w * 0.62}L${w + 5} ${-h}z" fill="${roof}"/>` +
    `<rect class="lit" style="animation-delay:-${x % 7}s" x="${w * 0.2}" y="${-h * 0.72}" width="${w * 0.22}" height="${h * 0.3}" rx="1.5"/><rect class="lit" style="animation-delay:-${x % 5}s" x="${w * 0.58}" y="${-h * 0.72}" width="${w * 0.22}" height="${h * 0.3}" rx="1.5"/></g>`
const pine = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-46L13-22H7L18 0H-18L-7-22H-13z" fill="#1d1a47"/>`

const village = `
<path d="M250 ${SHORE + 4}q60-34 150-32t130 4q70 2 120 28z" fill="#262159"/>
${[[276, 232, 0.8], [300, 226, 1.1], [326, 219, 0.9], [560, 214, 1], [584, 219, 1.25], [612, 228, 0.9]].map((p) => pine(...p)).join('')}
${house(352, 212, 34, 26, '#7c5aa6', '#e0705f')}${house(398, 208, 26, 42, '#9a77bd', '#4a3a8c')}${house(434, 209, 42, 28, '#6a4f9c', '#f0a35e')}
<g transform="translate(508 210)"><path d="M-13 0L-8-48H8L13 0z" fill="#b48fc8"/><path d="M-10-47Q0-62 10-47z" fill="#e0705f"/><rect class="lit" x="-3.5" y="-34" width="7" height="9" rx="1.5"/>
<g transform="translate(0 -48)"><g class="sails">${[0, 90, 180, 270].map((a) => `<path transform="rotate(${a})" d="M-1.5 0V-36H8V-9H1.5V0z" fill="#f4e3ef"/>`).join('')}</g><circle r="3" fill="#4a3a8c"/></g></g>`

export function draw(days) {
    const lanterns = days.map((day, i) => (day.count ? lantern(day, i, days) : '')).join('')
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="Paper lanterns rising over a lake at night">
<style>
.rise{animation:rise linear infinite}.sway{animation:sway ease-in-out infinite alternate}.glint{animation:glint linear infinite}
.star{animation:star ease-in-out infinite alternate}.lit{fill:#ffd98a;animation:lit 6s ease-in-out infinite}.sails{animation:turn 16s linear infinite}
.boat{animation:bob 5s ease-in-out infinite alternate}.shine{animation:shine ease-in-out infinite alternate}.fall{animation:fall 11s 3s linear infinite;opacity:0}
@keyframes rise{0%{transform:none;opacity:0}5%{opacity:1}82%{opacity:1}100%{transform:translateY(-${SHORE + 60}px);opacity:0}}
@keyframes sway{from{transform:translateX(-9px) rotate(-3deg)}to{transform:translateX(9px) rotate(3deg)}}
@keyframes glint{0%{transform:translateY(4px);opacity:0}5%{opacity:.75}60%{opacity:.25}100%{transform:translateY(74px);opacity:0}}
@keyframes star{from{opacity:.2}to{opacity:1}}@keyframes lit{45%{opacity:1}50%{opacity:.55}55%{opacity:1}}@keyframes turn{to{transform:rotate(360deg)}}
@keyframes bob{from{transform:translateY(-1.5px) rotate(-1.5deg)}to{transform:translateY(1.5px) rotate(1.5deg)}}@keyframes shine{from{transform:scaleX(.5);opacity:.25}to{transform:scaleX(1);opacity:.7}}
@keyframes fall{0%{transform:none;opacity:0}1%{opacity:1}7%{transform:translate(-210px,84px);opacity:0}100%{transform:translate(-210px,84px);opacity:0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.rise{transform:translateY(var(--still))}}
</style>
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#0d0b2b"/><stop offset=".55" stop-color="#33246e"/><stop offset="1" stop-color="#a0639f"/></linearGradient>
<linearGradient id="water" x2="0" y2="1"><stop stop-color="#6d4a92"/><stop offset=".35" stop-color="#2c2161"/><stop offset="1" stop-color="#0f0c30"/></linearGradient>
<radialGradient id="warm"><stop stop-color="#ffcf7d"/><stop offset=".4" stop-color="#ff9d4a" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a3c" stop-opacity="0"/></radialGradient>
<radialGradient id="halo"><stop stop-color="#fff3d1" stop-opacity=".55"/><stop offset="1" stop-color="#fff3d1" stop-opacity="0"/></radialGradient>
<linearGradient id="paper" x2="0" y2="1"><stop stop-color="#f58a4b"/><stop offset=".6" stop-color="#ffc065"/><stop offset="1" stop-color="#fff0b8"/></linearGradient>
<g id="lantern"><circle r="27" fill="url(#warm)" opacity=".75"/><path d="M-7.5-9Q0-15 7.5-9L6 9H-6z" fill="url(#paper)"/><path d="M-6 9H6" stroke="#8a3d22" stroke-width="1.6"/></g>
<clipPath id="frame"><rect width="${WIDTH}" height="${HEIGHT}" rx="14"/></clipPath>
</defs>
<g clip-path="url(#frame)">
<rect width="${WIDTH}" height="${SHORE + 2}" fill="url(#sky)"/>
${many(90, (i, r) => `<circle class="star" style="animation-duration:${round(1.5 + r(1) * 4)}s;animation-delay:-${round(r(2) * 5)}s" cx="${round(r(3) * WIDTH)}" cy="${round(r(4) ** 1.4 * 180)}" r="${round(0.5 + r(5) ** 4 * 1.6)}" fill="#fff"/>`)}
<path class="fall" d="M720 26l46-18" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>
<circle cx="812" cy="74" r="92" fill="url(#halo)"/><circle cx="812" cy="74" r="31" fill="#fff6dc"/><circle cx="803" cy="66" r="6" fill="#ecdcb6"/><circle cx="821" cy="82" r="4" fill="#ecdcb6"/><circle cx="818" cy="62" r="2.6" fill="#ecdcb6"/>
<path d="M0 ${SHORE + 2}V178l90-52 70 42 96-74 120 88 84-38 110 56 96-70 84 54 76-44 92 50 82-34V${SHORE + 2}z" fill="#54397f" opacity=".75"/>
<path d="M0 ${SHORE + 2}V206q110-44 220-10t230-4 240 6 180-16 130 20V${SHORE + 2}z" fill="#392a68"/>
<rect y="${SHORE}" width="${WIDTH}" height="${HEIGHT - SHORE}" fill="url(#water)"/>
${many(7, (i, r) => `<rect class="shine" style="transform-origin:812px 0;animation-duration:${round(2 + r(1) * 2)}s" x="${812 - 46 + i * 5}" y="${SHORE + 8 + i * 12}" width="${92 - i * 10}" height="2.6" rx="1.3" fill="#fff0cf"/>`)}
<g transform="translate(0 ${SHORE * 2 + 8}) scale(1 -1)" opacity=".28">${village}</g>
${village}
<g transform="translate(688 262)"><g class="boat"><path d="M-26 0H26Q18 12 0 12T-26 0z" fill="#b5533f"/><path d="M-1-2V-44" stroke="#e9d8ee" stroke-width="2"/><path d="M2-42L21-6H2z" fill="#f4e3ef"/><path d="M-4-36L-17-6H-4z" fill="#d9bfe0"/></g></g>
${lanterns}
</g>
</svg>
`
}

async function pastYear(login) {
    const answer = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: { Authorization: `bearer ${process.env.GITHUB_TOKEN}` },
        body: JSON.stringify({
            query: 'query($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount } } } } } }',
            variables: { login },
        }),
    })
    const { data, errors, message } = await answer.json()
    if (!data?.user) throw new Error(`GitHub wouldn't say: ${errors?.[0]?.message ?? message ?? answer.status}`)
    return data.user.contributionsCollection.contributionCalendar.weeks
        .flatMap((week) => week.contributionDays)
        .map((day) => ({ date: day.date, count: day.contributionCount }))
}

const sample = () => Array.from({ length: 366 }, (_, i) => ({ count: shuffle(i) > 0.93 || i > 361 ? Math.ceil(shuffle(i + 50) ** 2 * 18) : 0 }))

process.stdout.write(draw(process.argv.includes('--sample') ? sample() : await pastYear(process.env.LOGIN)))
