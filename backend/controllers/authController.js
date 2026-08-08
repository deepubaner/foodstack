const User = require("../models/User");

// In-memory OTP storage for demo / fast verification
const otpStore = new Map();

exports.sendOtp = async (req, res) => {
  const { mobile } = req.body;
  if (!mobile || mobile.length < 10) {
    return res.status(400).json({ message: "Valid 10-digit mobile number required" });
  }

  // Generate 4-digit OTP
  const otp = Math.floor(1000 + Math.random() * 9000).toString();
  otpStore.set(mobile.trim(), { otp, expires: Date.now() + 5 * 60 * 1000 });

  console.log(`📱 OTP generated for ${mobile}: ${otp}`);

  res.json({
    message: "OTP sent successfully!",
    mobile: mobile.trim(),
    otp: otp // Return OTP so frontend can display friendly notification toast
  });
};

exports.verifyOtp = async (req, res) => {
  const { mobile, otp, name } = req.body;
  const cleanedMobile = mobile ? mobile.trim() : "";

  console.log("📲 OTP verification attempt:", { mobile: cleanedMobile, otp });

  if (!cleanedMobile || !otp) {
    return res.status(400).json({ message: "Mobile number and OTP are required" });
  }

  const storedData = otpStore.get(cleanedMobile);

  // Allow fixed test OTP 1234 or matching stored OTP
  if (otp !== "1234" && (!storedData || storedData.otp !== otp || Date.now() > storedData.expires)) {
    return res.status(400).json({ message: "Invalid or expired OTP. Please try again." });
  }

  try {
    // Find or create user by mobile number
    let user = await User.findOne({ mobile: cleanedMobile });
    if (!user) {
      user = await User.create({
        name: name || `User_${cleanedMobile.slice(-4)}`,
        mobile: cleanedMobile,
        email: `${cleanedMobile}@foodstack.local`
      });
    }

    otpStore.delete(cleanedMobile);

    console.log("✅ Mobile OTP login successful:", cleanedMobile);
    res.json({
      message: "Login success",
      id: user._id,
      name: user.name,
      mobile: user.mobile,
      email: user.email,
      role: user.role
    });
  } catch (err) {
    console.error("❌ Mobile OTP verification error:", err);
    res.status(500).json({ message: "OTP verification error", error: err.message });
  }
};

exports.registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  
  console.log("📝 Registration attempt:", { name, email });
  
  try {
    // Validate input
    if (!name || !email || !password) {
      console.log("❌ Missing required fields");
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log("❌ Email already registered:", email);
      return res.status(400).json({ message: "Email already registered" });
    }

    // Create new user
    const user = await User.create({ name, email, password });
    console.log("✅ User registered successfully:", user.email);
    
    res.status(201).json({ 
      message: "Registered successfully", 
      id: user._id,
      name: user.name,
      email: user.email
    });
  } catch (err) {
    console.error("❌ Registration error:", err);
    res.status(500).json({ message: "Registration error", error: err.message });
  }
};

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  
  console.log("🔐 Login attempt:", email);
  
  try {
    // Validate input
    if (!email || !password) {
      console.log("❌ Missing credentials");
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      console.log("❌ User not found:", email);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      console.log("❌ Invalid password for:", email);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    console.log("✅ Login successful:", email);
    res.json({ 
      message: "Login success", 
      id: user._id, 
      name: user.name,
      email: user.email,
      role: user.role 
    });
  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(500).json({ message: "Login error", error: err.message });
  }
};

exports.loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  
  console.log("👑 Admin login attempt:", email);
  
  try {
    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Find admin user
    const admin = await User.findOne({ email, role: 'admin' });
    if (!admin) {
      console.log("❌ Admin not found:", email);
      return res.status(401).json({ message: "Invalid admin credentials" });
    }

    // Check password
    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      console.log("❌ Invalid admin password");
      return res.status(401).json({ message: "Invalid admin credentials" });
    }

    console.log("✅ Admin login successful:", email);
    res.json({ 
      message: "Admin login success", 
      id: admin._id, 
      name: admin.name,
      email: admin.email,
      role: admin.role 
    });
  } catch (err) {
    console.error("❌ Admin login error:", err);
    res.status(500).json({ message: "Login error", error: err.message });
  }
};

