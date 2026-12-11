import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const genresData = [
    {
      name: 'Science Fiction',
      description: 'Speculative fiction exploring futuristic science, space, and technology.',
    },
    {
      name: 'History',
      description: 'Non-fiction works examining past events, civilizations, and biographies.',
    },
    {
      name: 'Computer Science',
      description: 'Foundational texts and practical guides on software, algorithms, and systems.',
    },
    {
      name: 'Mystery & Thriller',
      description: 'Suspenseful narratives driven by puzzles, investigations, and tension.',
    },
    {
      name: 'Fantasy',
      description: 'Imaginative worlds featuring magic systems, myth, and epic quests.',
    },
  ];

  const genresByName = new Map<string, string>();

  for (const genre of genresData) {
    const record = await prisma.genre.upsert({
      where: { name: genre.name },
      update: { description: genre.description },
      create: genre,
    });
    genresByName.set(record.name, record.id);
  }

  const booksData = [
    {
      title: 'Dune',
      author: 'Frank Herbert',
      isbn: '978-0441172719',
      publishedYear: 1965,
      totalCopies: 4,
      copiesTotal: 4,
      copiesAvail: 4,
      genreName: 'Science Fiction',
    },
    {
      title: 'Neuromancer',
      author: 'William Gibson',
      isbn: '978-0441569595',
      publishedYear: 1984,
      totalCopies: 2,
      copiesTotal: 2,
      copiesAvail: 2,
      genreName: 'Science Fiction',
    },
    {
      title: 'The Left Hand of Darkness',
      author: 'Ursula K. Le Guin',
      isbn: '978-0441478125',
      publishedYear: 1969,
      totalCopies: 3,
      copiesTotal: 3,
      copiesAvail: 3,
      genreName: 'Science Fiction',
    },
    {
      title: 'Foundation',
      author: 'Isaac Asimov',
      isbn: '978-0553293357',
      publishedYear: 1951,
      totalCopies: 3,
      copiesTotal: 3,
      copiesAvail: 2,
      genreName: 'Science Fiction',
    },
    {
      title: 'Sapiens: A Brief History of Humankind',
      author: 'Yuval Noah Harari',
      isbn: '978-0062316097',
      publishedYear: 2011,
      totalCopies: 5,
      copiesTotal: 5,
      copiesAvail: 5,
      genreName: 'History',
    },
    {
      title: 'The Silk Roads',
      author: 'Peter Frankopan',
      isbn: '978-1101912379',
      publishedYear: 2015,
      totalCopies: 2,
      copiesTotal: 2,
      copiesAvail: 2,
      genreName: 'History',
    },
    {
      title: 'Guns, Germs, and Steel',
      author: 'Jared Diamond',
      isbn: '978-0393317558',
      publishedYear: 1997,
      totalCopies: 3,
      copiesTotal: 3,
      copiesAvail: 3,
      genreName: 'History',
    },
    {
      title: 'Designing Data-Intensive Applications',
      author: 'Martin Kleppmann',
      isbn: '978-1449373320',
      publishedYear: 2017,
      totalCopies: 4,
      copiesTotal: 4,
      copiesAvail: 3,
      genreName: 'Computer Science',
    },
    {
      title: 'Clean Code',
      author: 'Robert C. Martin',
      isbn: '978-0132350884',
      publishedYear: 2008,
      totalCopies: 3,
      copiesTotal: 3,
      copiesAvail: 3,
      genreName: 'Computer Science',
    },
    {
      title: 'Introduction to Algorithms',
      author: 'Thomas H. Cormen',
      isbn: '978-0262046305',
      publishedYear: 2022,
      totalCopies: 2,
      copiesTotal: 2,
      copiesAvail: 2,
      genreName: 'Computer Science',
    },
    {
      title: 'The Hound of the Baskervilles',
      author: 'Arthur Conan Doyle',
      isbn: '978-0486282145',
      publishedYear: 1902,
      totalCopies: 3,
      copiesTotal: 3,
      copiesAvail: 3,
      genreName: 'Mystery & Thriller',
    },
    {
      title: 'And Then There Were None',
      author: 'Agatha Christie',
      isbn: '978-0062073488',
      publishedYear: 1939,
      totalCopies: 4,
      copiesTotal: 4,
      copiesAvail: 4,
      genreName: 'Mystery & Thriller',
    },
    {
      title: 'Gone Girl',
      author: 'Gillian Flynn',
      isbn: '978-0307588371',
      publishedYear: 2012,
      totalCopies: 2,
      copiesTotal: 2,
      copiesAvail: 1,
      genreName: 'Mystery & Thriller',
    },
    {
      title: 'The Name of the Wind',
      author: 'Patrick Rothfuss',
      isbn: '978-0756404741',
      publishedYear: 2007,
      totalCopies: 3,
      copiesTotal: 3,
      copiesAvail: 3,
      genreName: 'Fantasy',
    },
    {
      title: 'The Hobbit',
      author: 'J.R.R. Tolkien',
      isbn: '978-0547928227',
      publishedYear: 1937,
      totalCopies: 5,
      copiesTotal: 5,
      copiesAvail: 4,
      genreName: 'Fantasy',
    },
    {
      title: 'Mistborn: The Final Empire',
      author: 'Brandon Sanderson',
      isbn: '978-0765350381',
      publishedYear: 2006,
      totalCopies: 3,
      copiesTotal: 3,
      copiesAvail: 3,
      genreName: 'Fantasy',
    },
  ];

  for (const book of booksData) {
    const genreId = genresByName.get(book.genreName);
    if (!genreId) {
      throw new Error(`Missing genreId for genre: ${book.genreName}`);
    }

    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {
        title: book.title,
        author: book.author,
        publishedYear: book.publishedYear,
        totalCopies: book.totalCopies,
        copiesTotal: book.copiesTotal,
        copiesAvail: book.copiesAvail,
        genreId,
      },
      create: {
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        publishedYear: book.publishedYear,
        totalCopies: book.totalCopies,
        copiesTotal: book.copiesTotal,
        copiesAvail: book.copiesAvail,
        genreId,
      },
    });
  }

  const defaultHash = await bcrypt.hash('secret123', 10);

  const librarian = await prisma.user.upsert({
    where: { email: 'librarian@library.local' },
    update: { name: 'Head Librarian', role: Role.LIBRARIAN, passwordHash: defaultHash },
    create: {
      email: 'librarian@library.local',
      name: 'Head Librarian',
      passwordHash: defaultHash,
      role: Role.LIBRARIAN,
    },
  });

  const patron = await prisma.user.upsert({
    where: { email: 'patron@library.local' },
    update: { name: 'Sample Patron', role: Role.PATRON, passwordHash: defaultHash },
    create: {
      email: 'patron@library.local',
      name: 'Sample Patron',
      passwordHash: defaultHash,
      role: Role.PATRON,
    },
  });

  const dune = await prisma.book.findUnique({ where: { isbn: '978-0441172719' } });
  if (dune) {
    await prisma.review.upsert({
      where: {
        bookId_userId: {
          bookId: dune.id,
          userId: patron.id,
        },
      },
      update: {
        rating: 5,
        comment: 'Rich world-building and political intrigue.',
      },
      create: {
        bookId: dune.id,
        userId: patron.id,
        rating: 5,
        comment: 'Rich world-building and political intrigue.',
      },
    });
  }

  console.log(
    `Seeded ${genresData.length} genres, ${booksData.length} books, and users (${librarian.email}, ${patron.email}).`,
  );
}

main()
  .catch((err) => {
    console.error('Error seeding database:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
