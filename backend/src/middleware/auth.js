export const authenticate = (req, res, next) => {
  const userId = req.headers['user-id'];
  
  if (!userId) {
    return res.status(401).json({ error: "Authentication required" });
  }
  
  req.userId = parseInt(userId);
  next();
};

export const authorizeManager = (req, res, next) => {
  const user = req.users.find(u => u.id === req.userId);
  
  if (!user || user.role !== 'manager') {
    return res.status(403).json({ error: "Manager access required" });
  }
  
  next();
};