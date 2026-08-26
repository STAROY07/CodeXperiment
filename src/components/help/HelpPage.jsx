import React from 'react';
import { soundFx } from '../../utils/audio';
import { 
  HelpCircle, 
  Sparkles, 
  Gamepad2, 
  Code2, 
  Trophy, 
  BookOpen, 
  School, 
  CheckCircle2, 
  ArrowRight,
  Atom,
  Palette,
  Zap,
  Bug,
  Layout,
  Crown
} from 'lucide-react';

export const HelpPage = ({ onStartGame, onOpenAssessment }) => {
  const steps = [
    {
      num: '1',
      title: 'Explore the 6 Worlds',
      desc: 'Embark on a progressive journey from basic HTML structure, CSS styling, JavaScript interactivity, Bug Hunting, Web Building, up to the Web Master challenge.',
      icon: <Atom size={24} color="#FF6B35" />
    },
    {
      num: '2',
      title: 'Solve Science Lab Mini-Games',
      desc: 'Match tags to visual elements, mix color potions with CSS sliders, charge power reactor functions, and squash syntax bugs with radar scanners.',
      icon: <Gamepad2 size={24} color="#00D2FF" />
    },
    {
      num: '3',
      title: 'Earn XP, Coins, Stars & Badges',
      desc: 'Every lab completed grants you XP to level up, coins for Dr. Byte hints, and stars. Defeating world bosses unlocks certifications for your wall.',
      icon: <Trophy size={24} color="#FFD700" />
    },
    {
      num: '4',
      title: 'CEP Learning Assessment',
      desc: 'Participate in the pre-test before playing and the post-test after finishing to measure and visualize your real percentage knowledge gain!',
      icon: <BookOpen size={24} color="#10B981" />
    }
  ];

  const faqs = [
    {
      q: 'Do I need any prior coding experience?',
      a: 'None at all! CodeXperiment is built from the ground up for absolute beginners, school students, and community learners.'
    },
    {
      q: 'What should I do if I get stuck on a level?',
      a: 'Click the "Hint" button on the top right of any challenge! Dr. Byte offers 3 progressive hint tiers, from conceptual clues to the exact solution.'
    },
    {
      q: 'Can I save and view the websites I code?',
      a: 'Yes! In World 5 (Web Builder) and the Code Lab Sandbox, clicking "Save Project" saves your creation directly to your explorer profile.'
    },
    {
      q: 'What is the CEP Project?',
      a: 'CodeXperiment is an academic Community Engagement Project (CEP) demonstrating how gamified web applications accelerate STEM computational literacy.'
    }
  ];

  return (
    <div className="page-container" style={{ maxWidth: '960px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #00D2FF, #10B981)',
          margin: '0 auto 12px auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px',
          boxShadow: '0 0 25px rgba(0, 210, 255, 0.4)'
        }}>
          💡
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#0F172A', marginBottom: '8px', fontWeight: 900 }}>
          HOW CODEXPERIMENT WORKS
        </h1>
        <p style={{ color: '#64748B', fontSize: '1.1rem', maxWidth: '620px', margin: '0 auto' }}>
          Your quick-start guide to mastering web coding through play, experimentation, and rewards.
        </p>
      </div>

      {/* 4 Step Onboarding Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
        gap: '24px',
        marginBottom: '48px'
      }}>
        {steps.map((step) => (
          <div key={step.num} className="card-cream" style={{ display: 'flex', gap: '18px', alignItems: 'flex-start' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '16px',
              background: '#F1F5F9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              border: '1px solid #E2E8F0'
            }}>
              {step.icon}
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0284C7', textTransform: 'uppercase', marginBottom: '2px' }}>
                STEP 0{step.num}
              </div>
              <h3 style={{ fontSize: '1.25rem', color: '#0F172A', marginBottom: '6px' }}>
                {step.title}
              </h3>
              <p style={{ fontSize: '0.92rem', color: '#64748B', lineHeight: 1.55 }}>
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* FAQ Accordion Section */}
      <div className="card-cream" style={{ marginBottom: '48px' }}>
        <h2 style={{ fontSize: '1.5rem', color: '#0F172A', marginBottom: '24px', textAlign: 'center' }}>
          Frequently Asked Questions (FAQ)
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {faqs.map((faq, idx) => (
            <div key={idx} style={{ padding: '16px', borderRadius: '16px', background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
              <h4 style={{ fontSize: '1.05rem', color: '#0F172A', marginBottom: '6px', fontWeight: 700 }}>
                ❓ {faq.q}
              </h4>
              <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.55 }}>
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Box */}
      <div style={{
        background: 'var(--bg-card-dark)',
        border: '2px solid #00D2FF',
        borderRadius: '28px',
        padding: '36px 28px',
        textAlign: 'center',
        boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
        color: '#FFFFFF'
      }}>
        <h2 style={{ fontSize: '1.8rem', color: '#FFFFFF', marginBottom: '8px' }}>
          Ready to Begin Your Adventure?
        </h2>
        <p style={{ color: '#94A3B8', fontSize: '1rem', marginBottom: '24px', maxWidth: '500px', margin: '0 auto 24px auto' }}>
          Take the CEP pre-test or jump straight into World 1 HTML Lab!
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <button
            onClick={() => {
              soundFx.playClick();
              onStartGame();
            }}
            className="btn-game-primary"
            style={{ fontSize: '1.1rem', padding: '14px 32px' }}
          >
            <span>LAUNCH GAME MAP 🗺️</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              if (onOpenAssessment) onOpenAssessment();
            }}
            className="btn-game-secondary"
            style={{ fontSize: '1rem', padding: '14px 24px' }}
          >
            <span>TAKE PRE-TEST 🎓</span>
          </button>
        </div>
      </div>

    </div>
  );
};
