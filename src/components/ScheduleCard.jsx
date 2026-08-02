import React from 'react';
import styles from './ScheduleCard.module.css';

const ScheduleCard = ({ title, icon, tasks = [], onToggleTask }) => {
  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <section className={styles.card} aria-labelledby={`card-title-${title.toLowerCase()}`}>
      <div className={styles.header}>
        <div className={styles.titleArea}>
          <div className={styles.icon} aria-hidden="true">
            {icon}
          </div>
          <h3 id={`card-title-${title.toLowerCase()}`} className={styles.title}>
            {title}
          </h3>
        </div>
        <span className={styles.progressText}>
          {completedCount} / {totalCount} completed
        </span>
      </div>

      <div className={styles.progressBarBg}>
        <div
          className={styles.progressBarFill}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className={styles.taskList}>
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`${styles.taskItem} ${task.completed ? styles.taskItemChecked : ''}`}
            onClick={() => onToggleTask(task.id)}
            role="checkbox"
            aria-checked={task.completed}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                onToggleTask(task.id);
              }
            }}
          >
            <div
              className={`${styles.checkboxContainer} ${task.completed ? styles.checkboxChecked : ''}`}
            >
              {task.completed && (
                <svg
                  className={styles.checkIcon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </div>
            <span
              className={`${styles.taskLabel} ${task.completed ? styles.taskLabelChecked : ''}`}
              title={task.label}
            >
              {task.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ScheduleCard;
