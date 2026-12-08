const supabase = require('../config/db');
const authMiddleware = require('./auth');

const studentCache = new Map();

async function findOrCreateStudent(email, displayName) {
  if (studentCache.has(email)) {
    return studentCache.get(email);
  }

  const { data: existing } = await supabase
    .from('students')
    .select('student_id')
    .eq('email', email)
    .maybeSingle();

  if (existing) {
    studentCache.set(email, existing.student_id);
    return existing.student_id;
  }

  const { data: created, error } = await supabase
    .from('students')
    .insert({ email, display_name: displayName || 'Anonymous' })
    .select('student_id')
    .single();

  if (error) throw error;

  studentCache.set(email, created.student_id);
  return created.student_id;
}

// Resolves req.student for endpoints that need a student identity.
// Accepts either a Supabase Auth Bearer token or an anonymous
// x-student-key header (per-device UUID, no login required).
const studentMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      return authMiddleware(req, res, async (err) => {
        if (err) return next(err);
        try {
          req.student = {
            id: await findOrCreateStudent(req.user.email, req.user.email)
          };
          next();
        } catch (e) {
          next(e);
        }
      });
    }

    const key = req.headers['x-student-key'];
    if (!key || !/^[0-9a-fA-F-]{36}$/.test(key)) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Missing x-student-key header'
      });
    }

    req.student = {
      id: await findOrCreateStudent(`anon-${key}@guest.parksmart`, 'Anonymous')
    };
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = studentMiddleware;
