import type { Metadata } from 'next'
import ProductPageTemplate from '@/components/ProductPageTemplate'
import { Video, Play, Search, ScanLine, SkipForward, Eye } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Session Replay — Cognera',
  description: 'Watch real behavioral sessions to understand exactly what users do, where they hesitate, and where they exit.',
}

export default function SessionReplayPage() {
  return (
    <ProductPageTemplate
      badge="Product · Session Replay"
      headline="Watch Every Session"
      headlineAccent="Like a Director."
      subhead="Privacy-safe behavioral session recordings that show you exactly what users do — not just what they click. Hesitation, rage taps, dead zones. All visible."
      stats={[
        { num: '100%',  label: 'Privacy Safe' },
        { num: '1080p', label: 'Replay Fidelity' },
        { num: '<3s',   label: 'Replay Load Time' },
        { num: '90d',   label: 'Replay Retention' },
      ]}
      featuresTitle="Session replay without compromising identity"
      features={[
        {
          icon: <Play size={22} />,
          title: 'Pixel-Perfect Replay',
          desc: 'Full screen replays that capture gestures, taps, scroll positions and form interactions — reconstructed without any video recording.',
        },
        {
          icon: <Search size={22} />,
          title: 'Rage Tap Detection',
          desc: 'Automatically flag sessions where users furiously tap or repeatedly retry broken flows. Find your biggest friction points instantly.',
        },
        {
          icon: <ScanLine size={22} />,
          title: 'Dead Zone Mapping',
          desc: 'See which elements users tap expecting interaction but nothing happens. Identify UI bugs and missing affordances at scale.',
        },
        {
          icon: <SkipForward size={22} />,
          title: 'Smart Skip Intelligence',
          desc: 'AI-powered session segmentation skips idle periods and jumps directly to high-friction moments. Review 1 hour of sessions in 5 minutes.',
        },
        {
          icon: <Eye size={22} />,
          title: 'Attention Path Overlay',
          desc: 'Overlay behavioral attention heat trails on top of session replays to understand where visual focus landed during the session.',
        },
        {
          icon: <Video size={22} />,
          title: 'No Raw Video',
          desc: 'Sessions are captured via DOM-snapshot reconstruction — no video bytes ever leave the device. DPDP compliant at the collection layer.',
        },
      ]}
      steps={[
        {
          num: '01',
          title: 'Enable replay in your SDK config',
          desc: 'Session replay is an optional flag in your Cognera SDK config. Sample rate, categories, and sensitivity are all configurable via dashboard.',
        },
        {
          num: '02',
          title: 'Sessions stream to the replay index',
          desc: 'Reconstructed session events are batched, compressed, and stored in our privacy-safe replay index. No raw screen recordings, ever.',
        },
        {
          num: '03',
          title: 'Filter, search, and watch',
          desc: 'Filter sessions by rage tap, exit, low focus score, or custom event. Watch directly in the dashboard or share a filtered clip with your team.',
        },
      ]}
      ctaTitle="See what your users really experience."
      ctaDesc="Session Replay is included in all paid plans. Start your free trial to activate it today."
      gradientFrom="#A78BFA"
      gradientTo="#7C3AED"
      accentColor="#A78BFA"
    />
  )
}
