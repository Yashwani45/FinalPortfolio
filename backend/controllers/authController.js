export const login = async (req, res) => {
  const { email, password } = req.body;

  // ======================
  // ❌ VALIDATION
  // ======================
  if (!email || !password) {
    return res.status(400).json({
      message: 'Email and password are required'
    });
  }

  try {
    // ======================
    // 🔐 HARD CODED ADMIN
    // ======================
    const ADMIN_EMAIL = "admin@gmail.com";
    const ADMIN_PASSWORD = "admin123";

    // ======================
    // 🔍 CHECK CREDENTIALS
    // ======================
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      return res.status(200).json({
        message: 'Login successful',
        user: {
          email: ADMIN_EMAIL,
          role: 'admin'
        }
      });
    }

    // ======================
    // ❌ INVALID LOGIN
    // ======================
    return res.status(401).json({
      message: 'Invalid email or password'
    });

  } catch (error) {
    return res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
};


// ======================
// 🚪 LOGOUT (OPTIONAL)
// ======================
export const logout = async (req, res) => {
  return res.status(200).json({
    message: 'Logged out successfully'
  });
};


// ======================
// 👤 GET ME (STATIC)
// ======================
export const getMe = async (req, res) => {
  return res.status(200).json({
    user: {
      email: "admin@gmail.com",
      role: "admin"
    }
  });
};