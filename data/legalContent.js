// Shared static content for the Terms, Privacy, and FAQ screens/modals —
// kept in one place so Settings, the landing page Footer, and components/FAQ.js
// all show the same text instead of drifting copies.

export const FAQ_ITEMS = [
  {
    id: 1,
    question: "What is Mentra?",
    answer:
      "Mentra is a mental health support platform designed to help university students connect with counsellors and therapists, book sessions, communicate securely, and access mental health support.",
  },
  {
    id: 2,
    question: "Who can use Mentra?",
    answer:
      "Mentra is designed primarily for university students who want convenient access to professional mental health and counselling support, and for the counsellors/therapists who support them.",
  },
  {
    id: 3,
    question: "How do I find a counsellor?",
    answer:
      "After creating an account, browse available counsellors and therapists on the Counsellors page, filter by specialization, and view each profile before booking.",
  },
  {
    id: 4,
    question: "Can I book an appointment online?",
    answer:
      "Yes. Students can view a counsellor's real available time slots and request a session directly through the platform. The counsellor then accepts or declines the request.",
  },
  {
    id: 5,
    question: "Can I communicate with my counsellor online?",
    answer: "Yes. Mentra provides real-time secure messaging between a student and the counsellors they've booked with.",
  },
  {
    id: 6,
    question: "Is my information kept private?",
    answer:
      "Personal information and conversations are only accessible to the accounts involved in a conversation or appointment — see the Privacy Policy for details on what's stored and why.",
  },
  {
    id: 7,
    question: "How do I change or reset my password?",
    answer:
      "You can change your password anytime from Settings > Privacy & Security. If you're signed out, use \"Forgot password?\" on the login screen, which verifies your identity with your security question.",
  },
];

export function TermsContent() {
  return [
    {
      heading: "Acceptance of terms",
      body: "By creating an account and using Mentra, you agree to use the platform respectfully and only for its intended purpose: connecting students with mental health support.",
    },
    {
      heading: "Not a crisis service",
      body: "Mentra facilitates scheduled support between students and counsellors. It is not a substitute for emergency services. If you are in immediate danger, contact local emergency services or a crisis hotline directly.",
    },
    {
      heading: "Accounts",
      body: "You're responsible for keeping your login credentials secure and for the accuracy of the information on your profile. Therapist accounts are expected to represent genuine qualifications.",
    },
    {
      heading: "Appointments",
      body: "Booking a session sends a request to the counsellor's calendar; a booking is only confirmed once the counsellor accepts it. Either party may cancel a pending or confirmed session ahead of time.",
    },
    {
      heading: "Acceptable use",
      body: "Messaging and reviews on Mentra must not be used to harass, impersonate, or share content unrelated to counselling support. Accounts found to misuse the platform may be suspended.",
    },
    {
      heading: "Changes",
      body: "These terms may be updated as the platform evolves. Continued use of Mentra after a change means you accept the updated terms.",
    },
  ];
}

export function PrivacyContent() {
  return [
    {
      heading: "What we collect",
      body: "Your name, email, and role-specific profile details (e.g. programme and university for students; specializations and qualifications for therapists), plus the appointments, messages, mood check-ins, and reviews you create while using Mentra.",
    },
    {
      heading: "How it's used",
      body: "Your profile is shown to the other party in an appointment or conversation so they know who they're speaking with. Mood check-ins are private to your own account. Reviews you leave are shown publicly against the therapist you reviewed, without your comment being attributed beyond your name unless you choose to include it.",
    },
    {
      heading: "Who can see what",
      body: "Messages are only visible to the sender and receiver. Appointment notes written by a therapist are private to that therapist and are never shown to the student. Contact Support submissions are stored so the support inbox can follow up with you.",
    },
    {
      heading: "Security",
      body: "Passwords are never stored in plain text — they're hashed before being saved. Sessions use a signed token that expires automatically.",
    },
    {
      heading: "Your choices",
      body: "You can update or remove profile details at any time from your Profile screen, and control which notifications you receive from Settings.",
    },
  ];
}
