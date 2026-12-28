import {useState} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Logo from '../components/Logo';
import Console from '../components/Console';
import Downloads from '../components/Downloads';
import chapters from '../components/chapters';

// The screens the console in the hero can show; bg/ink/pop colour the hero.
const screens = [
  {name: 'Home', img: 'home_recent.png', text: 'Home opens on the games you played last.', bg: '#72a8ff', ink: '#0c0e12', pop: '#ffffff'},
  {name: 'Systems', img: 'home_shelf.png', text: 'Consoles, handhelds, arcade and home computers.', bg: '#b79cf5', ink: '#140d24', pop: '#ffffff'},
  {name: 'Game page', img: 'game_details.png', text: 'Cover, description, tags and play time.', bg: '#ffcf4d', ink: '#1d1503', pop: '#ffffff'},
  {name: 'Saves', img: 'start_game.png', text: 'Hold A on a game to see its saves and choose one.', bg: '#6fd3b0', ink: '#06170f', pop: '#ffffff'},
  {name: 'Music', img: 'media_np.png', text: 'Music plays with the screen off, and during games.', bg: '#ff9f6b', ink: '#1f0d04', pop: '#ffffff'},
  {name: 'Profiles', img: 'user_picker.png', text: 'Each person has their own saves and settings.', bg: '#f49ac0', ink: '#260a17', pop: '#ffffff'},
];

const figures = [
  ['80+', 'systems'],
  ['2 s', 'from power on to Home'],
  ['29', 'languages'],
  ['0', 'ads and telemetry'],
];

const philosophy = [
  ['Play comes first', 'Switch on, pick a game, play. The rest waits in the menus until you need it.'],
  ['Ready from the start', 'It works well before you touch a setting. Change one and nuubOS keeps your choice.'],
  ['Made for buttons', 'No mouse, no touch screen, no keyboard. The same controls in your hands and on the TV.'],
  ['Small on purpose', 'What the system does not use is left for your games and your battery.'],
  ['Yours', 'No account, no ads, no telemetry. Your games and saves stay on your card.'],
  ['Free and open', 'Built on the mainline Linux kernel, with only open source drivers. Anyone can read the code and make it better.'],
];

const devices = ['RG28XX', 'RG34XX', 'RG34XX SP', 'RG35XX 2024', 'RG35XX H', 'RG35XX Plus', 'RG35XX Pro', 'RG35XX SP', 'RG40XX H', 'RG40XX-V', 'RG CubeXX', 'RG SP'];

export default function Home() {
  const {github, discord} = useDocusaurusContext().siteConfig.customFields;
  useBrokenLinks().collectAnchor('philosophy');
  const [t, setScreen] = useState(screens[0]);
  const [device, setDevice] = useState('');
  return (
    <Layout description="nuubOS is a free, console-style operating system for retro gaming.">
      <Head><title>nuubOS: Small System. Big Adventures.</title></Head>
      <main className="home">
        <header className="band hero" style={{'--bg': t.bg, '--ink': t.ink, '--pop': t.pop}}>
          <div className="intro">
            <h1><Logo className="wordmark" /></h1>
            <p className="motto">Small System. Big Adventures.</p>
            <p>A free operating system for retro gaming.</p>
            <Downloads device={device} onDevice={setDevice} />
            <p className="note">The pictures and features on this page are from 1.1. <Link to="/docs/Installation">How to install</Link></p>
          </div>
          <div className="stage">
            <Console src={`/img/${t.img}`} alt={`nuubOS on a handheld: ${t.name}`} />
          </div>
          <div className="picker" role="group" aria-label="Choose a screen">
            {screens.map((x) => (
              <button key={x.name} type="button" aria-pressed={x === t} onClick={() => setScreen(x)}>{x.name}</button>
            ))}
          </div>
          <p className="caption" aria-live="polite">{t.text}</p>
        </header>

        <section className="band numbers">
          <dl>{figures.map(([n, text]) => <div key={text}><dt>{n}</dt><dd>{text}</dd></div>)}</dl>
        </section>

        {chapters.map((c) => (
          <section key={c.id} id={c.id} className={`band chapter${c.wide ? ' wide' : ''}`} style={{'--bg': c.bg, '--ink': c.ink}}>
            <div className="lead"><h2>{c.title}</h2><p>{c.text}</p></div>
            <img src={`/img/${c.img}`} alt={`nuubOS: ${c.title}`} width={c.size?.[0] ?? 640} height={c.size?.[1] ?? 480} />
            <ul>
              {c.items.map(([title, text, page]) => (
                <li key={title}><h3><Link to={`/docs/${page}`}>{title}</Link></h3><p>{text}</p></li>
              ))}
            </ul>
          </section>
        ))}

        <section id="philosophy" className="band philosophy">
          <h2>The nuubOS philosophy</h2>
          <p className="idea">You used to switch a console on and play. nuubOS is made to give you that again.</p>
          <ul>{philosophy.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>
        </section>

        <section className="band">
          <h2>Supported devices</h2>
          <ul className="devices">{devices.map((n) => <li key={n}>{n}</li>)}</ul>
          <p>Today nuubOS runs on every Anbernic handheld with the H700 chip. More devices are on the way. Some models exist with two different screens: <Link to="/docs/Supported-Devices">check which one you have</Link>.</p>
        </section>

        <section className="band get">
          <h2>Install nuubOS</h2>
          <p>You need a microSD card (8 GB or more) and a computer.</p>
          <Downloads device={device} onDevice={setDevice} />
          <p><Link to="/docs/Installation">How to install</Link>, <Link to="/docs/Updates">how to update</Link>, or <Link href={discord}>ask on Discord</Link>.</p>
          <p className="legal">nuubOS does not include games, BIOS files or any other copyrighted material, and is against piracy. You add your own, legally obtained. nuubOS is free: if you find it preinstalled on a device for sale, that device is not authorized. The source code is on <Link href={github}>GitHub</Link>.</p>
        </section>

        <p className="band credits">Screenshots show free homebrew games under their own licenses: Tobu Tobu Girl and Tobu Tobu Girl Deluxe by Tangram Games (<Link href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</Link>), µCity by Antonio Niño Díaz (GPL-3.0+), Libbet and the Magic Floor (zlib), Concentration Room and Thwaite (GPL-3.0+) by Damian Yerrick. Music: Kevin MacLeod, incompetech.com (CC BY 4.0).</p>
      </main>
    </Layout>
  );
}
