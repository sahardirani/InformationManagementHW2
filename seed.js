const db = require('./db');

// Clear existing data and reseed
function reseedDatabase() {
  console.log('🌱 Starting database reseed...');
  
  db.serialize(() => {
    // Clear existing data
    db.run("DELETE FROM buddies");
    db.run("DELETE FROM events");
    
    console.log('🗑️  Cleared existing data');
    
    // Seed comprehensive buddy data
    const seedBuddies = [
      [
        "Alex Müller",
        "Computer Science master's student passionate about AI and machine learning. Love hiking in the Swiss Alps and playing chess. Always up for a good discussion about technology!",
        "AI,Machine Learning,Hiking,Chess,Photography",
        "EN,DE,FR",
        "alex.mueller@uzh.ch"
      ],
      [
        "Sara Kim",
        "Economics master's student from South Korea. Love coffee culture, exploring new cafes, and discussing global markets. Looking for study buddies for econometrics!",
        "Economics,Finance,Coffee,Culture,Travel",
        "EN,KR,DE",
        "sara.kim@uzh.ch"
      ],
      [
        "Luca Rossi",
        "Data Science student from Italy. Football fanatic and weekend warrior. Love coding, data visualization, and exploring Zurich's nightlife.",
        "Data Science,Football,Coding,Data Visualization,Music",
        "EN,IT,DE",
        "luca.rossi@uzh.ch"
      ],
      [
        "Maya Patel",
        "Psychology master's student with a passion for cognitive science. Book club organizer and meditation enthusiast. Always happy to discuss human behavior!",
        "Psychology,Cognitive Science,Books,Meditation,Yoga",
        "EN,HI,DE",
        "maya.patel@uzh.ch"
      ],
      [
        "Jonas Weber",
        "Electrical Engineering student who loves bouldering and coding projects. Building IoT devices in my spare time. Looking for climbing partners!",
        "Engineering,Bouldering,Coding,IoT,Electronics",
        "DE,EN",
        "jonas.weber@uzh.ch"
      ],
      [
        "Nina Dubois",
        "Law student from France, new to Zurich! Tennis player and art lover. Excited to explore Swiss culture and make new friends.",
        "Law,Tennis,Art,Culture,French Literature",
        "FR,EN,DE",
        "nina.dubois@uzh.ch"
      ],
      [
        "Ahmed Hassan",
        "Business Administration master's student from Egypt. Entrepreneur at heart, love networking events and startup culture. Coffee addict!",
        "Business,Entrepreneurship,Networking,Startups,Coffee",
        "EN,AR,DE",
        "ahmed.hassan@uzh.ch"
      ],
      [
        "Emma Johnson",
        "Environmental Science student passionate about sustainability. Love outdoor activities, cooking, and environmental activism. Let's save the planet together!",
        "Environmental Science,Sustainability,Cooking,Outdoor Activities,Activism",
        "EN,DE",
        "emma.johnson@uzh.ch"
      ],
      [
        "Chen Wei",
        "Mathematics master's student from China. Love solving puzzles, playing Go, and exploring mathematical concepts. Also enjoy photography and hiking.",
        "Mathematics,Puzzles,Go,Photography,Hiking",
        "EN,ZH,DE",
        "chen.wei@uzh.ch"
      ],
      [
        "Isabella Garcia",
        "International Relations student from Spain. Love languages, cultural exchange, and international politics. Flamenco dancer and travel enthusiast!",
        "International Relations,Languages,Cultural Exchange,Politics,Dance",
        "ES,EN,FR,DE",
        "isabella.garcia@uzh.ch"
      ],
      [
        "David Schmidt",
        "Physics PhD student working on quantum computing. Love board games, science fiction, and deep philosophical discussions. Coffee and beer enthusiast.",
        "Physics,Quantum Computing,Board Games,Science Fiction,Philosophy",
        "DE,EN",
        "david.schmidt@uzh.ch"
      ],
      [
        "Priya Sharma",
        "Public Health master's student from India. Yoga instructor and wellness advocate. Love cooking Indian food and exploring Swiss healthcare system.",
        "Public Health,Yoga,Wellness,Cooking,Healthcare",
        "EN,HI,DE",
        "priya.sharma@uzh.ch"
      ]
    ];
    
    const buddyStmt = db.prepare(
      "INSERT INTO buddies (display_name, bio, interests, languages, contact) VALUES (?, ?, ?, ?, ?)"
    );
    
    for (const buddy of seedBuddies) {
      buddyStmt.run(buddy);
    }
    buddyStmt.finalize();
    
    console.log(`✅ Added ${seedBuddies.length} buddy profiles`);
    
    // Seed comprehensive event data
    const seedEvents = [
      [
        "Welcome Party at Züri West",
        "Join us for the official UZH master's students welcome party! Great music, drinks, and networking opportunities. Dress code: smart casual. Looking forward to meeting everyone!",
        "2025-02-15",
        "20:00",
        "Züri West, Club Q",
        "Parties",
        "EN,DE",
        "Alex Müller",
        "alex.mueller@uzh.ch"
      ],
      [
        "Study Marathon - Econometrics",
        "Intensive 4-hour study session for econometrics exam. Bring your notes, calculators, and coffee! We'll work through practice problems together.",
        "2025-02-12",
        "14:00",
        "UZH Main Library, Study Room 3",
        "Study",
        "EN,DE",
        "Sara Kim",
        "sara.kim@uzh.ch"
      ],
      [
        "Morning Lake Run",
        "Beautiful sunrise run around Lake Zurich. All fitness levels welcome! We'll meet at Bürkliplatz and run at a comfortable pace. Coffee after!",
        "2025-02-14",
        "07:30",
        "Bürkliplatz, Lake Zurich",
        "Sports",
        "EN,DE",
        "Luca Rossi",
        "luca.rossi@uzh.ch"
      ],
      [
        "Kunsthaus Museum Visit",
        "Exploring contemporary art at Kunsthaus Zurich. Great for art lovers and anyone interested in Swiss culture. Group discount available!",
        "2025-02-16",
        "11:00",
        "Kunsthaus Zurich",
        "Culture",
        "EN,DE,FR",
        "Maya Patel",
        "maya.patel@uzh.ch"
      ],
      [
        "Career Networking Coffee",
        "Casual networking event for master's students. Discuss career paths, internships, and job opportunities. Bring your business cards!",
        "2025-02-13",
        "16:00",
        "Polyterrasse Café, UZH",
        "Other",
        "EN,DE",
        "Jonas Weber",
        "jonas.weber@uzh.ch"
      ],
      [
        "Bouldering for Beginners",
        "Evening bouldering session at Minimum Zurich. Perfect for beginners! Equipment rental available. Let's climb together!",
        "2025-02-17",
        "18:30",
        "Minimum Zurich Bouldering",
        "Sports",
        "EN,DE",
        "Nina Dubois",
        "nina.dubois@uzh.ch"
      ],
      [
        "Startup Pitch Night",
        "Watch local startups pitch their ideas and network with entrepreneurs. Great for business students and anyone interested in innovation!",
        "2025-02-18",
        "19:00",
        "Impact Hub Zurich",
        "Other",
        "EN,DE",
        "Ahmed Hassan",
        "ahmed.hassan@uzh.ch"
      ],
      [
        "Sustainable Living Workshop",
        "Learn about sustainable living practices in Switzerland. Includes tips on recycling, sustainable shopping, and eco-friendly lifestyle choices.",
        "2025-02-19",
        "15:00",
        "UZH Sustainability Office",
        "Culture",
        "EN,DE",
        "Emma Johnson",
        "emma.johnson@uzh.ch"
      ],
      [
        "Mathematics Problem Solving",
        "Collaborative problem-solving session for advanced mathematics students. Bring challenging problems to solve together!",
        "2025-02-20",
        "10:00",
        "UZH Mathematics Department",
        "Study",
        "EN,DE,ZH",
        "Chen Wei",
        "chen.wei@uzh.ch"
      ],
      [
        "International Food Festival",
        "Cultural exchange through food! Bring a dish from your country and share stories. Great way to learn about different cultures!",
        "2025-02-21",
        "18:00",
        "UZH Student Center",
        "Culture",
        "EN,ES,FR,DE,AR,HI,ZH",
        "Isabella Garcia",
        "isabella.garcia@uzh.ch"
      ],
      [
        "Quantum Computing Discussion",
        "Informal discussion about quantum computing, its applications, and future implications. Open to all science students!",
        "2025-02-22",
        "17:00",
        "UZH Physics Department",
        "Study",
        "EN,DE",
        "David Schmidt",
        "david.schmidt@uzh.ch"
      ],
      [
        "Yoga & Wellness Session",
        "Relaxing yoga session followed by wellness discussion. Perfect for stress relief during exam period. Mats provided!",
        "2025-02-23",
        "16:00",
        "UZH Sports Center",
        "Sports",
        "EN,DE,HI",
        "Priya Sharma",
        "priya.sharma@uzh.ch"
      ],
      [
        "Language Exchange Meetup",
        "Practice different languages in a friendly environment. Bring your native language and learn others! Coffee and snacks provided.",
        "2025-02-24",
        "14:00",
        "Café Lang, Zurich",
        "Culture",
        "EN,DE,FR,ES,IT,AR,HI,ZH,KR",
        "Isabella Garcia",
        "isabella.garcia@uzh.ch"
      ],
      [
        "Hiking Adventure - Uetliberg",
        "Scenic hike to Uetliberg for amazing city views. Moderate difficulty, about 2 hours. Bring water and snacks!",
        "2025-02-25",
        "09:00",
        "Uetliberg Trail Head",
        "Sports",
        "EN,DE",
        "Alex Müller",
        "alex.mueller@uzh.ch"
      ],
      [
        "Book Club - Science Fiction",
        "Discussion of 'The Three-Body Problem' by Liu Cixin. Great for sci-fi fans and anyone interested in Chinese literature!",
        "2025-02-26",
        "19:00",
        "Orell Füssli Bookstore",
        "Culture",
        "EN,DE,ZH",
        "Maya Patel",
        "maya.patel@uzh.ch"
      ]
    ];
    
    const eventStmt = db.prepare(
      "INSERT INTO events (title, message, date, time, place, category, languages, organizer_name, organizer_contact) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );
    
    for (const event of seedEvents) {
      eventStmt.run(event);
    }
    eventStmt.finalize();
    
    console.log(`✅ Added ${seedEvents.length} events`);
    console.log('🎉 Database reseed completed successfully!');
  });
}

// Run the reseed
reseedDatabase();

// Close database connection
setTimeout(() => {
  db.close();
  console.log('📊 Database connection closed');
}, 2000);
