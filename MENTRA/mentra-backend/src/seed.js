const prisma = require("./prisma/client");
const { hashPassword } = require("./lib/password");
const { parseTimeLabel } = require("./lib/scheduleFormat");

// Fictional demo accounts only — not real counselling staff.
const therapists = [
  {
    name: "Dr. Ama Boateng",
    email: "ama.boateng@mentra.test",
    title: "Exam stress & anxiety",
    bio: "Works with students on the anxiety that shows up around exams and deadlines — practical, in-the-moment tools alongside longer-term coping strategies.",
    specializations: ["Anxiety", "Exam stress"],
    qualifications: ["PhD Clinical Psychology", "Licensed Counsellor"],
    experienceYears: 8,
  },
  {
    name: "Dr. Kwame Asante",
    email: "kwame.asante@mentra.test",
    title: "Burnout & sleep",
    bio: "Focuses on the wear-and-tear of balancing coursework, work, and everything else — rebuilding sleep and rest as the foundation, not an afterthought.",
    specializations: ["Burnout", "Sleep"],
    qualifications: ["MSc Counselling Psychology"],
    experienceYears: 6,
  },
  {
    name: "Dr. Efua Mensah",
    email: "efua.mensah@mentra.test",
    title: "Relationships & adjustment",
    bio: "Supports students navigating relationships, homesickness, and the adjustment of campus life — a space to think out loud without judgment.",
    specializations: ["Relationships", "Adjustment"],
    qualifications: ["MA Counselling", "Licensed Therapist"],
    experienceYears: 10,
  },
];

const students = [
  { name: "Ama Owusu", email: "ama.owusu@mentra.test", university: "University of Ghana", programme: "BSc Computer Science" },
  { name: "Kwame Mensah", email: "kwame.mensah@mentra.test", university: "University of Ghana", programme: "BA Economics" },
  { name: "Esi Asante", email: "esi.asante@mentra.test", university: "University of Ghana", programme: "BSc Psychology" },
  { name: "Adwoa Boateng", email: "adwoa.boateng@mentra.test", university: "University of Ghana", programme: "BSc Nursing" },
];

// Past completed sessions + reviews, seeded so therapist ratings aren't empty
// on a fresh demo. studentEmail indexes into `students` above by position.
const pastSessions = [
  { therapistEmail: "ama.boateng@mentra.test", studentEmail: "ama.owusu@mentra.test", daysAgo: 10, rating: 5, comment: "Really helped me get through exam week without spiraling. Practical tips I still use." },
  { therapistEmail: "ama.boateng@mentra.test", studentEmail: "esi.asante@mentra.test", daysAgo: 24, rating: 5, comment: "Patient and easy to talk to. Made me feel heard." },
  { therapistEmail: "ama.boateng@mentra.test", studentEmail: "adwoa.boateng@mentra.test", daysAgo: 3, rating: 4, comment: "Good session, would book again." },
  { therapistEmail: "kwame.asante@mentra.test", studentEmail: "kwame.mensah@mentra.test", daysAgo: 15, rating: 5, comment: "Finally sleeping properly again. Grateful for the practical, no-nonsense advice." },
  { therapistEmail: "kwame.asante@mentra.test", studentEmail: "esi.asante@mentra.test", daysAgo: 30, rating: 4, comment: "Solid advice on managing burnout during a busy semester." },
  { therapistEmail: "efua.mensah@mentra.test", studentEmail: "adwoa.boateng@mentra.test", daysAgo: 7, rating: 5, comment: "Helped me through a really rough patch adjusting to campus life. Highly recommend." },
  { therapistEmail: "efua.mensah@mentra.test", studentEmail: "ama.owusu@mentra.test", daysAgo: 18, rating: 5, comment: "Kind, non-judgmental, and genuinely helpful." },
];

const resources = [
  {
    authorEmail: "ama.boateng@mentra.test",
    title: "Box breathing for exam anxiety",
    body: "Breathe in for 4 counts, hold for 4, breathe out for 4, hold for 4, and repeat for a couple of minutes. It's simple enough to do at your desk right before an exam, and slowing your breathing down like this signals to your nervous system that it's safe to calm down.",
    type: "Guide",
    category: "Anxiety",
    duration: "5 min read",
  },
  {
    authorEmail: "kwame.asante@mentra.test",
    title: "The 5-4-3-2-1 grounding technique",
    body: "When your thoughts are racing, name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste. It pulls your attention out of your head and into the room you're actually in, which is usually enough to take the edge off.",
    type: "Guide",
    category: "Anxiety",
    duration: "3 min read",
  },
  {
    authorEmail: "efua.mensah@mentra.test",
    title: "Building a wind-down routine",
    body: "Your brain takes cues from repetition, not willpower. Pick 2-3 small things you do in the same order every night before bed — dim the lights, put your phone away, read a page of something — and stick with them even on nights you don't feel tired.",
    type: "Article",
    category: "Sleep",
    duration: "4 min read",
  },
  {
    authorEmail: "ama.boateng@mentra.test",
    title: "Naming the thought, not believing it",
    body: "Next time a harsh thought shows up (\"I'm going to fail this\"), try prefacing it with \"I'm having the thought that...\". It sounds small, but it creates a bit of distance between you and the thought, so you can notice it without automatically treating it as fact.",
    type: "Article",
    category: "Anxiety",
    duration: "3 min read",
  },
  {
    authorEmail: "efua.mensah@mentra.test",
    title: "The two-minute rule for procrastination",
    body: "If a task feels too big to start, commit to just two minutes of it — opening the document, writing one sentence, reading one page. You're not promising to finish, just to begin.",
    type: "Article",
    category: "Productivity",
    duration: "3 min read",
  },
  {
    authorEmail: "kwame.asante@mentra.test",
    title: "Resetting your sleep schedule",
    body: "A short guided routine for pulling your sleep schedule back on track after a stretch of late nights, focused on morning light and a consistent wake time rather than forcing yourself to sleep early right away.",
    type: "Video",
    category: "Sleep",
    duration: "12 min watch",
  },
];

const WEEKDAY_START = parseTimeLabel("08:00 AM");
const WEEKDAY_END = parseTimeLabel("04:00 PM");

async function main() {
  const passwordHash = await hashPassword("password123");

  for (const t of therapists) {
    const user = await prisma.user.upsert({
      where: { email: t.email },
      update: { verified: true },
      create: {
        ...t,
        specializations: JSON.stringify(t.specializations),
        qualifications: JSON.stringify(t.qualifications),
        passwordHash,
        role: "THERAPIST",
        verified: true,
      },
    });

    for (let dayOfWeek = 0; dayOfWeek <= 6; dayOfWeek++) {
      const enabled = dayOfWeek >= 1 && dayOfWeek <= 5;
      await prisma.availabilityRule.upsert({
        where: { therapistId_dayOfWeek: { therapistId: user.id, dayOfWeek } },
        update: {},
        create: { therapistId: user.id, dayOfWeek, enabled, startMinute: WEEKDAY_START, endMinute: WEEKDAY_END },
      });
    }
  }
  console.log(`Seeded ${therapists.length} therapist accounts with weekday availability (password: password123)`);

  for (const s of students) {
    await prisma.user.upsert({
      where: { email: s.email },
      update: {},
      create: { ...s, passwordHash, role: "STUDENT" },
    });
  }
  console.log(`Seeded ${students.length} student accounts (password: password123)`);

  await prisma.user.upsert({
    where: { email: "admin@mentra.test" },
    update: {},
    create: { name: "Mentra Admin", email: "admin@mentra.test", passwordHash, role: "ADMIN" },
  });
  console.log("Seeded 1 admin account (admin@mentra.test, password: password123)");

  for (const { authorEmail, ...resource } of resources) {
    const existing = await prisma.resource.findFirst({ where: { title: resource.title } });
    if (existing) continue;
    const author = await prisma.user.findUnique({ where: { email: authorEmail } });
    await prisma.resource.create({ data: { ...resource, authorId: author.id } });
  }
  console.log(`Seeded ${resources.length} resources (skipping any that already exist by title)`);

  let reviewCount = 0;
  for (const session of pastSessions) {
    const therapist = await prisma.user.findUnique({ where: { email: session.therapistEmail } });
    const student = await prisma.user.findUnique({ where: { email: session.studentEmail } });
    const startTime = new Date(Date.now() - session.daysAgo * 24 * 60 * 60 * 1000);

    const existingAppointment = await prisma.appointment.findFirst({
      where: { studentId: student.id, therapistId: therapist.id, startTime },
    });
    const appointment =
      existingAppointment ||
      (await prisma.appointment.create({
        data: {
          studentId: student.id,
          therapistId: therapist.id,
          startTime,
          sessionType: "Video Session",
          status: "confirmed", // past + confirmed => derived "completed" at read time
        },
      }));

    await prisma.review.upsert({
      where: { appointmentId: appointment.id },
      update: {},
      create: {
        appointmentId: appointment.id,
        studentId: student.id,
        therapistId: therapist.id,
        rating: session.rating,
        comment: session.comment,
        createdAt: startTime,
      },
    });
    reviewCount++;
  }
  console.log(`Seeded ${reviewCount} past completed sessions with reviews`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
