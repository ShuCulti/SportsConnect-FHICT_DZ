import { useState } from "react";

export function ProgressSystem() {
  const [userProgress, setUserProgress] = useState({
    profileComplete: 75,
    tasksCompleted: 3,
    totalTasks: 5,
    achievements: [
      { id: 1, title: "First Steps", desc: "Complete your profile", icon: "🚀", unlocked: true },
      { id: 2, title: "Task Master", desc: "Complete 5 tasks", icon: "⭐", unlocked: false, progress: 60 },
      { id: 3, title: "Consistent", desc: "Login 7 days in a row", icon: "🔥", unlocked: false, progress: 30 }
    ]
  });

  return (
    <div className="progress-system">
      {/* Profile Completion Progress */}
      <div className="progress-section">
        <h3 className="progress-tab-align">Profile Completion</h3>
        <ProgressBar progress={userProgress.profileComplete} />
      </div>

      {/* Task Progress */}
      <div className="progress-section">
        <h3 className="progress-tab-align">Tasks: {userProgress.tasksCompleted}/{userProgress.totalTasks}</h3>
        <ProgressBar progress={(userProgress.tasksCompleted / userProgress.totalTasks) * 100} />
      </div>

      {/* Achievements */}
      <div className="achievements-section">
        <h3 className="progress-tab-align">Achievements</h3>
        <div className="achievements-grid">
          {userProgress.achievements.map(achievement => (
            <AchievementBadge
              key={achievement.id}
              title={achievement.title}
              description={achievement.desc}
              icon={achievement.icon}
              unlocked={achievement.unlocked}
              progress={achievement.progress}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function AchievementBadge({ title, description, icon, unlocked, progress }) {
  return (
    <div className={`achievement-card ${unlocked ? 'unlocked' : 'locked'}`}>
      <div className="achievement-icon">
        {unlocked ? icon : '🔒'}
      </div>
      <div className="achievement-info">
        <h4>{title}</h4>
        <p>{description}</p>
        {!unlocked && progress > 0 && (
          <div className="achievement-progress">
            <div 
              className="achievement-progress-bar"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}
      </div>
      {unlocked && <span className="badge-unlocked">✓</span>}
    </div>
  );
}

function ProgressBar({ progress }) {
  return (
    <div className="progress-container">
      <div className="progress-label">
        Progress: {progress}%
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}
export function RecentActivityTab(){
    return(
        <div>
            
        </div>
    )
}