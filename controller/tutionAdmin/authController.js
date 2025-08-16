
import bcrypt from 'bcrypt';
import db from '../../models/index.js';
import { generateToken } from '../../utils/generateJwtToken.js';
const { TutionAdminUser, TutionDetail, sequelize } = db;
export const registerTutionUser = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { name, email, password, role = 'admin', tutionName, tutionAddress } = req.body;

    // Validate input
    if (!name || !email || !password || !role || !tutionName || !tutionAddress) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if user already exists
    const existingUser = await TutionAdminUser.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user inside transaction
    const newUser = await TutionAdminUser.create(
      {
        name,
        email,
        password: hashedPassword,
        role,
        status: 'active'
      },
      { transaction: t }
    );

    // Create tution details inside transaction
    const newTution = await TutionDetail.create(
      {
        user_id: newUser.id,
        tution_name:tutionName,
        tution_address:tutionAddress
      },
      { transaction: t }
    );

    // ✅ Commit transaction if everything is fine
    await t.commit();

    return res.status(201).json({
      message: 'User registered successfully',
      user: newUser,
      tution: newTution
    });

  } catch (error) {
    // ❌ Rollback transaction if any error
    await t.rollback();
    console.error('Error registering user:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};


//Login controller
// Login
export const loginTutionUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await TutionAdminUser.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // generate token
   const token = generateToken(user.id);

    // set cookie
    res.cookie("tutionAdminUserToken", token, {
      httpOnly: true,  // frontend se JS access nahi karega
      secure: false,   // prod me true (https)
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    res.json({ message: "Login successful", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};