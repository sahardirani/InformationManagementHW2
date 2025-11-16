const db = require("../../db");

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "UZH2025";

function hasValidAdminToken(req) {
  const fromQuery = req.query && req.query.admin;
  const fromBody = req.body && req.body.admin;
  const fromHeader = req.headers && req.headers["x-admin-token"];
  const token = fromQuery || fromBody || fromHeader;
  return token === ADMIN_TOKEN;
}

exports.renderDiscover = (req, res) => {
  const tab =
    req.query.tab === "events"
      ? "events"
      : req.query.tab === "about"
      ? "about"
      : "buddies";
  const adminMode = hasValidAdminToken(req);
  res.render("discover", {
    tab,
    admin: adminMode,
    adminToken: adminMode ? ADMIN_TOKEN : "",
  });
};

// API endpoint for getting buddies with pagination and filtering
exports.getBuddies = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const offset = (page - 1) * limit;
  
  // Build filter conditions
  const filters = [];
  const params = [];
  
  if (req.query.interests) {
    filters.push("(LOWER(interests) LIKE ? OR LOWER(bio) LIKE ?)");
    const interestTerm = `%${req.query.interests.toLowerCase()}%`;
    params.push(interestTerm, interestTerm);
  }
  
  if (req.query.program) {
    filters.push("(LOWER(bio) LIKE ? OR LOWER(display_name) LIKE ?)");
    const programTerm = `%${req.query.program.toLowerCase()}%`;
    params.push(programTerm, programTerm);
  }
  
  if (req.query.language) {
    filters.push("LOWER(languages) LIKE ?");
    params.push(`%${req.query.language.toLowerCase()}%`);
  }
  
  const whereClause = filters.length > 0 ? `WHERE ${filters.join(' AND ')}` : '';
  
  // Get total count
  const countQuery = `SELECT COUNT(*) as total FROM buddies ${whereClause}`;
  db.get(countQuery, params, (err, countResult) => {
    if (err) return res.status(500).json({ error: "Database error" });
    
    const total = countResult.total;
    const totalPages = Math.ceil(total / limit);
    
    // Get paginated results
    const dataQuery = `SELECT * FROM buddies ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`;
    db.all(dataQuery, [...params, limit, offset], (err, buddies) => {
      if (err) return res.status(500).json({ error: "Database error" });
      
      res.json({
        buddies,
        pagination: {
          currentPage: page,
          totalPages,
          totalItems: total,
          itemsPerPage: limit,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      });
    });
  });
};

// API endpoint for getting events with pagination and filtering
exports.getEvents = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const offset = (page - 1) * limit;
  
  // Build filter conditions
  const filters = [];
  const params = [];
  
  if (req.query.category) {
    filters.push("LOWER(category) = ?");
    params.push(req.query.category.toLowerCase());
  }
  
  if (req.query.date) {
    filters.push("date = ?");
    params.push(req.query.date);
  }
  
  if (req.query.location) {
    filters.push("LOWER(place) LIKE ?");
    params.push(`%${req.query.location.toLowerCase()}%`);
  }
  
  if (req.query.language) {
    filters.push("LOWER(languages) LIKE ?");
    params.push(`%${req.query.language.toLowerCase()}%`);
  }
  
  const whereClause = filters.length > 0 ? `WHERE ${filters.join(' AND ')}` : '';
  
  // Get total count
  const countQuery = `SELECT COUNT(*) as total FROM events ${whereClause}`;
  db.get(countQuery, params, (err, countResult) => {
    if (err) return res.status(500).json({ error: "Database error" });
    
    const total = countResult.total;
    const totalPages = Math.ceil(total / limit);
    
    // Get paginated results
    const dataQuery = `SELECT * FROM events ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`;
    db.all(dataQuery, [...params, limit, offset], (err, events) => {
      if (err) return res.status(500).json({ error: "Database error" });
      
      res.json({
        events,
        pagination: {
          currentPage: page,
          totalPages,
          totalItems: total,
          itemsPerPage: limit,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      });
    });
  });
};

exports.renderBuddyNew = (req, res) => {
  res.render("buddy_new");
};

exports.createBuddy = (req, res) => {
  const { display_name, bio, interests, languages, contact } = req.body;
  if (!display_name || !contact)
    return res.status(400).send("Missing required fields");
  if (bio && bio.length > 140) return res.status(400).send("Bio too long");
  const interestsText = Array.isArray(interests)
    ? interests.join(",")
    : interests || "";
  const languagesText = Array.isArray(languages)
    ? languages.join(",")
    : languages || "";
  db.run(
    "INSERT INTO buddies (display_name, bio, interests, languages, contact) VALUES (?, ?, ?, ?, ?)",
    [
      display_name.trim(),
      (bio || "").trim(),
      interestsText.trim(),
      languagesText.trim(),
      contact.trim(),
    ],
    function (err) {
      if (err) return res.status(500).send("DB error");
      res.redirect("/?tab=buddies");
    }
  );
};

exports.renderEventNew = (req, res) => {
  res.render("event_new");
};

exports.createEvent = (req, res) => {
  const {
    title,
    message,
    date,
    time,
    place,
    category,
    languages,
    organizer_name,
    organizer_contact,
  } = req.body;
  if (!title || !organizer_name || !organizer_contact)
    return res.status(400).send("Missing required fields");
  if (message && message.length > 280)
    return res.status(400).send("Message too long");
  const languagesText = Array.isArray(languages)
    ? languages.join(",")
    : languages || "";
  db.run(
    "INSERT INTO events (title, message, date, time, place, category, languages, organizer_name, organizer_contact) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [
      (title || "").trim(),
      (message || "").trim(),
      (date || "").trim(),
      (time || "").trim(),
      (place || "").trim(),
      (category || "Other").trim(),
      languagesText.trim(),
      (organizer_name || "").trim(),
      (organizer_contact || "").trim(),
    ],
    function (err) {
      if (err) return res.status(500).send("DB error");
      res.redirect("/?tab=events");
    }
  );
};

exports.deleteBuddy = (req, res) => {
  if (!hasValidAdminToken(req)) return res.status(403).send("Forbidden");
  db.run("DELETE FROM buddies WHERE id = ?", [req.params.id], function (err) {
    if (err) return res.status(500).send("DB error");
    res.redirect("/?tab=buddies");
  });
};

exports.deleteEvent = (req, res) => {
  if (!hasValidAdminToken(req)) return res.status(403).send("Forbidden");
  db.run("DELETE FROM events WHERE id = ?", [req.params.id], function (err) {
    if (err) return res.status(500).send("DB error");
    res.redirect("/?tab=events");
  });
};

exports.editBuddy = (req, res) => {
  // Debug: Log the request data
  console.log('=== EDIT BUDDY SERVER DEBUG ===');
  console.log('Query admin:', req.query ? req.query.admin : 'undefined');
  console.log('Body admin:', req.body ? req.body.admin : 'undefined');
  console.log('Body exists:', !!req.body);
  console.log('Header admin:', req.headers["x-admin-token"]);
  console.log('Expected token:', ADMIN_TOKEN);
  console.log('Has valid token:', hasValidAdminToken(req));
  console.log('================================');
  
  if (!hasValidAdminToken(req)) return res.status(403).json({ 
    success: false, 
    error: "Access denied: Invalid admin token" 
  });
  const { display_name, bio, interests, languages, contact } = req.body;
  
  // Validation
  if (!display_name || !contact) {
    return res.status(400).json({ 
      success: false, 
      error: "Missing required fields: Display name and contact are required" 
    });
  }
  if (bio && bio.length > 140) {
    return res.status(400).json({ 
      success: false, 
      error: "Bio too long: Maximum 140 characters allowed" 
    });
  }
  
  const interestsText = Array.isArray(interests)
    ? interests.join(",")
    : interests || "";
  const languagesText = Array.isArray(languages)
    ? languages.join(",")
    : languages || "";
    
  db.run(
    "UPDATE buddies SET display_name = ?, bio = ?, interests = ?, languages = ?, contact = ? WHERE id = ?",
    [
      display_name.trim(),
      (bio || "").trim(),
      interestsText.trim(),
      languagesText.trim(),
      contact.trim(),
      req.params.id,
    ],
    function (err) {
      if (err) return res.status(500).json({ 
        success: false, 
        error: "Database error occurred" 
      });
      res.json({ 
        success: true, 
        message: "Buddy profile updated successfully" 
      });
    }
  );
};

exports.editEvent = (req, res) => {
  if (!hasValidAdminToken(req)) return res.status(403).json({ 
    success: false, 
    error: "Access denied: Invalid admin token" 
  });
  const {
    title,
    message,
    date,
    time,
    place,
    category,
    languages,
    organizer_name,
    organizer_contact,
  } = req.body;
  
  // Validation
  if (!title || !organizer_name || !organizer_contact) {
    return res.status(400).json({ 
      success: false, 
      error: "Missing required fields: Title, organizer name, and contact are required" 
    });
  }
  if (message && message.length > 280) {
    return res.status(400).json({ 
      success: false, 
      error: "Message too long: Maximum 280 characters allowed" 
    });
  }
  
  const languagesText = Array.isArray(languages)
    ? languages.join(",")
    : languages || "";
    
  db.run(
    "UPDATE events SET title = ?, message = ?, date = ?, time = ?, place = ?, category = ?, languages = ?, organizer_name = ?, organizer_contact = ? WHERE id = ?",
    [
      (title || "").trim(),
      (message || "").trim(),
      (date || "").trim(),
      (time || "").trim(),
      (place || "").trim(),
      (category || "Other").trim(),
      languagesText.trim(),
      (organizer_name || "").trim(),
      (organizer_contact || "").trim(),
      req.params.id,
    ],
    function (err) {
      if (err) return res.status(500).json({ 
        success: false, 
        error: "Database error occurred" 
      });
      res.json({ 
        success: true, 
        message: "Event updated successfully" 
      });
    }
  );
};