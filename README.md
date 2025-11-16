# UZH Buddy Finder

A web application designed to help new master's students at the University of Zurich (UZH) find study buddies and casual event companions.

## Purpose

Starting university in a new environment can be challenging. UZH Buddy Finder connects students with similar interests, helping them find study partners, event companions, and build meaningful relationships within the UZH community.

## Features

### For Study Buddies
- **Create Profiles**: Share your interests, languages, and academic background
- **Browse Students**: Discover other students with similar interests
- **Advanced Filtering**: Filter by interests, programs, or languages
- **Direct Contact**: Connect via provided contact information

### For Events
- **Post Events**: Share event intentions or invitations
- **Browse Events**: Discover events by category, date, and location
- **Smart Filtering**: Filter by category, date, location, and language
- **Contact Organizers**: Reach out to event organizers directly

### Admin Features
- **Admin Console**: Secure admin access with verification code
- **Content Management**: Delete inappropriate content (buddies and events)
- **Moderation Tools**: Maintain community standards

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd buddy-finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   ADMIN_TOKEN=UZH2025
   ```

4. **Initialize the database**
   The database will be automatically created and seeded with sample data on first run.

5. **Start the application**
   ```bash
   npm start
   ```

6. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

## Database

The application uses SQLite for data storage with two main tables:

- **buddies**: Student profiles with interests, languages, and contact information
- **events**: Event listings with details, categories, and organizer information

### Seeding Data
To reset and populate the database with sample data:
```bash
node seed.js
```

## Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Frontend**: EJS templating, Tailwind CSS
- **Styling**: Tailwind CSS with custom orange theme
- **Icons**: Emoji-based icons for visual appeal

## Project Structure

```
buddy-finder/
├── public/                 # Static assets
│   ├── filters.js         # Client-side filtering logic
│   └── styles.css         # Custom styles
├── src/
│   ├── controller/        # Route controllers
│   │   └── controller.js  # Main application logic
│   └── route/            # Route definitions
│       └── route.js      # Express routes
├── views/                # EJS templates
│   ├── discover.ejs      # Main application page
│   ├── buddy_new.ejs     # Create buddy profile
│   └── event_new.ejs     # Create event
├── db.js                 # Database configuration
├── server.js             # Main server file
├── route.index.js        # Root route handler
├── seed.js               # Database seeding script
├── logger.js             # Logging utilities
├── data.sqlite           # SQLite database file
├── package.json          # Dependencies and scripts
├── LICENSE               # MIT License
└── README.md             # This file
```

## Privacy & Security

- **No Registration Required**: Users can create profiles without accounts
- **Public Information Only**: All shared information is visible to everyone
- **Admin Verification**: Admin functions require verification code
- **Data Transparency**: Clear privacy guidelines for users

## AI Disclosure

This application was developed with no assistance of generative AI tools. All final decisions regarding functionality, design choices, and content were made by human developers.

## Community Guidelines

- Be respectful and inclusive in all interactions
- Keep content relevant to university life and student activities
- Use appropriate language and avoid spam or promotional content
- Report any inappropriate content or behavior
- Meet in public places for first-time encounters

## Deployment

### Environment Variables
- `PORT`: Server port (default: 3000)
- `ADMIN_TOKEN`: Admin verification code (default: UZH2025)

### Production Considerations
- Set up proper environment variables
- Configure database backups
- Set up monitoring and logging
- Consider using a process manager like PM2

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For questions, bug reports, or feature requests, please contact the development team through university channels.

## Acknowledgments

- Built for the UZH Master's student community
- Inspired by the need for better student connections
- Thanks to the UZH community for feedback and support

---

**Built with ❤️ for the UZH Master's student community**
