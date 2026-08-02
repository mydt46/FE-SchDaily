import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import ScheduleCard from '../components/ScheduleCard';
import Button from '../components/Button';
import authApi from '../api/authApi';
import styles from './DashboardPage.module.css';

// Initial default set of premium cleaning tasks
const DEFAULT_TASKS = [
  // Daily
  { id: 'd1', label: 'Wash dishes & load dishwasher', completed: false, category: 'daily', area: 'Kitchen' },
  { id: 'd2', label: 'Wipe kitchen counters & stovetop', completed: false, category: 'daily', area: 'Kitchen' },
  { id: 'd3', label: 'Make the beds', completed: false, category: 'daily', area: 'Bedroom' },
  { id: 'd4', label: 'Take out trash & recycling', completed: false, category: 'daily', area: 'All Areas' },
  { id: 'd5', label: 'Quick sweep of high-traffic floors', completed: false, category: 'daily', area: 'Living Room' },
  
  // Weekly
  { id: 'w1', label: 'Mop all hard surface floors', completed: false, category: 'weekly', area: 'All Areas' },
  { id: 'w2', label: 'Clean and sanitize bathrooms', completed: false, category: 'weekly', area: 'Bathroom' },
  { id: 'w3', label: 'Dust furniture and shelves', completed: false, category: 'weekly', area: 'Living Room' },
  { id: 'w4', label: 'Wash bedsheets and bath towels', completed: false, category: 'weekly', area: 'Bedroom' },
  { id: 'w5', label: 'Vacuum carpets and rugs', completed: false, category: 'weekly', area: 'Living Room' },
  
  // Monthly
  { id: 'm1', label: 'Clean refrigerator shelves & drawers', completed: false, category: 'monthly', area: 'Kitchen' },
  { id: 'm2', label: 'Wipe down kitchen cabinet doors', completed: false, category: 'monthly', area: 'Kitchen' },
  { id: 'm3', label: 'Wash inside windows & sills', completed: false, category: 'monthly', area: 'All Areas' },
  { id: 'm4', label: 'Dust blinds and light fixtures', completed: false, category: 'monthly', area: 'Living Room' },
  { id: 'm5', label: 'Sanitize trash bins', completed: false, category: 'monthly', area: 'All Areas' },

  // Quarterly
  { id: 'q1', label: 'Wash curtains & clean blinds', completed: false, category: 'quarterly', area: 'Living Room' },
  { id: 'q2', label: 'Check and test smoke detectors', completed: false, category: 'quarterly', area: 'All Areas' },
  { id: 'q3', label: 'Deep clean under and behind furniture', completed: false, category: 'quarterly', area: 'Living Room' },
  { id: 'q4', label: 'Clean kitchen range hood filter', completed: false, category: 'quarterly', area: 'Kitchen' },

  // Bi-Annually
  { id: 'b1', label: 'Vacuum and rotate mattresses', completed: false, category: 'bi-annually', area: 'Bedroom' },
  { id: 'b2', label: 'Wash bed pillows and comforters', completed: false, category: 'bi-annually', area: 'Bedroom' },
  { id: 'b3', label: 'Clean window gutters & outer glass', completed: false, category: 'bi-annually', area: 'All Areas' },
  { id: 'b4', label: 'Clean and organize pantry & closets', completed: false, category: 'bi-annually', area: 'Kitchen' },

  // Annually
  { id: 'a1', label: 'Deep steam clean carpets and rugs', completed: false, category: 'annually', area: 'Living Room' },
  { id: 'a2', label: 'Clean behind stove & refrigerator', completed: false, category: 'annually', area: 'Kitchen' },
  { id: 'a3', label: 'Wash walls, baseboards & moldings', completed: false, category: 'annually', area: 'All Areas' },
  { id: 'a4', label: 'Inspect roof, chimney, & dryer vent', completed: false, category: 'annually', area: 'All Areas' },
];

const DashboardPage = () => {
  const navigate = useNavigate();

  // Component states
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('cleaning_tasks');
    return saved ? JSON.parse(saved) : DEFAULT_TASKS;
  });
  const [activeTab, setActiveTab] = useState('overview'); // overview, daily, weekly, monthly, quarterly, bi-annually, annually, settings
  const [selectedArea, setSelectedArea] = useState('All Areas');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [userName, setUserName] = useState('');

  // Get username on mount
  useEffect(() => {
    const name = localStorage.getItem('username') || 'Homeowner';
    setUserName(name);
  }, []);

  // Sync tasks to localstorage
  useEffect(() => {
    localStorage.setItem('cleaning_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleToggleTask = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch (err) {
      console.error('Logout API call failed, proceeding with local logout', err);
    } finally {
      // Clear all auth items
      localStorage.removeItem('token');
      localStorage.removeItem('username');
      navigate('/login');
    }
  };

  const handleResetTasks = () => {
    if (window.confirm('Are you sure you want to reset all tasks to incomplete?')) {
      setTasks((prevTasks) => prevTasks.map((t) => ({ ...t, completed: false })));
    }
  };

  const handleRestoreDefaults = () => {
    if (window.confirm('This will restore all default tasks and clear your custom changes. Proceed?')) {
      setTasks(DEFAULT_TASKS);
    }
  };

  // Helper to render active SVGs
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'daily':
        return (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        );
      case 'weekly':
        return (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        );
      case 'monthly':
        return (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
        );
      case 'quarterly':
        return (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
          </svg>
        );
      case 'bi-annually':
        return (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        );
      case 'annually':
        return (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        );
      default:
        return null;
    }
  };

  // Filter tasks based on area + category
  const getFilteredTasks = (category) => {
    return tasks.filter((task) => {
      const matchCategory = task.category === category;
      const matchArea = selectedArea === 'All Areas' || task.area === selectedArea || task.area === 'All Areas';
      return matchCategory && matchArea;
    });
  };

  // Calculate statistics across all active/filtered categories
  const totalTasksCount = tasks.length;
  const completedTasksCount = tasks.filter((t) => t.completed).length;
  const overallProgressPercent = totalTasksCount > 0 ? (completedTasksCount / totalTasksCount) * 100 : 0;

  // Render main body content based on the selected tab
  const renderContent = () => {
    if (activeTab === 'settings') {
      return (
        <section className={styles.settingsCard} aria-labelledby="settings-heading">
          <h2 id="settings-heading" className={styles.progressTitle}>Application Settings</h2>
          
          <div className={styles.settingsSection}>
            <h3 className={styles.settingsTitle}>Task Management</h3>
            <p className={styles.settingsDesc}>Reset completed checklists or restore original preset items.</p>
            <div className={styles.actionsContainer}>
              <Button variant="secondary" onClick={handleResetTasks}>
                Reset All Progress
              </Button>
              <Button variant="secondary" onClick={handleRestoreDefaults}>
                Restore Defaults
              </Button>
            </div>
          </div>

          <div className={styles.settingsSection}>
            <h3 className={styles.settingsTitle}>Backend Connection</h3>
            <p className={styles.settingsDesc}>Currently configured API endpoint for login verification.</p>
            <code style={{
              backgroundColor: 'var(--color-bg)',
              padding: '10px 16px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.85rem',
              display: 'inline-block',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-secondary)',
            }}>
              {import.meta.env.VITE_API_BASE_URL || 'http://localhost:8090/api'}
            </code>
          </div>
        </section>
      );
    }

    const categories = ['daily', 'weekly', 'monthly', 'quarterly', 'bi-annually', 'annually'];
    const activeCategories = activeTab === 'overview' ? categories : [activeTab];

    return (
      <>
        <div className={activeTab === 'overview' ? styles.grid : styles.singleCardView}>
          {activeCategories.map((cat) => {
            const catTasks = getFilteredTasks(cat);
            const displayTitle = cat.charAt(0).toUpperCase() + cat.slice(1);
            return (
              <ScheduleCard
                key={cat}
                title={displayTitle}
                icon={getCategoryIcon(cat)}
                tasks={catTasks}
                onToggleTask={handleToggleTask}
              />
            );
          })}
        </div>

        {activeTab === 'overview' && (
          <section className={styles.progressCard} aria-labelledby="overall-progress-heading">
            <div className={styles.progressInfo}>
              <h2 id="overall-progress-heading" className={styles.progressTitle}>Overall Progress</h2>
              <p className={styles.progressDesc}>
                Excellent work keeping your house fresh! Here is your total progress for the current cycles.
              </p>
              <div className={styles.statRow}>
                <div className={styles.statItem}>
                  <span className={styles.statValue}>{completedTasksCount}</span>
                  <span className={styles.statLabel}>Tasks Done</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statValue}>{totalTasksCount - completedTasksCount}</span>
                  <span className={styles.statLabel}>Remaining</span>
                </div>
              </div>
            </div>

            <div className={styles.radialProgressContainer}>
              <svg className={styles.radialSvg} viewBox="0 0 120 120">
                <circle className={styles.radialBg} cx="60" cy="60" r="50" />
                <circle
                  className={styles.radialFill}
                  cx="60"
                  cy="60"
                  r="50"
                  style={{
                    strokeDashoffset: 314.16 - (314.16 * overallProgressPercent) / 100,
                  }}
                />
              </svg>
              <span className={styles.radialPercentText}>
                {Math.round(overallProgressPercent)}%
              </span>
            </div>
          </section>
        )}
      </>
    );
  };

  return (
    <div className={styles.container}>
      {/* Backdrop overlay for closing mobile drawer */}
      <div
        className={`${styles.backdrop} ${isSidebarOpen ? styles.backdropOpen : ''}`}
        onClick={() => setIsSidebarOpen(false)}
      />

      <Sidebar
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          setIsSidebarOpen(false);
        }}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        userName={userName}
      />

      <main className={styles.mainContent}>
        <Header
          onMenuClick={() => setIsSidebarOpen(true)}
          onLogout={handleLogout}
          userName={userName}
        />

        <div className={styles.contentBody}>
          <header className={styles.heroSection}>
            <div className={styles.titleRow}>
              <div>
                <h1>Your Cleaning Schedule</h1>
                <p className={styles.subtitle}>Stay on top of a clean and organized home.</p>
              </div>

              {/* Only show area filter for schedule views */}
              {activeTab !== 'settings' && (
                <div className={styles.filterContainer}>
                  <label htmlFor="area-filter" className={styles.filterLabel}>
                    Filter by Area:
                  </label>
                  <div className={styles.selectWrapper}>
                    <select
                      id="area-filter"
                      className={styles.select}
                      value={selectedArea}
                      onChange={(e) => setSelectedArea(e.target.value)}
                    >
                      <option value="All Areas">All Areas</option>
                      <option value="Kitchen">Kitchen</option>
                      <option value="Bathroom">Bathroom</option>
                      <option value="Living Room">Living Room</option>
                      <option value="Bedroom">Bedroom</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </header>

          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
