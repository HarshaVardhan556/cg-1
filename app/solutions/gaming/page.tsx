import SolutionPageLayout from '@/components/SolutionPageLayout'

export default function GamingPage() {
  return (
    <SolutionPageLayout
      badge="Gaming Solution"
      title="Find the levels that make"
      titleAccent="players stay — or quit."
      subtitle="Cognera gives game studios per-level behavioral intelligence: where players achieve flow state, exactly when they get frustrated and leave, and which game modes create the highest re-engagement rates. Build games players can't put down."
      challenge="Game studios track play time, level completion, and IAP revenue. What they miss is the behavioral truth: was a player in a flow state during that session, or grinding through friction? Why do 40% of players quit on level 7 and not level 6? Without behavioral resolution, every redesign is a guess."
      outcomes={[
        { metric: '3x', label: 'Average session length improvement', color: '#FF6B6B' },
        { metric: 'Flow', label: 'State detection per player per level', color: '#10B981' },
        { metric: 'Early', label: 'Churn risk detection before players leave', color: '#AAFF00' },
      ]}
      bullets={[
        'Per-level screen time and session depth analysis',
        'Flow state detection: when players are truly in the zone',
        'Distraction and interruption mapping with recovery rate tracking',
        'Day-of-week and time-of-day peak engagement identification',
        'Behavioral segmentation: casual, power, and at-risk quitter profiles',
      ]}
      useCases={[
        {
          title: 'Level Design Validation',
          desc: 'Measure behavioral engagement per level, not just completion rate. A level with high completion but low attention depth is a retention risk. Identify it before your next update.',
        },
        {
          title: 'Flow State Engineering',
          desc: 'Identify which game mechanics, pacing, and difficulty curves produce the deepest focus sessions. Engineer more of them to increase daily active time.',
        },
        {
          title: 'Churn Interception',
          desc: 'Cognera identifies behavioral patterns that precede churn — declining session depth, increased interruption frequency, shorter recovery time. Trigger a re-engagement push before they uninstall.',
        },
        {
          title: 'Monetization Timing',
          desc: 'Don\'t show IAP offers during frustration peaks. Temporal patterns reveal exactly when players are in a positive, high-engagement state and most receptive to in-game offers.',
        },
      ]}
      howItWorks={[
        {
          step: '01',
          title: 'SDK integration',
          desc: 'Install the Cognera mobile SDK. Behavioral signals fire automatically per session and per level. No game engine modifications required.',
        },
        {
          step: '02',
          title: 'Level-by-level behavioral mapping',
          desc: 'The platform builds a behavioral map of your entire game — attention depth, flow state frequency, interruption patterns, and churn risk signals per level, per player cohort.',
        },
        {
          step: '03',
          title: 'Design decisions with certainty',
          desc: 'View results in the Home Screen dashboard, set KPI benchmarks in Business Objectives, and export player behavioral cohorts for live ops targeting.',
        },
      ]}
      layoutVariant={5}
      accent="#FF6B6B"
    />
  )
}
