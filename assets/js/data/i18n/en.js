// Interface text in English. Keep the same keys as vi.js.
export const en = {
  'common.skip': 'Skip to content',
  'common.language': 'Language',

  'nav.label': 'Main',
  'nav.experience': 'Experience',
  'nav.projects': 'Projects',
  'nav.skills': 'Skills',
  'nav.photography': 'Photography',

  'hero.title': 'I’m Ngô Gia Bảo, a software developer focused on the backend.',
  'hero.lead':
    'I build APIs with Java Spring Boot and ASP.NET Core, and the React interface when a project needs one. I’m a final-year IT student in Cần Thơ, looking for a Backend Developer internship.',
  'hero.projects': 'See my projects',
  'hero.email': 'Email me',

  'receipt.sample': 'Sample bill',
  'receipt.code': 'No.',
  'receipt.table': 'Table 5',
  'receipt.staff': 'Staff',
  'receipt.total': 'Total',
  'receipt.table.occupied': 'occupied',
  'receipt.table.available': 'free',
  'receipt.status.unpaid': 'Not paid yet',
  'receipt.status.paid': 'PAID',
  'receipt.status.cancelled': 'CANCELLED',

  'request.title': 'Try to pay this bill',
  'request.help':
    'Pick who is asking and what they want. Each request passes through the same layers and rules as the backend of my coffee shop project.',
  'request.actor': 'Who is asking',
  'request.actor.creator': 'An, the staff member who made this bill',
  'request.actor.colleague': 'Bình, another staff member',
  'request.actor.manager': 'The branch manager',
  'request.action.pay': 'Pay',
  'request.action.cancel': 'Cancel',
  'request.action.print': 'Print receipt',
  'request.action.create': 'New bill',
  'request.source': 'This runs in your browser with sample data. The real code:',

  'trace.role': 'Owner, manager and staff may call this endpoint. Role accepted.',
  'trace.create.service': 'Opens a transaction. A new bill always starts unpaid; the client cannot choose.',
  'trace.create.validator': 'The table is free and every price matches the current menu.',
  'trace.create.mapper': 'Saves the bill and its drinks. Table 5 is now occupied.',
  'trace.pay.service': 'Opens a transaction. The server decides the new status, not the client.',
  'trace.cancel.service': 'Opens a transaction. The server decides the new status, not the client.',
  'trace.status.validator': 'Locks the bill, then checks branch, creator and status. All fine.',
  'trace.status.validator.owner': 'Staff can only change bills they made themselves. Stopped here.',
  'trace.status.validator.final': 'The bill is already paid or cancelled, so it cannot change. Stopped here.',
  'trace.status.mapper': 'Updates the row only if it is still unpaid, then frees table 5.',
  'trace.print.mapper': 'Loads the bill, the branch name and the drinks.',
  'trace.print.service': 'Any staff of the branch may print, and the bill is paid. Accepted.',
  'trace.print.service.unpaid': 'Only a paid bill gets a receipt. Stopped here.',
  'trace.print.writer': 'Draws an 80 mm receipt as a PDF file.',
  'trace.skipped': 'Not reached. Nothing changed in the database.',

  'experience.title': 'Experience',

  'projects.title': 'Projects',
  'projects.time': 'Time',
  'projects.role': 'My part',
  'projects.stack': 'Built with',
  'projects.size': 'Size',
  'projects.more': 'More work',

  'skills.title': 'Skills, and where I used them',

  'about.title': 'About me',
  'about.now':
    'I like reading requirements closely and turning them into code that other people can follow: one class per use case, business rules on the server, tests beside them.',
  'about.next':
    'My next step is to learn how a real production team works and become a dependable junior engineer. In the long run I want to be a senior engineer who designs systems that scale.',
  'about.studyLabel': 'Education',
  'about.study': 'Information Technology, Nam Can Tho University. Expected graduation: 2027.',
  'about.languageLabel': 'Languages',
  'about.language': 'Vietnamese (native), English (VSTEP level 3, B1, 10/2025).',

  'side.title': 'I also take photos',
  'side.text':
    'For three years I have shot events, portraits and graduations, and helped online media teams at community events in Cần Thơ.',
  'side.link': 'Open the photography page',

  'contact.title': 'Have a backend internship open?',
  'contact.lead': 'Email is the fastest way to reach me.',
  'contact.note': 'Ngô Gia Bảo, Cần Thơ, Vietnam. Built with plain HTML, CSS and JavaScript.',

  'media.title': 'Photos of people, events and quiet places',
  'media.lead':
    'Software is my main work. Photography is what I have done beside it for three years: events, portraits, couples and graduations.',
  'media.gallery': 'Selected photos',
  'media.viewer': 'Photo',
  'media.previous': 'Previous',
  'media.next': 'Next',
  'media.close': 'Close',
  'media.skillsTitle': 'What I do on a shoot',
  'media.eventsTitle': 'Community events in Cần Thơ',
  'media.eventsLead': 'I joined the online media teams of these programmes as a photographer.',
  'media.contactTitle': 'Need a photographer?',
  'media.contactLead': 'Send me the date, the place and what you want to remember.',

  'photos.couple': 'A laughing couple in front of a thatched kitchen, laundry on the line',
  'photos.friends': 'Four friends holding hands on graduation day',
  'photos.aoDai': 'A smiling young woman in a white áo dài in a schoolyard',
  'photos.diploma': 'Two hands holding a red university diploma',
  'photos.portrait': 'A young woman in a tent, holding a pine cone over a basket',
  'photos.gardenHouse': 'A small wooden house in a bamboo garden',
};
