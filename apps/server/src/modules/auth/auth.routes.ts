import { Router, type Request, type Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';

const router = Router();

// In-memory user store for Phase 1 (replace with Prisma in Phase 2)
const users = [
  { id: '1', email: 'chairman@sanmarga.edu', password: '', name: 'Dr. Rajesh Kumar', role: 'chairman', departmentId: null, avatar: null },
  { id: '2', email: 'admin@sanmarga.edu', password: '', name: 'System Administrator', role: 'super_admin', departmentId: null, avatar: null },
  { id: '3', email: 'principal@sanmarga.edu', password: '', name: 'Dr. Suresh Nair', role: 'principal', departmentId: null, avatar: null },
  { id: '4', email: 'faculty@sanmarga.edu', password: '', name: 'Prof. Arun Patel', role: 'faculty', departmentId: 'cs', avatar: null },
  { id: '5', email: 'hod@sanmarga.edu', password: '', name: 'Dr. Meena Iyer', role: 'hod', departmentId: 'cs', avatar: null },
  { id: '6', email: 'student@sanmarga.edu', password: '', name: 'Ananya Sharma', role: 'student', departmentId: 'cs', avatar: null },
  { id: '7', email: 'parent@sanmarga.edu', password: '', name: 'Ramesh Sharma', role: 'parent', departmentId: null, avatar: null },
  { id: '8', email: 'librarian@sanmarga.edu', password: '', name: 'Kavitha Menon', role: 'librarian', departmentId: null, avatar: null },
  { id: '9', email: 'accountant@sanmarga.edu', password: '', name: 'Rajiv Gupta', role: 'accountant', departmentId: null, avatar: null },
  { id: '10', email: 'placement@sanmarga.edu', password: '', name: 'Deepak Mehta', role: 'placement_officer', departmentId: null, avatar: null },
  { id: '11', email: 'admission@sanmarga.edu', password: '', name: 'Priya Singh', role: 'admission_officer', departmentId: null, avatar: null },
  { id: '12', email: 'warden@sanmarga.edu', password: '', name: 'Mohan Das', role: 'hostel_warden', departmentId: null, avatar: null },
  { id: '13', email: 'alumni@sanmarga.edu', password: '', name: 'Vikram Shah', role: 'alumni', departmentId: 'cs', avatar: null },
  { id: '14', email: 'vp@sanmarga.edu', password: '', name: 'Dr. Sunita Rao', role: 'vice_principal', departmentId: null, avatar: null },
];

// Initialize passwords
(async () => {
  const hash = await bcrypt.hash('admin123', 12);
  users.forEach(u => u.password = hash);
  console.log(`✅ ${users.length} demo accounts seeded`);
})();

function generateTokens(user: typeof users[0]) {
  const accessToken = jwt.sign(
    { id: user.id, email: user.email, role: user.role, departmentId: user.departmentId },
    env.JWT_SECRET,
    { expiresIn: '24h' }
  );
  const refreshToken = jwt.sign(
    { id: user.id },
    env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  );
  return { accessToken, refreshToken };
}

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: { message: 'Email and password are required' },
      });
    }

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: { message: 'Invalid email or password' },
      });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: { message: 'Invalid email or password' },
      });
    }

    const { accessToken, refreshToken } = generateTokens(user);

    // Set refresh token as httpOnly cookie
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          departmentId: user.departmentId,
          avatar: user.avatar,
        },
        accessToken,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { email, password, name, role } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({
        success: false,
        error: { message: 'Email, password, and name are required' },
      });
    }

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: { message: 'Email already registered' },
      });
    }

    const hash = await bcrypt.hash(password, 12);
    const newUser = {
      id: (users.length + 1).toString(),
      email,
      password: hash,
      name,
      role: role || 'student',
      departmentId: null,
      avatar: null,
    };
    users.push(newUser);

    const { accessToken, refreshToken } = generateTokens(newUser);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      success: true,
      data: {
        user: {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
          role: newUser.role,
          departmentId: newUser.departmentId,
          avatar: newUser.avatar,
        },
        accessToken,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// POST /api/auth/refresh
router.post('/refresh', (req: Request, res: Response) => {
  try {
    const refreshToken = req.cookies?.refreshToken;
    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        error: { message: 'Refresh token not found' },
      });
    }

    const decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as any;
    const user = users.find(u => u.id === decoded.id);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: { message: 'User not found' },
      });
    }

    const tokens = generateTokens(user);

    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      data: { accessToken: tokens.accessToken },
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      error: { message: 'Invalid refresh token' },
    });
  }
});

// POST /api/auth/logout
router.post('/logout', (_req: Request, res: Response) => {
  res.clearCookie('refreshToken');
  res.json({ success: true, message: 'Logged out successfully' });
});

// GET /api/auth/me
router.get('/me', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: { message: 'Not authenticated' } });
  }

  try {
    const decoded = jwt.verify(authHeader.split(' ')[1], env.JWT_SECRET) as any;
    const user = users.find(u => u.id === decoded.id);
    if (!user) {
      return res.status(404).json({ success: false, error: { message: 'User not found' } });
    }

    res.json({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        departmentId: user.departmentId,
        avatar: user.avatar,
      },
    });
  } catch {
    res.status(401).json({ success: false, error: { message: 'Invalid token' } });
  }
});

export default router;
