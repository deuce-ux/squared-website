/* The whole shop. Add, change or remove a book here and the page follows.
   cover is an Open Library cover number, or a picture's address.
   Leave cover out and it is looked up from the isbn. Set soldOut: true to stop orders for a book. */
/* Nothing is for sale yet. To start selling: give every book a price in naira (price: 8500), then set open to true.
   Prices, the basket and ordering all appear together. */
export const open = false;

export const order = {
  whatsapp: "", // put a full number here, such as 2348012345678, and orders go to WhatsApp instead of email
  email: "hello@squared.ng",
};

export const books = [
  { isbn: "9780735211292", title: "Atomic Habits", cover: 12886417, author: "James Clear", kind: "Self-help", about: "Small changes, repeated until they stick." },
  { isbn: "9781455586691", title: "Deep Work", cover: 14859612, author: "Cal Newport", kind: "Self-help", about: "How to focus without distraction, and why it pays." },
  { isbn: "9780804137386", title: "Essentialism", author: "Greg McKeown", kind: "Self-help", about: "Do fewer things, and do them properly." },
  { isbn: "9781936891023", title: "The War of Art", cover: 8138387, author: "Steven Pressfield", kind: "Self-help", about: "On beating the thing that stops you starting." },
  { isbn: "9780804139298", title: "Zero to One", cover: 10240969, author: "Peter Thiel", kind: "Business", about: "Build something new instead of copying what works." },
  { isbn: "9780307887894", title: "The Lean Startup", cover: 7104760, author: "Eric Ries", kind: "Business", about: "Test the idea with real people before you spend on it." },
  { isbn: "9780761178972", title: "Show Your Work!", author: "Austin Kleon", kind: "Business", about: "Get found by sharing what you’re making as you make it." },
  { isbn: "9780857197689", title: "The Psychology of Money", cover: 15256769, author: "Morgan Housel", kind: "Business", about: "Why behaviour matters more with money than maths." },
  { isbn: "9781984878106", title: "Think Again", cover: 10470268, author: "Adam Grant", kind: "Business", about: "The skill of changing your mind." },
  { isbn: "9780062316097", title: "Sapiens", cover: 8594920, author: "Yuval Noah Harari", kind: "Ideas", about: "How our species ended up running the world." },
  { isbn: "9781786330895", title: "Ikigai", cover: 8779011, author: "Héctor García and Francesc Miralles", kind: "Ideas", about: "What people in Okinawa know about a long, busy life." },
  { isbn: "9780807014271", title: "Man’s Search for Meaning", cover: 14860515, author: "Viktor E. Frankl", kind: "Ideas", about: "A psychiatrist on surviving the camps, and finding purpose." },
  { isbn: "9780062315007", title: "The Alchemist", cover: 15091614, author: "Paulo Coelho", kind: "Fiction", about: "A shepherd boy goes looking for treasure." },
  { isbn: "9780525559474", title: "The Midnight Library", cover: 15164860, author: "Matt Haig", kind: "Fiction", about: "A library of every life she could have lived." },
  { isbn: "9780007189885", title: "Purple Hibiscus", cover: 12390511, author: "Chimamanda Ngozi Adichie", kind: "African writers", about: "Kambili grows up in Enugu under a father everyone admires." },
  { isbn: "9780385474542", title: "Things Fall Apart", cover: 12053915, author: "Chinua Achebe", kind: "African writers", about: "Okonkwo, his village, and the world arriving at its door." },
  { isbn: "9781400095209", title: "Half of a Yellow Sun", cover: 8310823, author: "Chimamanda Ngozi Adichie", kind: "African writers", about: "Three lives caught up in the Biafran war." },
  { isbn: "9780435905552", title: "So Long a Letter", cover: 6896880, author: "Mariama Bâ", kind: "African writers", about: "A widow in Dakar writes to her oldest friend." },
  { isbn: "9781524763138", title: "Becoming", cover: 12983462, author: "Michelle Obama", kind: "True stories", about: "From the South Side of Chicago to the White House." },
  { isbn: "9780316253031", title: "An Astronaut’s Guide to Life on Earth", author: "Chris Hadfield", kind: "True stories", about: "What space taught him about preparing for anything." },
];
