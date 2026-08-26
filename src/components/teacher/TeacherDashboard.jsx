import React, { useState } from 'react';
import { TEACHER_COHORT_DATA } from '../../data/gameData';
import { soundFx } from '../../utils/audio';
import { 
  School, 
  Users, 
  TrendingUp, 
  Award, 
  AlertTriangle, 
  Download, 
  CheckCircle2, 
  BarChart3,
  BookOpen,
  PieChart
} from 'lucide-react';

export const TeacherDashboard = () => {
  const data = TEACHER_COHORT_DATA;
  const [filter, setFilter] = useState('all');

  const handleExportReport = () => {
    soundFx.playCoin();
    alert('📄 Educational CEP Impact Report exported successfully! Ready for NGO/School presentation.');
  };

  return (
    <div className="game-container" style={{ maxWidth: '1240px', paddingBottom: '80px' }}>
      
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ fontSize: '0.8rem', color: '#EA580C', fontWeight: 800, textTransform: 'uppercase' }}>
              COMMUNITY ENGAGEMENT PROJECT (CEP) ANALYTICS
            </span>
            <School size={16} color="#EA580C" />
          </div>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', color: '#0F172A' }}>Teacher & Admin Command Center</h2>
          <p style={{ color: '#64748B', fontSize: '0.92rem' }}>
            Cohort: <strong style={{ color: '#0284C7' }}>{data.cohortName}</strong>
          </p>
        </div>

        <button
          onClick={handleExportReport}
          className="btn-game-primary"
          style={{ padding: '10px 20px', fontSize: '0.95rem' }}
        >
          <Download size={18} />
          <span>Export CEP Impact Report (PDF/CSV)</span>
        </button>
      </div>

      {/* KPI Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
        gap: '16px',
        marginBottom: '28px'
      }}>
        
        <div className="glass-panel-dark" style={{ padding: '20px', borderRadius: '20px', border: '1.5px solid rgba(0, 210, 255, 0.35)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94A3B8', fontSize: '0.8rem', fontWeight: 700 }}>
            <span>TOTAL STUDENTS</span>
            <Users size={16} color="#00D2FF" />
          </div>
          <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.9rem', color: '#00D2FF', fontWeight: 800, marginTop: '6px' }}>
            {data.totalStudents} Active
          </div>
          <div style={{ fontSize: '0.75rem', color: '#10B981', marginTop: '4px' }}>
            ● {data.activeToday} online today
          </div>
        </div>

        <div className="glass-panel-dark" style={{ padding: '20px', borderRadius: '20px', border: '1.5px solid rgba(16, 185, 129, 0.35)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94A3B8', fontSize: '0.8rem', fontWeight: 700 }}>
            <span>AVG LEARNING GAIN</span>
            <TrendingUp size={16} color="#10B981" />
          </div>
          <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.9rem', color: '#10B981', fontWeight: 800, marginTop: '6px' }}>
            +{data.beforeAfterSummary.gainPercent}%
          </div>
          <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '4px' }}>
            Pre-Test {data.beforeAfterSummary.preTestAvg}% ➔ Post {data.beforeAfterSummary.postTestAvg}%
          </div>
        </div>

        <div className="glass-panel-dark" style={{ padding: '20px', borderRadius: '20px', border: '1.5px solid rgba(255, 215, 0, 0.35)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94A3B8', fontSize: '0.8rem', fontWeight: 700 }}>
            <span>AVERAGE XP / STUDENT</span>
            <Award size={16} color="#FFD700" />
          </div>
          <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.9rem', color: '#FFD700', fontWeight: 800, marginTop: '6px' }}>
            {data.averageXP} XP
          </div>
          <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '4px' }}>
            Avg Level: {data.averageLevel}
          </div>
        </div>

        <div className="glass-panel-dark" style={{ padding: '20px', borderRadius: '20px', border: '1.5px solid rgba(168, 85, 247, 0.35)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94A3B8', fontSize: '0.8rem', fontWeight: 700 }}>
            <span>STUDENT ENGAGEMENT</span>
            <BookOpen size={16} color="#A855F7" />
          </div>
          <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.9rem', color: '#A855F7', fontWeight: 800, marginTop: '6px' }}>
            94.8%
          </div>
          <div style={{ fontSize: '0.75rem', color: '#10B981', marginTop: '4px' }}>
            High retention rate
          </div>
        </div>

      </div>

      {/* Main Analysis: Before vs After & Skill Mastery */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: '24px',
        marginBottom: '28px'
      }}>
        
        {/* Before vs After Visual Chart */}
        <div className="glass-panel-dark" style={{ padding: '24px', borderRadius: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <BarChart3 size={20} color="#00D2FF" />
            <h3 style={{ fontSize: '1.2rem', color: '#FFFFFF' }}>Pre-Test vs Post-Test Assessment</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {data.skillBreakdown.map((item, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '6px' }}>
                  <span style={{ color: '#F8FAFC', fontWeight: 600 }}>{item.skill}</span>
                  <span>
                    <span style={{ color: '#FFD700' }}>Pre: {item.before}%</span>
                    <span style={{ color: '#94A3B8', margin: '0 4px' }}>➔</span>
                    <strong style={{ color: '#10B981' }}>Post: {item.mastery}%</strong>
                  </span>
                </div>

                <div style={{ height: '10px', background: '#1E293B', borderRadius: '5px', overflow: 'hidden', position: 'relative' }}>
                  {/* Before bar */}
                  <div style={{
                    position: 'absolute',
                    height: '100%',
                    width: `${item.before}%`,
                    background: '#FFD700',
                    opacity: 0.6
                  }} />
                  {/* After mastery bar */}
                  <div style={{
                    position: 'absolute',
                    height: '100%',
                    width: `${item.mastery}%`,
                    background: 'linear-gradient(90deg, #00D2FF, #10B981)',
                    opacity: 0.85
                  }} />
                </div>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: '20px',
            padding: '12px',
            background: 'rgba(0,0,0,0.4)',
            borderRadius: '12px',
            display: 'flex',
            justifyContent: 'center',
            gap: '24px',
            fontSize: '0.8rem',
            flexWrap: 'wrap'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', background: '#FFD700', borderRadius: '3px' }} />
              <span style={{ color: '#FFD700' }}>Pre-Experiment Baseline</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', background: '#10B981', borderRadius: '3px' }} />
              <span style={{ color: '#10B981' }}>Post-Experiment Mastery</span>
            </div>
          </div>
        </div>

        {/* Common Misconceptions & Bugs Encountered */}
        <div className="glass-panel-dark" style={{ padding: '24px', borderRadius: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <AlertTriangle size={20} color="#FF3366" />
            <h3 style={{ fontSize: '1.2rem', color: '#FFFFFF' }}>Top Student Misconceptions</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {data.commonMistakes.map((mistake, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(255, 51, 102, 0.08)',
                  border: '1px solid rgba(255, 51, 102, 0.25)',
                  padding: '14px',
                  borderRadius: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#FF3366', fontWeight: 800 }}>
                    {mistake.world}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#F8FAFC', fontWeight: 600 }}>
                    {mistake.mistake}
                  </div>
                </div>

                <div style={{
                  background: 'rgba(0,0,0,0.4)',
                  padding: '6px 12px',
                  borderRadius: '12px',
                  fontFamily: 'var(--font-game)',
                  fontSize: '0.9rem',
                  color: '#FF3366'
                }}>
                  {mistake.count} students
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '16px', fontSize: '0.82rem', color: '#94A3B8', lineHeight: 1.4 }}>
            💡 <em>Tip for instructors: Spend 5 minutes reviewing closing HTML tags and CSS semicolons before running World 4.</em>
          </div>
        </div>

      </div>

      {/* Student Cohort Performance Table */}
      <div className="glass-panel-dark" style={{ padding: '24px', borderRadius: '24px' }}>
        <h3 style={{ fontSize: '1.2rem', color: '#FFFFFF', marginBottom: '16px' }}>
          Individual Student Progression
        </h3>

        <div className="responsive-table-container" style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table style={{ width: '100%', minWidth: '600px', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#94A3B8', fontSize: '0.8rem' }}>
                <th style={{ padding: '12px 8px' }}>STUDENT</th>
                <th style={{ padding: '12px 8px' }}>LEVEL</th>
                <th style={{ padding: '12px 8px' }}>XP SCORE</th>
                <th style={{ padding: '12px 8px' }}>PRE-TEST</th>
                <th style={{ padding: '12px 8px' }}>POST-TEST</th>
                <th style={{ padding: '12px 8px' }}>GROWTH</th>
                <th style={{ padding: '12px 8px' }}>TOP BADGE</th>
              </tr>
            </thead>
            <tbody>
              {data.recentStudentActivity.map((student, idx) => {
                const growth = student.postScore - student.preScore;
                return (
                  <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.9rem' }}>
                    <td style={{ padding: '12px 8px', display: 'flex', alignItems: 'center', gap: '8px', color: '#FFFFFF', fontWeight: 700 }}>
                      <span style={{ fontSize: '20px' }}>{student.avatar}</span>
                      <span>{student.name}</span>
                    </td>
                    <td style={{ padding: '12px 8px', color: '#00D2FF', fontWeight: 700 }}>
                      Lvl {student.level}
                    </td>
                    <td style={{ padding: '12px 8px', color: '#FFD700' }}>
                      ⚡ {student.xp}
                    </td>
                    <td style={{ padding: '12px 8px', color: '#94A3B8' }}>
                      {student.preScore}%
                    </td>
                    <td style={{ padding: '12px 8px', color: '#10B981', fontWeight: 800 }}>
                      {student.postScore}%
                    </td>
                    <td style={{ padding: '12px 8px', color: '#10B981' }}>
                      +{growth}%
                    </td>
                    <td style={{ padding: '12px 8px' }}>
                      <span style={{ background: 'rgba(168,85,247,0.2)', color: '#C084FC', padding: '4px 10px', borderRadius: '10px', fontSize: '0.75rem', fontWeight: 700 }}>
                        {student.badge}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
