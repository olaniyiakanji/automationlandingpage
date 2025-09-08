export interface TuitionPlan {
  id: string
  label: string
  priceNigeria?: string
  priceInternational?: string
  paystackLink?: string
}

export interface Course {
  id: string
  title: string
  description: string
  duration: string
  basePriceNigeria: string
  basePriceInternational: string
  basePaystackLink: string
  priceNote?: string
  image: string
  planType: "schedule" | "frequency" | "timeslot"
  tuitionPlans: TuitionPlan[]
}



export const courses: Record<string, Course> = {
  "quran-basics": {
    id: "quran-basics",
    title: "From Zero to Qari (Learn to read with tajweed)",
    description:
      `From Zero to Qāri
This 6-month group course is designed to take students from recognizing Arabic letters all the way to reading the Qur’an fluently with proper tajweed. Students will learn in small groups of four, attending fixed class times three days a week. Each session lasts 1 hour.

You’ll find multiple schedule options in the class schedule section. Simply choose the one that suits you best.

Parents registering their children should select a time between Maghrib and Isha West African Time so that at least one parent can be present during the session.

Adult learners are encouraged to choose the 6am-7am or 9pm-10pm WAT slots.

The only requirement for enrollment is that the student must be at least 6 years old. This is an intensive course and each lesson includes assessments that must be completed before the next class.

If you need clarification on anything, feel free to reach out to us via our social media pages.

We’re truly excited to welcome you.
Begin your journey today, fill out the form below and take the first step toward becoming a student of the Qur’an.`,
    duration: "6 months (Starts in September)",
    basePriceNigeria: "₦35,000",
    basePriceInternational: "€50",
    basePaystackLink: "https://paystack.shop/pay/14hap1kxpc",
    image: "/zero.svg",
    planType: "schedule",
    tuitionPlans: [
      {
        id: "mon-thu-sat-subh",
        label: "Mondays, Thursdays & Saturdays - Subh Class (6am - 7am WAT)",
      },
      {
        id: "mon-thu-sat-maghrib",
        label: "Mondays, Thursdays & Saturdays - Maghrib Class (7pm - 8pm WAT)",
      },
      {
        id: "mon-thu-sat-isha",
        label: "Mondays, Thursdays & Saturdays - After Isha Class (9pm - 10pm WAT)",
      },
      {
        id: "tue-fri-sun-subh",
        label: "Tuesdays, Fridays & Sundays - Subh Class (6am - 7am WAT)",
      },
      {
        id: "tue-fri-sun-maghrib",
        label: "Tuesdays, Fridays & Sundays - Maghrib Class (7pm - 8pm WAT)",
      },
      {
        id: "tue-fri-sun-isha",
        label: "Tuesdays, Fridays & Sundays - After Isha Class (9pm - 10pm WAT)",
      },
    ],
  },
  "personalized-learning": {
    id: "personalized-learning",
    title: "Personalized Learning, Flexible timing.",
    description: `Learn at Your Pace

This course is designed for students who prefer flexible timing and a one-on-one learning experience. Unlike our structured programs, this option doesn’t follow a fixed syllabus or guarantee specific progress over a set period. Instead, it offers ease, freedom, and personalized learning.

Students can choose what they wish to focus on whether it’s Tajweed, Qur’an recitation, or Hadith and will be paired with a dedicated teacher/mentor who will conduct classes at a mutually agreed time.

Each session is 30 minutes long, and students can choose from the following weekly plans:

2 sessions per week

3 sessions per week

5 sessions per week

Pricing varies depending on the frequency of sessions.

We’re here to support your goals however you wish to grow in your Islamic learning.

Start when you’re ready. Pick your focus. Set your pace. Fill out the form below and begin your personalized journey today.`,
    duration: "Start Anytime",
    basePriceNigeria: "₦40,000", // Base price, will be overridden by plan
    basePriceInternational: "€55", // Base price, will be overridden by plan
    basePaystackLink: "https://paystack.shop/pay/brv035zgz-",
    priceNote: "Price varies by classes per week",
    image: "/personal.svg",
    planType: "frequency",
    tuitionPlans: [
      {
        id: "2-classes-week",
        label: "2 classes per week",
        priceNigeria: "₦30,000",
        priceInternational: "€45",
        paystackLink: "https://paystack.shop/pay/cdcgdz9fin",
      },
      {
        id: "3-classes-week",
        label: "3 classes per week",
        priceNigeria: "₦40,000",
        priceInternational: "€55",
        paystackLink: "https://paystack.shop/pay/brv035zgz-",
      },
      {
        id: "5-classes-week",
        label: "5 classes per week",
        priceNigeria: "₦50,000",
        priceInternational: "€70",
        paystackLink: "https://paystack.shop/pay/fp001poksw",
      },
    ],
  },
  "arabic-fluency": {
    id: "arabic-fluency",
    title: "Learn to Speak Arabic from beginner to fluent in 1 year.",
    description: `Learn to Speak Arabic in 1 Year
This one-year intensive course is designed for students who can already read Arabic texts and are now ready to take the next step  speaking and understanding the Arabic language fluently.

Students will attend five 1-hour classes each week, focused on practical speaking and comprehension. Every session includes an assessment that must be completed before the next class to ensure consistent progress.

Multiple fixed class schedules are available and students simply choose the option that works best in the class schedule section.

Parents registering children should select a time between Maghrib and Ishā West Afican Time (WAT), so a parent can be present during class.

Adult learners should choose a slot between  6am-7am or after 9pm-10pm west African time when filling the form.

The minimum age requirement for this course is 9 years old.

If you need any clarification, we’re always happy to assist, please reach out through our social media channels.

We’re honored to have you here.
Take the first step toward mastering the Arabic language,  fill out the form below and begin your journey today.`,
    duration: "1 year (Starts in September) ",
    basePriceNigeria: "₦70,000",
    basePriceInternational: "€100",
    basePaystackLink: "https://paystack.shop/pay/q7rnvwvkhm",
    image: "/arabic.svg",
    planType: "timeslot",
    tuitionPlans: [
      {
        id: "subh-class",
        label: "Monday-Friday Subh Class (6am - 7am WAT)",
      },
      {
        id: "maghrib-class",
        label: "Monday-Friday Maghrib Class (7pm - 8pm WAT) Kids only",
      },
      {
        id: "isha-class",
        label: "Monday-Friday After Isha Class (9pm - 10pm WAT)",
      },
    ],
  },
}
