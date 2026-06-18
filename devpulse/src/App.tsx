import React, { useState, useEffect } from 'react';
import { 
  Activity, Layers, Zap, CheckCircle2, MessageSquare, Paperclip, Clock, 
  Plus, ChevronRight, ChevronLeft, Search, Bell, LogOut, Mail, Lock, 
  ArrowRight, Users, FolderKanban, Calendar, Shield, 
  TrendingUp, BarChart3, X, 
  Send, Upload, Image as ImageIcon, Filter, Check, ExternalLink, 
  Briefcase, AlertCircle, RefreshCw, Sparkles
} from 'lucide-react';

// ============================================================================
// 1. TYPES & INTERFACES
// ============================================================================

export type PriorityLevel = 'High' | 'Medium' | 'Low';
export type ColumnStatus = 'To Do' | 'In Progress' | 'Review' | 'Done';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  status: 'online' | 'busy' | 'offline';
}

export interface Comment {
  id: string;
  authorName: string;
  authorAvatar: string;
  text: string;
  timestamp: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: PriorityLevel;
  status: ColumnStatus;
  projectId: string;
  projectName: string;
  assignee: User;
  dueDate: string;
  comments: Comment[];
  attachmentUrl?: string;
  attachmentName?: string;
  tags: string[];
}

export interface Project {
  id: string;
  name: string;
  key: string;
  category: string;
  description: string;
  progress: number;
  icon: string;
  accentColor: string;
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  unread: boolean;
  type: 'alert' | 'update' | 'success' | 'info';
}

// ============================================================================
// 2. MOCK MIGRATION & PERSISTENT INITIAL DATA
// ============================================================================

const SAMPLE_TEAM_MEMBERS: User[] = [
  {
    id: 'usr_1',
    name: 'Alex Mercer',
    email: 'alex.mercer@company.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
    role: 'Product Lead',
    status: 'online',
  },
  {
    id: 'usr_2',
    name: 'Elena Rostova',
    email: 'elena.rostova@company.com',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=256&q=80',
    role: 'Lead UX Architect',
    status: 'online',
  },
  {
    id: 'usr_3',
    name: 'Marcus Vance',
    email: 'marcus.vance@company.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
    role: 'Senior DevOps Tech',
    status: 'online',
  },
  {
    id: 'usr_4',
    name: 'Sophia Chen',
    email: 'sophia.chen@company.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80',
    role: 'Full-Stack Engineer',
    status: 'busy',
  },
  {
    id: 'usr_5',
    name: 'Liam O\'Connor',
    email: 'liam.oconnor@company.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80',
    role: 'Backend Specialist',
    status: 'offline',
  },
  {
    id: 'usr_6',
    name: 'Zara Al-Mansoor',
    email: 'zara.almansoor@company.com',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&q=80',
    role: 'Security Engineer',
    status: 'online',
  }
];

const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj_1',
    name: 'PlateShare App',
    key: 'PLS',
    category: 'Full-Stack SaaS',
    description: 'Collaborative cloud ecosystem for recipe distribution, group ingredient lists, and meal planning pods.',
    progress: 78,
    icon: 'FolderKanban',
    accentColor: '#6366F1', // Indigo
  },
  {
    id: 'proj_2',
    name: 'DevPulse Telemetry Sync Engine',
    key: 'DPT',
    category: 'Core Infrastructure',
    description: 'High-frequency WebSocket data synchronization engine enabling 100% real-time multi-client updates.',
    progress: 92,
    icon: 'Zap',
    accentColor: '#10B981', // Emerald
  },
  {
    id: 'proj_3',
    name: 'Mobile iOS v4 Overhaul',
    key: 'MOB',
    category: 'Mobile Application',
    description: 'Re-architecting native mobile interfaces with pristine dark layouts and intuitive swipe gesture columns.',
    progress: 45,
    icon: 'Cpu',
    accentColor: '#EC4899', // Pink
  },
  {
    id: 'proj_4',
    name: 'Cloud Enterprise SSO Suite',
    key: 'SSO',
    category: 'Security Compliance',
    description: 'OAuth2 and SAML authentication modules with multi-factor biometric fallback for corporate tenants.',
    progress: 30,
    icon: 'Shield',
    accentColor: '#F59E0B', // Amber
  }
];

const SAMPLE_IMAGE_ASSETS = [
  {
    name: 'Dashboard Architecture Diagram',
    url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Mobile UI Wireframe System',
    url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Cloud Telemetry Database Cluster Schema',
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Executive SaaS Analytics Dashboard Prototype',
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  }
];

const INITIAL_TASKS: Task[] = [
  {
    id: 'task_1',
    title: 'Architect PlateShare Real-Time Ingredient Sync Engine',
    description: 'Implement distributed GraphQL subscriptions across edge servers to enable instantaneous collaborative shopping list modifications.',
    priority: 'High',
    status: 'In Progress',
    projectId: 'proj_1',
    projectName: 'PlateShare App',
    assignee: SAMPLE_TEAM_MEMBERS[2],
    dueDate: 'May 02, 2026',
    attachmentUrl: SAMPLE_IMAGE_ASSETS[2].url,
    attachmentName: SAMPLE_IMAGE_ASSETS[2].name,
    tags: ['GraphQL', 'Backend', 'WebSockets'],
    comments: [
      {
        id: 'c_1',
        authorName: 'Elena Rostova',
        authorAvatar: SAMPLE_TEAM_MEMBERS[1].avatar,
        text: 'The WebSocket failover payloads are looking extremely solid. Tested under 10k simulated concurrent client drops with zero data loss.',
        timestamp: 'Yesterday at 3:15 PM'
      },
      {
        id: 'c_2',
        authorName: 'Marcus Vance',
        authorAvatar: SAMPLE_TEAM_MEMBERS[2].avatar,
        text: 'Agreed. Proceeding to wrap up the automated unit tests before merging into the PlateShare deployment pod.',
        timestamp: 'Today at 9:30 AM'
      }
    ]
  },
  {
    id: 'task_2',
    title: 'Design Premium Dark Theme UI Component Tokens',
    description: 'Create definitive color tokens (#0F131A background guardrails) and accessibility-contrast guidelines for all interactive cards and modals.',
    priority: 'High',
    status: 'Review',
    projectId: 'proj_1',
    projectName: 'PlateShare App',
    assignee: SAMPLE_TEAM_MEMBERS[1],
    dueDate: 'May 05, 2026',
    attachmentUrl: SAMPLE_IMAGE_ASSETS[1].url,
    attachmentName: SAMPLE_IMAGE_ASSETS[1].name,
    tags: ['UI/UX', 'Figma', 'Design System'],
    comments: [
      {
        id: 'c_3',
        authorName: 'Alex Mercer',
        authorAvatar: SAMPLE_TEAM_MEMBERS[0].avatar,
        text: 'The 100% solid non-transparent background colors have eliminated all our previous text bleed issues. Pristine work Elena!',
        timestamp: 'Today at 10:45 AM'
      }
    ]
  },
  {
    id: 'task_3',
    title: 'Migrate File Attachment Vault to Secure S3 Storage Pods',
    description: 'Upgrade multipart upload controllers with AES-256 server-side encryption to guarantee strict enterprise compliance.',
    priority: 'Medium',
    status: 'In Progress',
    projectId: 'proj_2',
    projectName: 'DevPulse Telemetry Sync Engine',
    assignee: SAMPLE_TEAM_MEMBERS[4],
    dueDate: 'May 10, 2026',
    tags: ['AWS', 'Security', 'Storage'],
    comments: []
  },
  {
    id: 'task_4',
    title: 'Integrate Dynamic Automated Task Velocity Reports',
    description: 'Calculate real-time operational velocity and burndown statistics across the 10K+ active management desk tasks.',
    priority: 'Medium',
    status: 'To Do',
    projectId: 'proj_2',
    projectName: 'DevPulse Telemetry Sync Engine',
    assignee: SAMPLE_TEAM_MEMBERS[0],
    dueDate: 'May 14, 2026',
    attachmentUrl: SAMPLE_IMAGE_ASSETS[3].url,
    attachmentName: SAMPLE_IMAGE_ASSETS[3].name,
    tags: ['Analytics', 'Telemetry'],
    comments: []
  },
  {
    id: 'task_5',
    title: 'Execute Penetration Testing on Enterprise Login SSO Gateway',
    description: 'Hire third-party security auditors to run automated and manual exploit scripts against our biometric and OAuth2 endpoints.',
    priority: 'High',
    status: 'To Do',
    projectId: 'proj_4',
    projectName: 'Cloud Enterprise SSO Suite',
    assignee: SAMPLE_TEAM_MEMBERS[5],
    dueDate: 'May 18, 2026',
    tags: ['Security', 'Audit', 'Compliance'],
    comments: []
  },
  {
    id: 'task_6',
    title: 'Implement Interactive Native Swipe Gestures for Mobile Kanban',
    description: 'Build hyper-responsive fluid drag-and-drop state modifiers for iOS and Android task cards using React Native Reanimated.',
    priority: 'Medium',
    status: 'Review',
    projectId: 'proj_3',
    projectName: 'Mobile iOS v4 Overhaul',
    assignee: SAMPLE_TEAM_MEMBERS[3],
    dueDate: 'May 08, 2026',
    tags: ['Mobile', 'iOS', 'React Native'],
    comments: [
      {
        id: 'c_4',
        authorName: 'Sophia Chen',
        authorAvatar: SAMPLE_TEAM_MEMBERS[3].avatar,
        text: 'Added haptic vibration feedback whenever a card successfully registers a column transition.',
        timestamp: '2 days ago'
      }
    ]
  },
  {
    id: 'task_7',
    title: 'Deploy Automated Database Query Index Optimizers',
    description: 'Analyze slow query logs during peak load traffic and construct compound multi-region Postgres database indexes.',
    priority: 'High',
    status: 'Done',
    projectId: 'proj_2',
    projectName: 'DevPulse Telemetry Sync Engine',
    assignee: SAMPLE_TEAM_MEMBERS[4],
    dueDate: 'Apr 25, 2026',
    tags: ['Postgres', 'SQL', 'Performance'],
    comments: []
  },
  {
    id: 'task_8',
    title: 'Publish Self-Serve Interactive API Documentation Portal',
    description: 'Build fully documented Swagger endpoints allowing developer tenants to programmatically construct tasks and group projects.',
    priority: 'Low',
    status: 'Done',
    projectId: 'proj_1',
    projectName: 'PlateShare App',
    assignee: SAMPLE_TEAM_MEMBERS[0],
    dueDate: 'Apr 28, 2026',
    attachmentUrl: SAMPLE_IMAGE_ASSETS[0].url,
    attachmentName: SAMPLE_IMAGE_ASSETS[0].name,
    tags: ['API', 'Documentation', 'DevRel'],
    comments: []
  }
];

const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  {
    id: 'notif_1',
    title: 'Task Status Migrated',
    message: 'Elena Rostova updated "Design Premium Dark Theme" to Review status.',
    timestamp: '10 mins ago',
    unread: true,
    type: 'success',
  },
  {
    id: 'notif_2',
    title: 'PlateShare Milestone Verified',
    message: 'Marcus Vance committed 5 new telemetry modules to PlateShare App repo.',
    timestamp: '1 hour ago',
    unread: true,
    type: 'update',
  },
  {
    id: 'notif_3',
    title: '100% Real-time Sync Validated',
    message: 'System automated telemetry synchronization completed across all 5 global server regions.',
    timestamp: '3 hours ago',
    unread: false,
    type: 'info',
  }
];

// SIMULATED LIVE NETWORK ALERTS FOR EVENT SIMULATION
const SIMULATED_ALERT_MESSAGES = [
  { title: 'Project Workspace Modified', message: 'Sarah executed real-time telemetry updates in PlateShare App.', type: 'update' as const },
  { title: 'New Attachment Locked', message: 'Sophia uploaded a high-res mobile wireframe to Mobile iOS v4 Overhaul.', type: 'success' as const },
  { title: 'Task Comment Appended', message: 'Marcus Vance left feedback on "Architect PlateShare Real-Time Engine".', type: 'info' as const },
  { title: 'Security Audit Snapshot', message: 'Zara completed automated OAuth session token diagnostics. Status: Secure.', type: 'success' as const },
  { title: 'High-Velocity Load Peak', message: 'Continuous delivery engine processed 1,420 dynamic task executions.', type: 'update' as const }
];

// ============================================================================
// 3. MASTER APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // --- SESSION STATE ---
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('devpulse_auth_session') === 'true';
  });
  const [authEmail, setAuthEmail] = useState<string>('alex.mercer@company.com');
  const [authPassword, setAuthPassword] = useState<string>('••••••••••••');
  const [rememberWorkspace, setRememberWorkspace] = useState<boolean>(true);
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  const [authLoadingMessage, setAuthLoadingMessage] = useState<string>('Authenticating access...');

  // --- WORKSPACE & NAVIGATION STATE ---
  const [activeProjectKey, setActiveProjectKey] = useState<string>(() => {
    return localStorage.getItem('devpulse_active_project') || 'all';
  });
  const [activeWorkspaceView, setActiveWorkspaceView] = useState<'kanban' | 'analytics' | 'files' | 'team'>('kanban');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [assigneeFilter, setAssigneeFilter] = useState<string>('All');

  // --- APPLICATION FULL-STACK DATA STATE (Persistent LocalStorage Sync) ---
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('devpulse_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('devpulse_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [notifications, setNotifications] = useState<SystemNotification[]>(() => {
    const saved = localStorage.getItem('devpulse_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });
  const [isNotifDropdownOpen, setIsNotifDropdownOpen] = useState<boolean>(false);

  // --- INTERACTIVE MODALS & DRAWERS ---
  const [isNewTaskModalOpen, setIsNewTaskModalOpen] = useState<boolean>(false);
  const [newTaskDefaultColumn, setNewTaskDefaultColumn] = useState<ColumnStatus>('To Do');
  
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState<boolean>(false);
  const [selectedDeepDiveTask, setSelectedDeepDiveTask] = useState<Task | null>(null);

  // --- NEW TASK FORM STATE ---
  const [newTitle, setNewTitle] = useState<string>('');
  const [newDesc, setNewDesc] = useState<string>('');
  const [newPriority, setNewPriority] = useState<PriorityLevel>('Medium');
  const [newTargetProjId, setNewTargetProjId] = useState<string>('proj_1');
  const [newAssigneeId, setNewAssigneeId] = useState<string>('usr_1');
  const [newDueDate, setNewDueDate] = useState<string>('May 28, 2026');
  const [newSelectedAsset, setNewSelectedAsset] = useState<{ name: string; url: string } | null>(null);
  const [newTagInput, setNewTagInput] = useState<string>('Development');

  // --- NEW PROJECT FORM STATE ---
  const [newProjName, setNewProjName] = useState<string>('');
  const [newProjKey, setNewProjKey] = useState<string>('');
  const [newProjCategory, setNewProjCategory] = useState<string>('Full-Stack SaaS');
  const [newProjDesc, setNewProjDesc] = useState<string>('');
  const [newProjColor, setNewProjColor] = useState<string>('#6366F1');

  // --- COMMENTS FORM STATE ---
  const [commentInput, setCommentInput] = useState<string>('');

  // --------------------------------------------------------------------------
  // LOCAL STORAGE SYNCHRONIZATION EFFECT HOOKS
  // --------------------------------------------------------------------------
  useEffect(() => {
    localStorage.setItem('devpulse_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('devpulse_tasks', JSON.stringify(tasks));
    if (selectedDeepDiveTask) {
      const updatedMatch = tasks.find(t => t.id === selectedDeepDiveTask.id);
      if (updatedMatch) setSelectedDeepDiveTask(updatedMatch);
    }
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('devpulse_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('devpulse_active_project', activeProjectKey);
  }, [activeProjectKey]);

  // --------------------------------------------------------------------------
  // LIVE SYSTEM NOTIFICATIONS EVENT SIMULATION (Every 45 seconds)
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (!isAuthenticated) return;

    const notifInterval = setInterval(() => {
      const randomEvent = SIMULATED_ALERT_MESSAGES[Math.floor(Math.random() * SIMULATED_ALERT_MESSAGES.length)];
      
      const newSystemNotif: SystemNotification = {
        id: `notif_${Date.now()}`,
        title: randomEvent.title,
        message: randomEvent.message,
        timestamp: 'Just now',
        unread: true,
        type: randomEvent.type,
      };

      setNotifications(prev => [newSystemNotif, ...prev.slice(0, 19)]);
    }, 45000);

    return () => clearInterval(notifInterval);
  }, [isAuthenticated]);

  // --------------------------------------------------------------------------
  // AUTH GATEWAY INTERACTIVE HANDLERS
  // --------------------------------------------------------------------------
  const executeLoginWorkflow = (e?: React.FormEvent, customMsg = 'Accessing Management Desk...') => {
    if (e) e.preventDefault();
    setAuthLoadingMessage(customMsg);
    setAuthLoading(true);

    setTimeout(() => {
      localStorage.setItem('devpulse_auth_session', 'true');
      setIsAuthenticated(true);
      setAuthLoading(false);
    }, 1500);
  };

  const handleSignOut = () => {
    localStorage.removeItem('devpulse_auth_session');
    setIsAuthenticated(false);
    setActiveWorkspaceView('kanban');
  };

  // --------------------------------------------------------------------------
  // KANBAN & TASK MIGRATION STATE MODIFIER HANDLERS
  // --------------------------------------------------------------------------
  const handleShiftTaskColumn = (taskId: string, targetStatus: ColumnStatus, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const updated = { ...t, status: targetStatus };
        
        // Push realistic audit update
        const updatedNotif: SystemNotification = {
          id: `notif_${Date.now()}`,
          title: 'Task Pipeline Migrated',
          message: `Alex Mercer moved "${t.title}" to ${targetStatus}.`,
          timestamp: 'Just now',
          unread: true,
          type: 'success',
        };
        setNotifications(n => [updatedNotif, ...n]);
        return updated;
      }
      return t;
    }));
  };

  const executeInlineShift = (taskId: string, currentStatus: ColumnStatus, direction: 'prev' | 'next', e: React.MouseEvent) => {
    e.stopPropagation();
    const sequence: ColumnStatus[] = ['To Do', 'In Progress', 'Review', 'Done'];
    const idx = sequence.indexOf(currentStatus);
    const nextIdx = direction === 'next' ? idx + 1 : idx - 1;

    if (nextIdx >= 0 && nextIdx < sequence.length) {
      handleShiftTaskColumn(taskId, sequence[nextIdx]);
    }
  };

  // --------------------------------------------------------------------------
  // TASK CONSTRUCTION MODAL & FORM HANDLERS
  // --------------------------------------------------------------------------
  const triggerOpenConstructTask = (columnHint: ColumnStatus = 'To Do') => {
    setNewTaskDefaultColumn(columnHint);
    setNewTitle('');
    setNewDesc('');
    setNewPriority('Medium');
    setNewTargetProjId(activeProjectKey === 'all' ? projects[0]?.id || 'proj_1' : activeProjectKey);
    setNewAssigneeId('usr_1');
    setNewDueDate('Jun 15, 2026');
    setNewSelectedAsset(null);
    setNewTagInput('Management Desk');
    setIsNewTaskModalOpen(true);
  };

  const handleConstructTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const targetProj = projects.find(p => p.id === newTargetProjId) || projects[0] || { id: 'proj_1', name: 'PlateShare App' };
    const assignedUser = SAMPLE_TEAM_MEMBERS.find(u => u.id === newAssigneeId) || SAMPLE_TEAM_MEMBERS[0];

    const constructedTask: Task = {
      id: `task_${Date.now()}`,
      title: newTitle.trim(),
      description: newDesc.trim() || 'Constructed enterprise operational milestone.',
      priority: newPriority,
      status: newTaskDefaultColumn,
      projectId: targetProj.id,
      projectName: targetProj.name,
      assignee: assignedUser,
      dueDate: newDueDate || 'Late 2026',
      attachmentUrl: newSelectedAsset ? newSelectedAsset.url : undefined,
      attachmentName: newSelectedAsset ? newSelectedAsset.name : undefined,
      tags: newTagInput ? newTagInput.split(',').map(t => t.trim()).filter(Boolean) : ['Workspace'],
      comments: [],
    };

    setTasks(prev => [constructedTask, ...prev]);

    // Push notification
    const newNotif: SystemNotification = {
      id: `notif_${Date.now()}`,
      title: 'Task Card Created',
      message: `Alex Mercer constructed "${constructedTask.title}" in ${targetProj.name}.`,
      timestamp: 'Just now',
      unread: true,
      type: 'success',
    };
    setNotifications(n => [newNotif, ...n]);

    setIsNewTaskModalOpen(false);
  };

  // --------------------------------------------------------------------------
  // PROJECT CONSTRUCTION HANDLERS
  // --------------------------------------------------------------------------
  const handleConstructProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjName.trim()) return;

    const cleanKey = newProjKey.trim() ? newProjKey.trim().toUpperCase() : newProjName.substring(0, 3).toUpperCase();

    const constructedProject: Project = {
      id: `proj_${Date.now()}`,
      name: newProjName.trim(),
      key: cleanKey,
      category: newProjCategory || 'Workspace Pod',
      description: newProjDesc.trim() || 'Collaborative team management pod established in DevPulse.',
      progress: 0,
      icon: 'FolderKanban',
      accentColor: newProjColor || '#6366F1',
    };

    setProjects(prev => [...prev, constructedProject]);
    setActiveProjectKey(constructedProject.id);

    // Push notification
    const newNotif: SystemNotification = {
      id: `notif_${Date.now()}`,
      title: 'Group Project Created',
      message: `Alex Mercer initialized group project "${constructedProject.name}".`,
      timestamp: 'Just now',
      unread: true,
      type: 'success',
    };
    setNotifications(n => [newNotif, ...n]);

    setNewProjName('');
    setNewProjKey('');
    setNewProjDesc('');
    setIsNewProjectModalOpen(false);
  };

  // --------------------------------------------------------------------------
  // COMMENTS HANDLER FOR DEEP-DIVE RIGHT DRAWER
  // --------------------------------------------------------------------------
  const handleAppendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim() || !selectedDeepDiveTask) return;

    const newCommentToken: Comment = {
      id: `comment_${Date.now()}`,
      authorName: 'Alex Mercer',
      authorAvatar: SAMPLE_TEAM_MEMBERS[0].avatar,
      text: commentInput.trim(),
      timestamp: 'Just now',
    };

    setTasks(prev => prev.map(t => {
      if (t.id === selectedDeepDiveTask.id) {
        const updatedTask = {
          ...t,
          comments: [...t.comments, newCommentToken]
        };
        setSelectedDeepDiveTask(updatedTask);
        return updatedTask;
      }
      return t;
    }));

    setCommentInput('');
  };

  // --------------------------------------------------------------------------
  // ACTIVE FILTER LOGIC
  // --------------------------------------------------------------------------
  const filteredTasks = tasks.filter(t => {
    const activeProjMatch = activeProjectKey === 'all' || t.projectId === activeProjectKey;
    const priorityMatch = priorityFilter === 'All' || t.priority === priorityFilter;
    const assigneeMatch = assigneeFilter === 'All' || t.assignee.id === assigneeFilter;
    const searchMatch = searchTerm === '' || 
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
      t.projectName.toLowerCase().includes(searchTerm.toLowerCase());

    return activeProjMatch && priorityMatch && assigneeMatch && searchMatch;
  });

  const selectedProjectInfo = activeProjectKey === 'all' 
    ? { name: 'All Group Projects Workspace', description: 'Complete unified view of all multi-team tasks and operations.', progress: 62 }
    : projects.find(p => p.id === activeProjectKey) || { name: 'PlateShare App', description: 'Collaborative cloud ecosystem for recipe distribution.', progress: 78 };

  const unreadNotifCount = notifications.filter(n => n.unread).length;

  const activeColumns: ColumnStatus[] = ['To Do', 'In Progress', 'Review', 'Done'];

  // Utility to render priority badges beautifully
  const renderPriorityBadgeToken = (prio: PriorityLevel) => {
    switch (prio) {
      case 'High':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#7F1D1D] text-[#FCA5A5] border border-[#991B1B]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FCA5A5] animate-pulse" />
            High Priority
          </span>
        );
      case 'Medium':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#1E3A8A] text-[#93C5FD] border border-[#1D4ED8]">
            Medium
          </span>
        );
      case 'Low':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#334155] text-[#CBD5E1] border border-[#475569]">
            Low
          </span>
        );
    }
  };

  // ==========================================================================
  // RENDER: 3A. INTERACTIVE AUTH GATEWAY (Landing Screen Matching Image 1)
  // ==========================================================================
  if (!isAuthenticated) {
    return (
      <div className="relative min-h-screen w-full bg-[#0F131A] text-slate-100 flex flex-col justify-between overflow-x-hidden antialiased selection:bg-indigo-600 selection:text-white">
        
        {/* Absolutely solid visual backdrops */}
        <div className="absolute inset-0 bg-[#0F131A] pointer-events-none" />

        {/* Premium Loading Spinner State Overlay */}
        {authLoading && (
          <div className="fixed inset-0 z-50 bg-[#0F131A] flex flex-col items-center justify-center p-6 space-y-6 animate-fadeIn">
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 rounded-2xl bg-indigo-600/20 border-2 border-indigo-500 animate-pulse" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Activity className="w-10 h-10 text-indigo-400 animate-spin" />
              </div>
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold tracking-tight text-white">Initializing Unified Workspace...</h3>
              <p className="text-sm font-mono text-indigo-400">{authLoadingMessage}</p>
            </div>
            <div className="w-64 h-1.5 bg-[#1A212E] rounded-full overflow-hidden border border-[#263144]">
              <div className="w-full h-full bg-gradient-to-r from-indigo-500 to-emerald-400 animate-pulse" />
            </div>
          </div>
        )}

        {/* --- Top Navbar --- */}
        <header className="relative z-20 w-full max-w-7xl mx-auto px-6 pt-8 pb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-indigo-600 text-white font-black shadow-lg border border-indigo-400">
              <Activity className="w-6 h-6 stroke-[2.5]" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-white">
              DevPulse Suite
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-[#141923] border border-[#263144] text-slate-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              100% Operational
            </span>
            <button
              onClick={() => executeLoginWorkflow(undefined, 'Loading Express Live Demo...')}
              className="text-sm font-semibold text-slate-300 hover:text-white bg-[#1A212E] hover:bg-[#243042] border border-[#263144] px-4 py-2 rounded-xl transition-all cursor-pointer"
            >
              Express Live Demo
            </button>
          </div>
        </header>

        {/* --- Main Content Split Area --- */}
        <main className="relative z-10 max-w-7xl mx-auto w-full px-6 py-12 flex-1 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* Left Side Branding & Premium Headlines */}
          <div className="flex-1 max-w-2xl flex flex-col justify-center space-y-8 lg:pr-6 text-left">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141923] border border-[#263144] text-indigo-400 text-xs font-bold uppercase tracking-wider w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Unified SaaS Project Architecture</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Manage your team's projects and tasks in one unified workspace.
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-xl">
              Create group projects, track progress with dynamic Kanban boards, share file attachments, and collaborate with your team in real-time.
            </p>

            {/* Premium Solid Bottom Stats Boxes (100% Solid Backdrop #141923) */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              {/* Stat Box 1 */}
              <div className="bg-[#141923] border border-[#263144] hover:border-indigo-500 p-6 rounded-2xl transition-all flex flex-col justify-between shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1A212E] border border-[#324056] flex items-center justify-center text-indigo-400">
                    <Layers className="w-6 h-6 stroke-[2]" />
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-[#1A212E] text-slate-300 border border-[#263144]">
                    Scale Verified
                  </span>
                </div>
                <div>
                  <div className="text-3xl font-black tracking-tight text-white mb-1">
                    10K+ Active Tasks
                  </div>
                  <div className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                    Continuous Delivery Pods
                  </div>
                </div>
              </div>

              {/* Stat Box 2 */}
              <div className="bg-[#141923] border border-[#263144] hover:border-emerald-500 p-6 rounded-2xl transition-all flex flex-col justify-between shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1A212E] border border-[#324056] flex items-center justify-center text-emerald-400">
                    <Zap className="w-6 h-6 stroke-[2]" />
                  </div>
                  <span className="flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-md bg-[#1A212E] text-emerald-400 border border-[#263144]">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    Zero Latency
                  </span>
                </div>
                <div>
                  <div className="text-3xl font-black tracking-tight text-white mb-1">
                    100% Real-time Sync
                  </div>
                  <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                    Distributed Live WebSockets
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Side Auth Card (100% Solid Backdrop #141923) */}
          <div className="w-full max-w-md">
            <div className="bg-[#141923] border-2 border-[#263144] rounded-3xl p-8 shadow-2xl text-left space-y-6">
              
              <div>
                <h2 className="text-2xl font-extrabold text-white tracking-tight mb-2">
                  Sign in to access your dashboard workspace.
                </h2>
                <p className="text-sm text-slate-400">
                  Secure login gate for management desk orchestrators.
                </p>
              </div>

              <form onSubmit={(e) => executeLoginWorkflow(e)} className="space-y-5">
                
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Work Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full pl-10 pr-4 py-3.5 bg-[#0F131A] border border-[#263144] focus:border-indigo-500 rounded-xl text-sm text-white focus:outline-none transition-all font-semibold"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label htmlFor="password" className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => alert('Demo Account Pre-Configured. Simply click "Access Management Desk" to continue!')}
                      className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-semibold cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      id="password"
                      type="password"
                      required
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-4 py-3.5 bg-[#0F131A] border border-[#263144] focus:border-indigo-500 rounded-xl text-sm text-white focus:outline-none transition-all font-semibold"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between py-1">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberWorkspace}
                      onChange={(e) => setRememberWorkspace(e.target.checked)}
                      className="w-4 h-4 rounded bg-[#0F131A] border-[#263144] text-indigo-600 focus:ring-0"
                    />
                    <span className="text-xs font-semibold text-slate-300">Remember workspace</span>
                  </label>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#1A212E] text-indigo-400 border border-[#263144]">
                    SSO Enabled
                  </span>
                </div>

                {/* --- Exactly requested Form Button --- */}
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-4 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm shadow-xl flex items-center justify-center gap-2.5 transition-all cursor-pointer border border-indigo-400 active:scale-[0.99]"
                >
                  <span>Access Management Desk</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>

                {/* --- Social / Express Gateway requested --- */}
                <div className="relative flex items-center justify-center pt-2 pb-2">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#263144]" /></div>
                  <div className="relative px-3 bg-[#141923] text-xs font-semibold text-slate-500 uppercase tracking-wider">Or</div>
                </div>

                <button
                  type="button"
                  onClick={() => executeLoginWorkflow(undefined, 'Authenticating via Google SSO...')}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#1A212E] hover:bg-[#243042] text-white font-bold text-xs border border-[#263144] flex items-center justify-center gap-3 transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => executeLoginWorkflow(undefined, 'Express Workspace Initialized.')}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:underline cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                    <span>Demo Gateway: Instant One-Click Sign In</span>
                  </button>
                </div>

              </form>

            </div>

            <div className="mt-6 flex items-center justify-center gap-6 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-slate-400" />
                SOC-2 Type II Certified
              </span>
              <span className="flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-slate-400" />
                End-to-End Encrypted
              </span>
            </div>

          </div>

        </main>

        {/* --- Landing Footer --- */}
        <footer className="relative z-20 w-full max-w-7xl mx-auto px-6 py-6 border-t border-[#263144] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500">
          <div>
            © 2026 DevPulse Suite, Inc. All rights reserved. Professional Project SaaS Orchestration.
          </div>
          <div className="flex items-center gap-6 font-semibold">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Statement</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-300 transition-colors">System Security</a>
            <a href="#" className="hover:text-slate-300 transition-colors">API Directory</a>
          </div>
        </footer>

      </div>
    );
  }

  // ==========================================================================
  // RENDER: 3B. MAIN WORKSPACE DASHBOARD
  // ==========================================================================
  return (
    <div className="min-h-screen w-full bg-[#0F131A] text-slate-100 flex flex-col font-sans antialiased selection:bg-indigo-600 selection:text-white overflow-x-hidden">
      
      {/* --- TOP WORKSPACE HEADER (100% Solid Backdrop #141923) --- */}
      <header className="sticky top-0 z-40 w-full bg-[#141923] border-b border-[#263144] h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        
        {/* Brand Left */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div 
            onClick={() => { setActiveWorkspaceView('kanban'); setActiveProjectKey('all'); }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 text-white font-black shadow-md border border-indigo-400 group-hover:scale-105 transition-transform">
              <Activity className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight text-white">DevPulse Suite</span>
              <span className="hidden md:inline-block text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#1A212E] text-indigo-400 border border-[#263144] uppercase">
                Management Desk
              </span>
            </div>
          </div>

          {/* Active Project Switcher Dropdown in Header */}
          <div className="hidden lg:flex items-center gap-2 pl-6 border-l border-[#263144]">
            <FolderKanban className="w-4 h-4 text-slate-400" />
            <select
              value={activeProjectKey}
              onChange={(e) => setActiveProjectKey(e.target.value)}
              className="bg-[#1A212E] text-white text-xs font-bold px-3 py-2 rounded-xl border border-[#263144] focus:border-indigo-500 focus:outline-none cursor-pointer"
            >
              <option value="all">🌐 All Group Projects ({projects.length})</option>
              {projects.map(p => (
                <option key={p.id} value={p.id}>📁 {p.name} ({p.key})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Center Global Interactive Search */}
        <div className="flex-1 max-w-md hidden sm:block mx-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search tasks, descriptions, or tags (#GraphQL)..."
              className="w-full pl-10 pr-4 py-2 bg-[#0F131A] border border-[#263144] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all font-semibold"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Right Header Controls: Notification Event Simulator & User Profile */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* --- Live System Notifications Event Simulation --- */}
          <div className="relative">
            <button
              onClick={() => setIsNotifDropdownOpen(!isNotifDropdownOpen)}
              className="relative p-2.5 rounded-xl bg-[#1A212E] hover:bg-[#243042] border border-[#263144] text-slate-300 hover:text-white transition-all cursor-pointer"
              title="System Notifications Desk"
            >
              <Bell className="w-5 h-5 stroke-[2]" />
              {unreadNotifCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-600 border-2 border-[#141923] text-white text-[10px] font-black flex items-center justify-center animate-pulse">
                  {unreadNotifCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown Panel (100% Solid Backdrop #141923) */}
            {isNotifDropdownOpen && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-[#141923] border-2 border-[#263144] rounded-3xl shadow-2xl py-4 z-50 text-left animate-fadeIn">
                <div className="px-5 pb-3 border-b border-[#263144] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-indigo-400" />
                    <span className="font-extrabold text-sm text-white">Live System Network Alerts</span>
                  </div>
                  <button
                    onClick={() => {
                      setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
                    }}
                    className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer"
                  >
                    Mark all read
                  </button>
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-[#263144]">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-500 font-semibold">
                      No live network alerts active.
                    </div>
                  ) : (
                    notifications.map(notif => (
                      <div 
                        key={notif.id}
                        onClick={() => {
                          setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, unread: false } : n));
                        }}
                        className={`p-4 transition-colors cursor-pointer flex items-start gap-3 ${
                          notif.unread ? 'bg-[#1A212E]/90 hover:bg-[#243042]' : 'hover:bg-[#1A212E]/50'
                        }`}
                      >
                        <div className="mt-1">
                          {notif.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                          {notif.type === 'update' && <Activity className="w-4 h-4 text-blue-400 animate-pulse" />}
                          {notif.type === 'alert' && <AlertCircle className="w-4 h-4 text-rose-400" />}
                          {notif.type === 'info' && <Clock className="w-4 h-4 text-indigo-400" />}
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className={`font-bold ${notif.unread ? 'text-white' : 'text-slate-300'}`}>{notif.title}</span>
                            <span className="text-[10px] text-slate-500 font-mono">{notif.timestamp}</span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">{notif.message}</p>
                        </div>
                        {notif.unread && (
                          <span className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0 animate-ping" />
                        )}
                      </div>
                    ))
                  )}
                </div>

                <div className="px-5 pt-3 border-t border-[#263144] text-center">
                  <div className="text-[11px] font-mono text-slate-500 flex items-center justify-center gap-1.5">
                    <RefreshCw className="w-3 h-3 animate-spin text-indigo-400" />
                    <span>Event simulation generates new alerts every 45s</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick sync token */}
          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1A212E] border border-[#263144] text-xs font-mono font-bold">
            <span className="text-emerald-400">● 100% Sync</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-300">{tasks.length} Pods</span>
          </div>

          {/* User Avatar & Logout */}
          <div className="flex items-center gap-3 pl-3 border-l border-[#263144]">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <img
                  src={SAMPLE_TEAM_MEMBERS[0].avatar}
                  alt={SAMPLE_TEAM_MEMBERS[0].name}
                  className="w-9 h-9 rounded-xl object-cover border-2 border-indigo-500 shadow-md"
                />
                <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#141923]" />
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-xs font-extrabold text-white leading-tight">{SAMPLE_TEAM_MEMBERS[0].name}</div>
                <div className="text-[10px] text-indigo-400 font-semibold">{SAMPLE_TEAM_MEMBERS[0].role}</div>
              </div>
            </div>

            <button
              onClick={handleSignOut}
              className="p-2.5 rounded-xl bg-[#1A212E] hover:bg-rose-600 border border-[#263144] hover:border-rose-500 text-slate-400 hover:text-white transition-all cursor-pointer"
              title="Sign Out to Interactive Gateway"
            >
              <LogOut className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

        </div>

      </header>

      {/* --- WORKSPACE BODY SPLIT --- */}
      <div className="flex-1 flex w-full relative">
        
        {/* --- LEFT SIDEBAR: WORKSPACE NAVIGATION (100% Solid Backdrop #141923) --- */}
        <aside className="w-64 lg:w-72 bg-[#141923] border-r border-[#263144] flex-shrink-0 flex flex-col justify-between p-4 hidden md:flex min-h-[calc(100vh-4rem)]">
          
          <div className="space-y-6">
            
            {/* View Navigation Switcher Links */}
            <div className="space-y-1">
              <div className="px-3 py-2 text-[11px] font-black uppercase text-slate-500 tracking-wider">
                Management Desk Views
              </div>

              {[
                { id: 'kanban', label: 'Dynamic Kanban Board', icon: FolderKanban, count: tasks.length },
                { id: 'analytics', label: 'Project Analytics', icon: BarChart3, count: projects.length },
                { id: 'files', label: 'File Attachments Vault', icon: Paperclip, count: SAMPLE_IMAGE_ASSETS.length },
                { id: 'team', label: 'Real-Time Squad Desk', icon: Users, count: SAMPLE_TEAM_MEMBERS.length },
              ].map(view => {
                const IconComponent = view.icon;
                const isActive = activeWorkspaceView === view.id;

                return (
                  <button
                    key={view.id}
                    onClick={() => setActiveWorkspaceView(view.id as any)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-lg border border-indigo-400'
                        : 'text-slate-300 hover:bg-[#1A212E] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <IconComponent className="w-4 h-4 stroke-[2.5]" />
                      <span>{view.label}</span>
                    </div>
                    {view.count && (
                      <span className={`px-2 py-0.5 rounded-md font-mono text-[10px] ${
                        isActive ? 'bg-indigo-700 text-indigo-100' : 'bg-[#1A212E] text-slate-400 border border-[#263144]'
                      }`}>
                        {view.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Dynamic List of Group Projects Selection */}
            <div className="space-y-2 pt-2 border-t border-[#263144]">
              <div className="flex items-center justify-between px-3">
                <span className="text-[11px] font-black uppercase text-slate-500 tracking-wider">
                  Group Projects Pods
                </span>
                <button
                  onClick={() => setIsNewProjectModalOpen(true)}
                  className="p-1 rounded-lg bg-[#1A212E] hover:bg-[#243042] text-indigo-400 hover:text-white transition-colors border border-[#263144] cursor-pointer"
                  title="Construct New Project Workspace"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              <div className="space-y-1 overflow-y-auto max-h-72 pr-1">
                {/* Overarching All Filter */}
                <div
                  onClick={() => { setActiveProjectKey('all'); setActiveWorkspaceView('kanban'); }}
                  className={`flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-all ${
                    activeProjectKey === 'all'
                      ? 'bg-[#1A212E] text-white border-l-4 border-indigo-500'
                      : 'text-slate-400 hover:bg-[#1A212E]/50 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Briefcase className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    <span className="truncate">🌐 All Enterprise Tasks</span>
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#0F131A] text-slate-300 border border-[#263144]">
                    {tasks.length}
                  </span>
                </div>

                {/* Specific Enterprise Pods */}
                {projects.map(proj => {
                  const isSelected = activeProjectKey === proj.id;
                  const projTasksCount = tasks.filter(t => t.projectId === proj.id).length;

                  return (
                    <div
                      key={proj.id}
                      onClick={() => { setActiveProjectKey(proj.id); setActiveWorkspaceView('kanban'); }}
                      className={`flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#1A212E] text-white border-l-4 border-indigo-500 shadow-md'
                          : 'text-slate-400 hover:bg-[#1A212E]/50 hover:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <span 
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0 border border-white/20" 
                          style={{ backgroundColor: proj.accentColor }} 
                        />
                        <span className="truncate" title={proj.name}>{proj.name}</span>
                      </div>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#0F131A] text-slate-300 border border-[#263144]">
                        {projTasksCount}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Premium Stat Card Inside Left Navigation Sidebar */}
            <div className="bg-[#1A212E] border border-[#263144] p-4 rounded-2xl space-y-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-white tracking-tight">System Velocity Summary</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Active multi-region Edge Pods operating at <strong>100% Real-time Sync</strong>.
              </p>
              <div className="w-full h-1.5 rounded-full bg-[#0F131A] overflow-hidden border border-[#263144]">
                <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400" style={{ width: '84%' }} />
              </div>
            </div>

          </div>

          {/* Fully Operational Sign Out Section at the Bottom */}
          <div className="pt-4 border-t border-[#263144]">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-[#1A212E] hover:bg-rose-600 hover:text-white text-slate-300 font-extrabold text-xs transition-all cursor-pointer border border-[#263144] hover:border-rose-500 shadow-md group"
            >
              <LogOut className="w-4 h-4 text-rose-400 group-hover:text-white transition-colors stroke-[2.5]" />
              <span>Sign Out of Dashboard</span>
            </button>
          </div>

        </aside>

        {/* --- MAIN CENTER WORKSPACE CANVAS (100% Solid Backdrop #0F131A) --- */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-h-[calc(100vh-4rem)] space-y-6">
          
          {/* Active Banner & Canvas Controls */}
          <div className="bg-[#141923] border border-[#263144] p-6 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 text-left">
            <div className="space-y-1.5 max-w-xl">
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold px-2.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 font-mono">
                  KEY: {selectedProjectInfo.progress ? (activeProjectKey === 'all' ? 'ALL' : projects.find(p => p.id === activeProjectKey)?.key || 'PLS') : 'MGT'}
                </span>
                <span className="text-xs font-mono font-bold text-slate-400">• Dynamic Real-Time Pod</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {selectedProjectInfo.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {selectedProjectInfo.description}
              </p>
            </div>

            {/* Primary Overarching Actions & Quick Filters */}
            <div className="flex flex-wrap items-center gap-3">
              
              {/* Priority Filter */}
              <div className="flex items-center gap-2 bg-[#1A212E] border border-[#263144] px-3 py-2 rounded-xl text-xs font-bold">
                <Filter className="w-4 h-4 text-indigo-400" />
                <span className="text-slate-400">Priority:</span>
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="bg-transparent text-white font-extrabold focus:outline-none cursor-pointer"
                >
                  <option value="All" className="bg-[#141923]">All Levels</option>
                  <option value="High" className="bg-[#141923] text-rose-400">High Priority</option>
                  <option value="Medium" className="bg-[#141923] text-blue-400">Medium</option>
                  <option value="Low" className="bg-[#141923] text-slate-400">Low</option>
                </select>
              </div>

              {/* Assignee Filter */}
              <div className="flex items-center gap-2 bg-[#1A212E] border border-[#263144] px-3 py-2 rounded-xl text-xs font-bold">
                <Users className="w-4 h-4 text-indigo-400" />
                <span className="text-slate-400">Assignee:</span>
                <select
                  value={assigneeFilter}
                  onChange={(e) => setAssigneeFilter(e.target.value)}
                  className="bg-transparent text-white font-extrabold focus:outline-none cursor-pointer"
                >
                  <option value="All" className="bg-[#141923]">All Members</option>
                  {SAMPLE_TEAM_MEMBERS.map(m => (
                    <option key={m.id} value={m.id} className="bg-[#141923]">👤 {m.name}</option>
                  ))}
                </select>
              </div>

              {/* Construct Task Button */}
              <button
                onClick={() => triggerOpenConstructTask('To Do')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-xl transition-all cursor-pointer border border-indigo-400 active:scale-95"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>Construct Task Card</span>
              </button>

            </div>
          </div>

          {/* -----------------------------------------------------------------
              VIEW SWITCHING LOGIC (Kanban vs Analytics vs Files vs Team)
              ----------------------------------------------------------------- */}

          {/* --- VIEW 1: FUNCTIONAL KANBAN CANVAS --- */}
          {activeWorkspaceView === 'kanban' && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-start">
              {activeColumns.map(columnStatus => {
                const colMatches = filteredTasks.filter(t => t.status === columnStatus);

                // Column color code
                let colBorder = 'border-[#263144]';
                let colHeaderDot = 'bg-slate-400';
                if (columnStatus === 'In Progress') { colBorder = 'border-blue-600/50'; colHeaderDot = 'bg-blue-400'; }
                if (columnStatus === 'Review') { colBorder = 'border-amber-600/50'; colHeaderDot = 'bg-amber-400'; }
                if (columnStatus === 'Done') { colBorder = 'border-emerald-600/50'; colHeaderDot = 'bg-emerald-400'; }

                return (
                  <div
                    key={columnStatus}
                    className={`flex flex-col rounded-3xl border-2 ${colBorder} bg-[#141923] p-4 min-h-[620px] shadow-xl space-y-4`}
                  >
                    {/* Pristine Column Header */}
                    <div className="flex items-center justify-between pb-3 border-b border-[#263144]">
                      <div className="flex items-center gap-2.5">
                        <span className={`w-3 h-3 rounded-full ${colHeaderDot}`} />
                        <h3 className="font-extrabold text-sm text-white">{columnStatus}</h3>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-black px-2.5 py-0.5 rounded-md bg-[#1A212E] text-slate-300 border border-[#263144]">
                          {colMatches.length}
                        </span>

                        {/* Functional '+' Column Button requested */}
                        <button
                          onClick={() => triggerOpenConstructTask(columnStatus)}
                          className="p-1 rounded-lg bg-[#1A212E] hover:bg-indigo-600 text-indigo-400 hover:text-white transition-all border border-[#263144] cursor-pointer"
                          title={`Construct new task in ${columnStatus}`}
                        >
                          <Plus className="w-4 h-4 stroke-[3]" />
                        </button>
                      </div>
                    </div>

                    {/* Task Cards Container */}
                    <div className="flex-1 space-y-3 overflow-y-auto pr-1">
                      {colMatches.length === 0 ? (
                        <div 
                          onClick={() => triggerOpenConstructTask(columnStatus)}
                          className="h-36 border-2 border-dashed border-[#263144] hover:border-indigo-500 rounded-2xl bg-[#1A212E]/40 hover:bg-[#1A212E] flex flex-col items-center justify-center text-center p-6 text-slate-500 hover:text-white transition-all cursor-pointer group"
                        >
                          <Plus className="w-6 h-6 mb-2 text-slate-600 group-hover:text-indigo-400 transition-colors" />
                          <span className="text-xs font-extrabold">Construct Card in {columnStatus}</span>
                        </div>
                      ) : (
                        colMatches.map(taskItem => (
                          <div
                            key={taskItem.id}
                            onClick={() => setSelectedDeepDiveTask(taskItem)}
                            className="group/card bg-[#19202C] hover:bg-[#1E2736] border border-[#263144] hover:border-indigo-500 rounded-2xl p-4 shadow-lg transition-all text-left space-y-3 cursor-pointer flex flex-col justify-between"
                          >
                            
                            {/* --- Asset Thumbnail locked to top of created Kanban card --- */}
                            {taskItem.attachmentUrl && (
                              <div className="relative w-full h-36 rounded-xl overflow-hidden border border-[#263144] shadow-md group-hover/card:border-indigo-400/50 transition-colors">
                                <img
                                  src={taskItem.attachmentUrl}
                                  alt={taskItem.attachmentName || 'Asset preview'}
                                  className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#141923] via-transparent to-transparent opacity-60" />
                                <span className="absolute bottom-2 left-2 flex items-center gap-1 text-[10px] font-mono font-bold bg-[#141923]/90 text-slate-200 px-2 py-0.5 rounded border border-[#263144]">
                                  <ImageIcon className="w-3 h-3 text-cyan-400" />
                                  <span className="truncate max-w-[150px]">{taskItem.attachmentName || 'Visual Asset'}</span>
                                </span>
                              </div>
                            )}

                            {/* Top Metadata labels */}
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-400 px-2 py-0.5 rounded bg-[#141923] border border-[#263144] truncate max-w-[160px]">
                                📁 {taskItem.projectName}
                              </span>
                              {renderPriorityBadgeToken(taskItem.priority)}
                            </div>

                            {/* Task Title & Excerpt */}
                            <div>
                              <h4 className="font-black text-sm text-white group-hover/card:text-indigo-300 transition-colors leading-snug mb-1">
                                {taskItem.title}
                              </h4>
                              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                                {taskItem.description}
                              </p>
                            </div>

                            {/* Tags Array */}
                            <div className="flex flex-wrap items-center gap-1.5">
                              {taskItem.tags.map((tg, i) => (
                                <span key={i} className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#141923] text-slate-300 border border-[#263144]">
                                  #{tg}
                               </span>
                              ))}
                            </div>

                            {/* Card Bottom Metadata & Inline Shift Controls */}
                            <div className="pt-3 border-t border-[#263144] flex items-center justify-between text-xs text-slate-400">
                              <div className="flex items-center gap-3">
                                
                                {/* Due Date */}
                                <span className="flex items-center gap-1 font-mono font-semibold" title={`Target Delivery: ${taskItem.dueDate}`}>
                                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                                  <span>{taskItem.dueDate}</span>
                                </span>

                                {/* Comments Counter Token */}
                                {taskItem.comments.length > 0 && (
                                  <span className="flex items-center gap-1 font-bold text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                                    <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                                    <span>{taskItem.comments.length}</span>
                                  </span>
                                )}
                              </div>

                              {/* Inline Shift Click Triggers (< / >) requested */}
                              <div className="flex items-center gap-1">
                                {columnStatus !== 'To Do' && (
                                  <button
                                    onClick={(e) => executeInlineShift(taskItem.id, columnStatus, 'prev', e)}
                                    className="p-1 rounded-lg bg-[#141923] hover:bg-indigo-600 text-slate-300 hover:text-white transition-colors border border-[#263144] cursor-pointer"
                                    title="Shift Pipeline Left"
                                  >
                                    <ChevronLeft className="w-4 h-4" />
                                  </button>
                                )}

                                {/* Assignee Avatar */}
                                <img
                                  src={taskItem.assignee.avatar}
                                  alt={taskItem.assignee.name}
                                  title={`Assigned: ${taskItem.assignee.name}`}
                                  className="w-7 h-7 rounded-xl object-cover border border-slate-600 mx-1 shadow-sm"
                                />

                                {columnStatus !== 'Done' && (
                                  <button
                                    onClick={(e) => executeInlineShift(taskItem.id, columnStatus, 'next', e)}
                                    className="p-1 rounded-lg bg-[#141923] hover:bg-indigo-600 text-slate-300 hover:text-white transition-colors border border-[#263144] cursor-pointer"
                                    title="Shift Pipeline Right"
                                  >
                                    <ChevronRight className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </div>

                          </div>
                        ))
                      )}
                    </div>

                    {/* Bottom Column Quick Construct */}
                    <button
                      onClick={() => triggerOpenConstructTask(columnStatus)}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#1A212E] hover:bg-indigo-600 text-slate-300 hover:text-white transition-all font-extrabold text-xs flex items-center justify-center gap-2 border border-[#263144] cursor-pointer shadow-md"
                    >
                      <Plus className="w-4 h-4 stroke-[3]" />
                      <span>Append to {columnStatus} Desk</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* --- VIEW 2: PROJECT ANALYTICS --- */}
          {activeWorkspaceView === 'analytics' && (
            <div className="space-y-6 text-left">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#141923] border border-[#263144] p-6 rounded-3xl space-y-2 shadow-xl">
                  <div className="text-xs font-bold text-slate-400 uppercase">Total Completed Milestones</div>
                  <div className="text-4xl font-extrabold text-emerald-400">{tasks.filter(t => t.status === 'Done').length} Pods</div>
                  <div className="text-xs text-slate-400">Pristine workflow validation</div>
                </div>
                <div className="bg-[#141923] border border-[#263144] p-6 rounded-3xl space-y-2 shadow-xl">
                  <div className="text-xs font-bold text-slate-400 uppercase">Active Work In Progress</div>
                  <div className="text-4xl font-extrabold text-indigo-400">{tasks.filter(t => t.status === 'In Progress').length} Pods</div>
                  <div className="text-xs text-slate-400">Real-time edge synchronization</div>
                </div>
                <div className="bg-[#141923] border border-[#263144] p-6 rounded-3xl space-y-2 shadow-xl">
                  <div className="text-xs font-bold text-slate-400 uppercase">High Priority Alerts</div>
                  <div className="text-4xl font-extrabold text-rose-400">{tasks.filter(t => t.priority === 'High').length} Milestones</div>
                  <div className="text-xs text-slate-400">Immediate orchestrator focus required</div>
                </div>
              </div>

              <div className="bg-[#141923] border border-[#263144] p-6 rounded-3xl space-y-6 shadow-xl">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <FolderKanban className="w-5 h-5 text-indigo-400" />
                  <span>Enterprise Project Pod Breakdown</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {projects.map(p => {
                    const pTasks = tasks.filter(t => t.projectId === p.id);
                    const pDone = pTasks.filter(t => t.status === 'Done').length;
                    const completionRate = pTasks.length > 0 ? Math.round((pDone / pTasks.length) * 100) : 0;

                    return (
                      <div key={p.id} className="bg-[#19202C] border border-[#263144] p-5 rounded-2xl space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.accentColor }} />
                            <h4 className="font-extrabold text-white text-base">{p.name}</h4>
                          </div>
                          <span className="font-mono text-xs font-bold text-slate-400">{pTasks.length} total tasks</span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">{p.description}</p>
                        
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-black">
                            <span className="text-slate-300">Pod Completion Velocity</span>
                            <span className="text-indigo-400 font-mono">{completionRate}% Done</span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-[#0F131A] overflow-hidden border border-[#263144]">
                            <div className="h-full rounded-full transition-all duration-500" style={{ backgroundColor: p.accentColor, width: `${completionRate}%` }} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* --- VIEW 3: FILE ATTACHMENTS VAULT --- */}
          {activeWorkspaceView === 'files' && (
            <div className="space-y-6 text-left">
              <div className="bg-[#141923] border border-[#263144] p-6 rounded-3xl flex items-center justify-between shadow-xl">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Paperclip className="w-5 h-5 text-indigo-400" />
                    <span>DevPulse Encrypted File Attachments Vault</span>
                  </h3>
                  <p className="text-xs text-slate-300">
                    High-end architectural diagrams and UI media assets stored with AES-256 server encryption.
                  </p>
                </div>
                <button
                  onClick={() => triggerOpenConstructTask('To Do')}
                  className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 font-extrabold text-xs rounded-xl shadow-lg border border-indigo-400 cursor-pointer text-white flex items-center gap-2"
                >
                  <Upload className="w-4 h-4 stroke-[3]" />
                  <span>Upload Encrypted Spec</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {SAMPLE_IMAGE_ASSETS.map((asset, i) => (
                  <div key={i} className="bg-[#141923] border border-[#263144] hover:border-indigo-500 rounded-3xl p-4 space-y-4 flex flex-col justify-between shadow-xl transition-all group">
                    <div className="w-full h-44 rounded-2xl overflow-hidden border border-[#263144] shadow-md relative">
                      <img src={asset.url} alt={asset.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-[#141923]/90 border border-[#263144] font-mono text-[10px] font-black text-emerald-400 flex items-center gap-1">
                        <Check className="w-3 h-3 stroke-[3]" /> Secure S3
                      </div>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-sm text-white leading-snug group-hover:text-indigo-400 transition-colors">{asset.name}</h4>
                      <p className="text-[11px] font-mono text-slate-400">Orchestration Spec Pod #{i+1}</p>
                    </div>
                    <div className="pt-3 border-t border-[#263144] flex items-center justify-between">
                      <span className="font-mono text-xs text-slate-400">4.2 MB</span>
                      <a href={asset.url} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-[#1A212E] hover:bg-indigo-600 text-indigo-400 hover:text-white transition-colors border border-[#263144]">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* --- VIEW 4: REAL-TIME SQUAD DESK --- */}
          {activeWorkspaceView === 'team' && (
            <div className="space-y-6 text-left">
              <div className="bg-[#141923] border border-[#263144] p-6 rounded-3xl flex items-center justify-between shadow-xl">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Users className="w-5 h-5 text-indigo-400" />
                    <span>Real-Time Squad Directory</span>
                  </h3>
                  <p className="text-xs text-slate-300">
                    Active management desk developers synchronized across multi-region edge servers.
                  </p>
                </div>
                <div className="px-4 py-2 bg-[#1A212E] border border-[#263144] rounded-xl font-mono text-xs font-bold text-emerald-400">
                  6 Full-Stack Tenants Active
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {SAMPLE_TEAM_MEMBERS.map(member => (
                  <div key={member.id} className="bg-[#141923] border border-[#263144] p-6 rounded-3xl space-y-4 shadow-xl flex flex-col justify-between">
                    <div className="flex items-center gap-4">
                      <img src={member.avatar} alt={member.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-600 shadow-md" />
                      <div>
                        <h4 className="font-extrabold text-base text-white">{member.name}</h4>
                        <div className="text-xs font-mono text-indigo-400 font-bold">{member.role}</div>
                        <div className="mt-1 text-xs text-slate-400">{member.email}</div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#263144] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {member.status === 'online' && <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />}
                        {member.status === 'busy' && <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />}
                        {member.status === 'offline' && <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />}
                        <span className="text-xs font-mono font-extrabold uppercase tracking-wider text-slate-300">{member.status} desk</span>
                      </div>
                      <button
                        onClick={() => alert(`Starting encrypted live WebSocket chat with ${member.name}...`)}
                        className="px-4 py-2 bg-[#1A212E] hover:bg-indigo-600 text-indigo-400 hover:text-white font-bold text-xs rounded-xl border border-[#263144] transition-all cursor-pointer"
                      >
                        Encrypted Ping
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>

        {/* --- DEEP-DIVE PANEL (Right-Side Drawer #141923) --- */}
        {selectedDeepDiveTask && (
          <aside className="absolute top-0 right-0 z-50 w-full sm:w-96 md:w-[450px] lg:w-[500px] h-full bg-[#141923] border-l-2 border-[#263144] shadow-2xl flex flex-col justify-between animate-fadeIn text-left">
            
            {/* Drawer Top Header */}
            <div className="p-5 border-b border-[#263144] flex items-center justify-between bg-[#1A212E]">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-black px-2.5 py-1 rounded bg-[#0F131A] text-indigo-400 border border-[#263144]">
                  {selectedDeepDiveTask.id}
                </span>
                <span className="font-bold text-xs text-slate-300 truncate max-w-[200px]">
                  {selectedDeepDiveTask.projectName}
                </span>
              </div>

              <button
                onClick={() => setSelectedDeepDiveTask(null)}
                className="p-1.5 rounded-xl bg-[#0F131A] hover:bg-rose-600 text-slate-400 hover:text-white transition-all border border-[#263144] cursor-pointer"
                title="Close Deep-Dive Drawer"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>

            {/* Drawer Scrollable Details & Complete Interactive Comments */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Asset Header if attached */}
              {selectedDeepDiveTask.attachmentUrl && (
                <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-[#263144] shadow-lg">
                  <img src={selectedDeepDiveTask.attachmentUrl} alt="Task Asset" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141923] via-transparent to-transparent opacity-40" />
                  <span className="absolute bottom-3 left-3 px-3 py-1 bg-[#141923]/90 text-xs font-mono font-bold text-emerald-400 rounded-lg border border-[#263144] flex items-center gap-1.5">
                    <Check className="w-4 h-4 stroke-[3]" /> {selectedDeepDiveTask.attachmentName || 'Spec Verified'}
                  </span>
                </div>
              )}

              {/* Title & Pipeline Switcher */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  {renderPriorityBadgeToken(selectedDeepDiveTask.priority)}
                  
                  {/* Status Dropdown to shift columns from inside drawer */}
                  <div className="flex items-center gap-2 bg-[#1A212E] border border-[#263144] px-3 py-1.5 rounded-xl">
                    <span className="text-xs font-bold text-slate-400">Desk:</span>
                    <select
                      value={selectedDeepDiveTask.status}
                      onChange={(e) => {
                        const targetStat = e.target.value as ColumnStatus;
                        handleShiftTaskColumn(selectedDeepDiveTask.id, targetStat);
                        setSelectedDeepDiveTask(prev => prev ? { ...prev, status: targetStat } : null);
                      }}
                      className="bg-transparent text-white font-extrabold text-xs focus:outline-none cursor-pointer"
                    >
                      <option value="To Do" className="bg-[#141923]">To Do</option>
                      <option value="In Progress" className="bg-[#141923] text-blue-400">In Progress</option>
                      <option value="Review" className="bg-[#141923] text-amber-400">Review</option>
                      <option value="Done" className="bg-[#141923] text-emerald-400">Done</option>
                    </select>
                  </div>
                </div>

                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
                  {selectedDeepDiveTask.title}
                </h2>
              </div>

              {/* Metadata Box */}
              <div className="bg-[#1A212E] border border-[#263144] p-4 rounded-2xl grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <span className="text-slate-400 font-bold">Assigned Orchestrator</span>
                  <div className="flex items-center gap-2 font-black text-white">
                    <img src={selectedDeepDiveTask.assignee.avatar} alt="Avatar" className="w-6 h-6 rounded-lg object-cover" />
                    <span>{selectedDeepDiveTask.assignee.name}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-400 font-bold">Target Delivery</span>
                  <div className="flex items-center gap-1.5 font-mono font-bold text-amber-400">
                    <Calendar className="w-4 h-4" />
                    <span>{selectedDeepDiveTask.dueDate}</span>
                  </div>
                </div>
              </div>

              {/* Full Description */}
              <div className="space-y-2">
                <h4 className="font-extrabold text-xs text-indigo-400 uppercase tracking-wider font-mono">Orchestration Excerpt</h4>
                <div className="bg-[#0F131A] border border-[#263144] p-4 rounded-2xl text-xs sm:text-sm text-slate-300 leading-relaxed font-medium whitespace-pre-wrap">
                  {selectedDeepDiveTask.description}
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <h4 className="font-extrabold text-xs text-indigo-400 uppercase tracking-wider font-mono">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedDeepDiveTask.tags.map((tg, i) => (
                    <span key={i} className="px-3 py-1 bg-[#1A212E] text-slate-200 border border-[#263144] rounded-xl text-xs font-mono font-bold">
                      #{tg}
                    </span>
                  ))}
                </div>
              </div>

              {/* --- 3C. FULLY OPERATIONAL COMMENTS SECTION --- */}
              <div className="space-y-4 pt-4 border-t border-[#263144]">
                <h3 className="font-extrabold text-sm text-white flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-indigo-400" />
                  <span>Interactive Feedback Desk ({selectedDeepDiveTask.comments.length})</span>
                </h3>

                {/* Comments Timeline Array */}
                <div className="space-y-3">
                  {selectedDeepDiveTask.comments.length === 0 ? (
                    <div className="p-6 bg-[#0F131A] border border-[#263144] rounded-2xl text-center text-xs font-semibold text-slate-500">
                      No feedback tokens posted. Be the first to append a comment!
                    </div>
                  ) : (
                    selectedDeepDiveTask.comments.map(cToken => (
                      <div key={cToken.id} className="p-4 bg-[#0F131A] border border-[#263144] rounded-2xl space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2 font-black text-white">
                            <img src={cToken.authorAvatar} alt="Commenter" className="w-6 h-6 rounded-lg object-cover" />
                            <span>{cToken.authorName}</span>
                          </div>
                          <span className="font-mono text-[10px] text-slate-500">{cToken.timestamp}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-8">
                          {cToken.text}
                        </p>
                      </div>
                    ))
                  )}
                </div>

              </div>

            </div>

            {/* Persistent Comment Append Form inside Drawer */}
            <form onSubmit={handleAppendComment} className="p-4 bg-[#1A212E] border-t border-[#263144] flex items-center gap-2.5">
              <input
                type="text"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Type a feedback token to append..."
                className="flex-1 px-4 py-3 bg-[#0F131A] border border-[#263144] rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-indigo-500 transition-all font-semibold"
              />
              <button
                type="submit"
                disabled={!commentInput.trim()}
                className="p-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white rounded-xl shadow-lg transition-all cursor-pointer border border-indigo-400 flex items-center justify-center"
                title="Append Feedback Token"
              >
                <Send className="w-4 h-4 stroke-[2.5]" />
              </button>
            </form>

          </aside>
        )}

      </div>

      {/* =====================================================================
          RENDER: 3D. TASK CONSTRUCTION FORM MODAL (100% Solid Overlay #0F131A)
          ===================================================================== */}
      {isNewTaskModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F131A] animate-fadeIn overflow-y-auto text-left">
          <div className="relative w-full max-w-2xl bg-[#141923] border-2 border-[#263144] rounded-3xl p-6 sm:p-8 shadow-2xl my-8 space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#263144]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black shadow-md border border-indigo-400">
                  <Plus className="w-6 h-6 stroke-[3]" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white tracking-tight">Construct Task Card</h3>
                  <p className="text-xs font-mono text-slate-400">Pre-configured for Column: <strong className="text-indigo-400">{newTaskDefaultColumn}</strong></p>
                </div>
              </div>
              
              <button
                type="button"
                onClick={() => setIsNewTaskModalOpen(false)}
                className="p-2 rounded-xl bg-[#1A212E] hover:bg-rose-600 text-slate-400 hover:text-white transition-all border border-[#263144] cursor-pointer"
                title="Abort Construction"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>

            <form onSubmit={handleConstructTaskSubmit} className="space-y-5">
              
              {/* Task Title */}
              <div className="space-y-1.5">
                <label className="block text-xs font-extrabold text-slate-300 uppercase tracking-wider">
                  Task Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Architect Automated Distributed Cache System"
                  className="w-full px-4 py-3.5 bg-[#0F131A] border border-[#263144] focus:border-indigo-500 rounded-xl text-sm text-white focus:outline-none transition-all font-semibold"
                />
              </div>

              {/* Dropdowns row 1: Target Project & Pipeline Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold text-slate-300 uppercase tracking-wider">
                    Target Enterprise Project Pod
                  </label>
                  <select
                    value={newTargetProjId}
                    onChange={(e) => setNewTargetProjId(e.target.value)}
                    className="w-full px-4 py-3 bg-[#0F131A] border border-[#263144] focus:border-indigo-500 rounded-xl text-xs font-extrabold text-white focus:outline-none cursor-pointer"
                  >
                    {projects.map(p => (
                      <option key={p.id} value={p.id} className="bg-[#141923]">📁 {p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold text-slate-300 uppercase tracking-wider">
                    Pipeline Column State
                  </label>
                  <select
                    value={newTaskDefaultColumn}
                    onChange={(e) => setNewTaskDefaultColumn(e.target.value as ColumnStatus)}
                    className="w-full px-4 py-3 bg-[#0F131A] border border-[#263144] focus:border-indigo-500 rounded-xl text-xs font-extrabold text-white focus:outline-none cursor-pointer"
                  >
                    <option value="To Do" className="bg-[#141923]">To Do</option>
                    <option value="In Progress" className="bg-[#141923]">In Progress</option>
                    <option value="Review" className="bg-[#141923]">Review</option>
                    <option value="Done" className="bg-[#141923]">Done</option>
                  </select>
                </div>
              </div>

              {/* Dropdowns row 2: Priority & Assignee */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold text-slate-300 uppercase tracking-wider">
                    Priority Badge
                  </label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as PriorityLevel)}
                    className="w-full px-4 py-3 bg-[#0F131A] border border-[#263144] focus:border-indigo-500 rounded-xl text-xs font-extrabold text-white focus:outline-none cursor-pointer"
                  >
                    <option value="High" className="bg-[#141923] text-rose-400">High Priority</option>
                    <option value="Medium" className="bg-[#141923] text-blue-400">Medium</option>
                    <option value="Low" className="bg-[#141923] text-slate-400">Low</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold text-slate-300 uppercase tracking-wider">
                    Assign Developer Tenant
                  </label>
                  <select
                    value={newAssigneeId}
                    onChange={(e) => setNewAssigneeId(e.target.value)}
                    className="w-full px-4 py-3 bg-[#0F131A] border border-[#263144] focus:border-indigo-500 rounded-xl text-xs font-extrabold text-white focus:outline-none cursor-pointer"
                  >
                    {SAMPLE_TEAM_MEMBERS.map(member => (
                      <option key={member.id} value={member.id} className="bg-[#141923]">👤 {member.name} ({member.role})</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Inputs row 3: Due Date & Tags */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold text-slate-300 uppercase tracking-wider">
                    Target Delivery Due Date
                  </label>
                  <input
                    type="text"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    placeholder="e.g. May 30, 2026"
                    className="w-full px-4 py-3 bg-[#0F131A] border border-[#263144] focus:border-indigo-500 rounded-xl text-xs font-extrabold text-white focus:outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold text-slate-300 uppercase tracking-wider">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={newTagInput}
                    onChange={(e) => setNewTagInput(e.target.value)}
                    placeholder="e.g. Backend, Security, S3"
                    className="w-full px-4 py-3 bg-[#0F131A] border border-[#263144] focus:border-indigo-500 rounded-xl text-xs font-mono font-extrabold text-white focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Excerpt Description */}
              <div className="space-y-1.5">
                <label className="block text-xs font-extrabold text-slate-300 uppercase tracking-wider">
                  Detailed Task Excerpt
                </label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Elaborate on exact continuous delivery metrics or compliance parameters required..."
                  className="w-full px-4 py-3 bg-[#0F131A] border border-[#263144] focus:border-indigo-500 rounded-xl text-xs sm:text-sm text-white focus:outline-none transition-all font-semibold resize-none"
                />
              </div>

              {/* --- 3E. DASHED FILE UPLOAD AREA & ASSET LOCK PREVIEW --- */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-black text-slate-300 uppercase tracking-wider">
                    Secure Spec Asset Attachment
                  </label>
                  {newSelectedAsset && (
                    <button
                      type="button"
                      onClick={() => setNewSelectedAsset(null)}
                      className="text-xs font-bold text-rose-400 hover:text-rose-300 cursor-pointer"
                    >
                      Clear Thumbnail
                    </button>
                  )}
                </div>

                {newSelectedAsset ? (
                  <div className="p-4 bg-[#1A212E] border-2 border-emerald-500/80 rounded-2xl flex items-center gap-4">
                    <img src={newSelectedAsset.url} alt="Locked Thumbnail" className="w-16 h-16 rounded-xl object-cover border border-[#263144] shadow-md" />
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs">
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>Visual Asset Locked to Card Top</span>
                      </div>
                      <p className="text-xs font-mono text-white tracking-tight">{newSelectedAsset.name}</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 border-2 border-dashed border-[#263144] hover:border-indigo-500 rounded-2xl bg-[#0F131A] text-center space-y-3 transition-all">
                    <ImageIcon className="w-8 h-8 text-indigo-400 mx-auto animate-bounce" />
                    <div>
                      <div className="text-xs font-extrabold text-white">Select a premium architectural sample asset to lock to the top of your Kanban card:</div>
                      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
                        {SAMPLE_IMAGE_ASSETS.map((assetItem, k) => (
                          <button
                            key={k}
                            type="button"
                            onClick={() => setNewSelectedAsset(assetItem)}
                            className="px-3 py-1.5 bg-[#1A212E] hover:bg-indigo-600 text-slate-200 hover:text-white rounded-xl text-xs font-mono font-extrabold border border-[#263144] transition-all cursor-pointer flex items-center gap-1.5 active:scale-95"
                          >
                            <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                            <span className="truncate max-w-[160px]">{assetItem.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Form Actions */}
              <div className="pt-4 border-t border-[#263144] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsNewTaskModalOpen(false)}
                  className="px-5 py-3 rounded-xl bg-[#1A212E] hover:bg-[#243042] text-slate-300 font-extrabold text-xs transition-colors cursor-pointer border border-[#263144]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-xl transition-all cursor-pointer border border-indigo-400 flex items-center gap-2"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Construct Task</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* =====================================================================
          RENDER: 3F. PROJECT CONSTRUCTION MODAL (100% Solid Overlay #0F131A)
          ===================================================================== */}
      {isNewProjectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F131A] animate-fadeIn text-left">
          <div className="relative w-full max-w-lg bg-[#141923] border-2 border-[#263144] rounded-3xl p-8 shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-[#263144]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black shadow-md border border-indigo-400">
                  <FolderKanban className="w-5 h-5 stroke-[2.5]" />
                </div>
                <h3 className="text-xl font-extrabold text-white tracking-tight">Construct Group Project Pod</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsNewProjectModalOpen(false)}
                className="p-2 rounded-xl bg-[#1A212E] hover:bg-rose-600 text-slate-400 hover:text-white transition-all border border-[#263144] cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>

            <form onSubmit={handleConstructProjectSubmit} className="space-y-4">
              
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-slate-300 uppercase tracking-wider">
                  Project Workspace Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newProjName}
                  onChange={(e) => setNewProjName(e.target.value)}
                  placeholder="e.g. NextGen Micro-Frontend Core"
                  className="w-full px-4 py-3.5 bg-[#0F131A] border border-[#263144] focus:border-indigo-500 rounded-xl text-sm text-white focus:outline-none transition-all font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-slate-300 uppercase tracking-wider">
                    Key / Identifier Token
                  </label>
                  <input
                    type="text"
                    value={newProjKey}
                    onChange={(e) => setNewProjKey(e.target.value)}
                    placeholder="e.g. NMC (Optional)"
                    maxLength={4}
                    className="w-full px-4 py-3 bg-[#0F131A] border border-[#263144] focus:border-indigo-500 rounded-xl text-xs font-mono font-bold text-white uppercase focus:outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-slate-300 uppercase tracking-wider">
                    SaaS Category
                  </label>
                  <input
                    type="text"
                    value={newProjCategory}
                    onChange={(e) => setNewProjCategory(e.target.value)}
                    placeholder="e.g. Core Infrastructure"
                    className="w-full px-4 py-3 bg-[#0F131A] border border-[#263144] focus:border-indigo-500 rounded-xl text-xs font-bold text-white focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-black text-slate-300 uppercase tracking-wider">
                  Pod Accent Theme Color
                </label>
                <div className="flex items-center gap-3">
                  {['#6366F1', '#10B981', '#EC4899', '#F59E0B', '#3B82F6', '#8B5CF6'].map((colorCode, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setNewProjColor(colorCode)}
                      className={`w-9 h-9 rounded-xl border-2 transition-all cursor-pointer ${
                        newProjColor === colorCode ? 'border-white scale-110 shadow-lg shadow-indigo-500/50' : 'border-transparent hover:scale-105'
                      }`}
                      style={{ backgroundColor: colorCode }}
                      title={`Theme token: ${colorCode}`}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-black text-slate-300 uppercase tracking-wider">
                  Enterprise Purpose
                </label>
                <textarea
                  rows={3}
                  value={newProjDesc}
                  onChange={(e) => setNewProjDesc(e.target.value)}
                  placeholder="Detail the target business value and delivery targets..."
                  className="w-full px-4 py-3 bg-[#0F131A] border border-[#263144] focus:border-indigo-500 rounded-xl text-xs sm:text-sm text-white focus:outline-none transition-all font-medium resize-none"
                />
              </div>

              <div className="pt-4 border-t border-[#263144] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsNewProjectModalOpen(false)}
                  className="px-5 py-3 rounded-xl bg-[#1A212E] hover:bg-[#243042] text-slate-300 font-extrabold text-xs transition-colors cursor-pointer border border-[#263144]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-xl transition-all cursor-pointer border border-indigo-400 flex items-center gap-2"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>Establish Pod</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
