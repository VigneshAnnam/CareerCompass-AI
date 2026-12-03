import { Router, Response } from 'express';
import { requireAuth, AuthRequest } from '../middleware/auth';
import { findById, updateById, findByField, insertOne, readDb, deleteById } from '../lib/db';
import { v4 as uuidv4 } from 'uuid';

const router = Router();
router.use(requireAuth);

// Get user profile
router.get('/profile', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const user = findById<{ id: string; email: string; fullName: string; createdAt: string }>('users', userId);
  if (!user) { res.status(404).json({ error: 'User not found' }); return; }
  const profile = findByField<{ id: string; userId: string }>('profiles', 'userId', userId);
  res.json({ user: { id: user.id, email: user.email, fullName: user.fullName, createdAt: user.createdAt }, profile: profile || null });
});

// Save/update profile (onboarding)
router.put('/profile', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const existing = findByField<{ id: string; userId: string }>('profiles', 'userId', userId);
  if (existing) {
    const updated = updateById('profiles', existing.id, { ...req.body, userId, updatedAt: new Date().toISOString() });
    res.json(updated);
  } else {
    const profile = insertOne('profiles', { id: uuidv4(), userId, ...req.body, createdAt: new Date().toISOString() });
    res.json(profile);
  }
});

// Save assessment responses
router.put('/assessment', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const existing = findByField<{ id: string; userId: string }>('assessments', 'userId', userId);
  if (existing) {
    const updated = updateById('assessments', existing.id, { ...req.body, userId, updatedAt: new Date().toISOString() });
    res.json(updated);
  } else {
    const assessment = insertOne('assessments', { id: uuidv4(), userId, ...req.body, createdAt: new Date().toISOString() });
    res.json(assessment);
  }
});

// Get assessment
router.get('/assessment', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const assessment = findByField('assessments', 'userId', userId);
  res.json(assessment || null);
});

// Save career matches
router.put('/career-matches', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const existing = findByField<{ id: string; userId: string }>('careerMatches', 'userId', userId);
  if (existing) {
    const updated = updateById('careerMatches', existing.id, { ...req.body, userId, updatedAt: new Date().toISOString() });
    res.json(updated);
  } else {
    const matches = insertOne('careerMatches', { id: uuidv4(), userId, ...req.body, createdAt: new Date().toISOString() });
    res.json(matches);
  }
});

router.get('/career-matches', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const matches = findByField('careerMatches', 'userId', userId);
  res.json(matches || null);
});

// Save roadmap
router.put('/roadmap', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const existing = findByField<{ id: string; userId: string }>('roadmaps', 'userId', userId);
  if (existing) {
    const updated = updateById('roadmaps', existing.id, { ...req.body, userId, updatedAt: new Date().toISOString() });
    res.json(updated);
  } else {
    const roadmap = insertOne('roadmaps', { id: uuidv4(), userId, ...req.body, createdAt: new Date().toISOString() });
    res.json(roadmap);
  }
});

router.get('/roadmap', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const roadmap = findByField('roadmaps', 'userId', userId);
  res.json(roadmap || null);
});

// Save task progress
router.put('/tasks', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const existing = findByField<{ id: string; userId: string }>('taskProgress', 'userId', userId);
  if (existing) {
    const updated = updateById('taskProgress', existing.id, { ...req.body, userId, updatedAt: new Date().toISOString() });
    res.json(updated);
  } else {
    const progress = insertOne('taskProgress', { id: uuidv4(), userId, ...req.body, createdAt: new Date().toISOString() });
    res.json(progress);
  }
});

router.get('/tasks', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const progress = findByField('taskProgress', 'userId', userId);
  res.json(progress || null);
});

// Skills
router.put('/skills', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const existing = findByField<{ id: string; userId: string }>('userSkills', 'userId', userId);
  if (existing) {
    const updated = updateById('userSkills', existing.id, { ...req.body, userId, updatedAt: new Date().toISOString() });
    res.json(updated);
  } else {
    const skills = insertOne('userSkills', { id: uuidv4(), userId, ...req.body, createdAt: new Date().toISOString() });
    res.json(skills);
  }
});

router.get('/skills', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const skills = findByField('userSkills', 'userId', userId);
  res.json(skills || null);
});

// Projects
router.get('/projects', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const all = readDb<{ userId: string }[]>('projects');
  res.json(all.filter((p) => p.userId === userId));
});

router.post('/projects', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const project = insertOne('projects', { id: uuidv4(), userId, ...req.body, createdAt: new Date().toISOString() });
  res.status(201).json(project);
});

router.put('/projects/:id', (req: AuthRequest, res: Response): void => {
  const updated = updateById('projects', req.params.id, { ...req.body, updatedAt: new Date().toISOString() });
  if (!updated) { res.status(404).json({ error: 'Project not found' }); return; }
  res.json(updated);
});

router.delete('/projects/:id', (req: AuthRequest, res: Response): void => {
  const deleted = deleteById('projects', req.params.id);
  if (!deleted) { res.status(404).json({ error: 'Project not found' }); return; }
  res.json({ success: true });
});

// Achievements
router.get('/achievements', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const achievements = findByField('userAchievements', 'userId', userId);
  res.json(achievements || { userId, badges: [], xp: 0, level: 1 });
});

router.put('/achievements', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const existing = findByField<{ id: string; userId: string }>('userAchievements', 'userId', userId);
  if (existing) {
    const updated = updateById('userAchievements', existing.id, { ...req.body, userId, updatedAt: new Date().toISOString() });
    res.json(updated);
  } else {
    const achievements = insertOne('userAchievements', { id: uuidv4(), userId, ...req.body, createdAt: new Date().toISOString() });
    res.json(achievements);
  }
});

// Resume
router.get('/resume', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const resume = findByField('resumes', 'userId', userId);
  res.json(resume || null);
});

router.put('/resume', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const existing = findByField<{ id: string; userId: string }>('resumes', 'userId', userId);
  if (existing) {
    const updated = updateById('resumes', existing.id, { ...req.body, userId, updatedAt: new Date().toISOString() });
    res.json(updated);
  } else {
    const resume = insertOne('resumes', { id: uuidv4(), userId, ...req.body, createdAt: new Date().toISOString() });
    res.json(resume);
  }
});

// Settings
router.get('/settings', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const settings = findByField('userSettings', 'userId', userId);
  res.json(settings || { userId, theme: 'light', notifications: true });
});

router.put('/settings', (req: AuthRequest, res: Response): void => {
  const userId = req.user!.userId;
  const existing = findByField<{ id: string; userId: string }>('userSettings', 'userId', userId);
  if (existing) {
    const updated = updateById('userSettings', existing.id, { ...req.body, userId });
    res.json(updated);
  } else {
    const settings = insertOne('userSettings', { id: uuidv4(), userId, ...req.body });
    res.json(settings);
  }
});

export default router;
