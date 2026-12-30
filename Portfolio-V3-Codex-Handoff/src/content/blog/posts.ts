import type { Entry } from "./types";
import { fullName } from "../site.ts";

export const posts: Entry[] = [
  // POST: LI-001
  {
    status: "published",
    publishedAt: "2026-12-26T09:30:00+05:30",

    slug: "why-a-pending-task-had-a-completion-timestamp",

    title: "Why a pending task had a completion timestamp",

    excerpt:
      "A PostgreSQL column default unexpectedly populated completed_at when creating a pending task. An Alembic migration restored the correct business behavior.",

    category: "Database defaults",

    tags: [
      "Backend Engineering",
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "PostgreSQL",
      "Pydantic",
      "Alembic",
    ],

    author: fullName,

    sections: [
      {
        id: "the-problem",
        heading: "The problem",
        blocks: [
          {
            type: "paragraph",
            text: "I never sent a completion timestamp. So why did my database generate one for a task that was still pending?",
          },
          {
            type: "paragraph",
            text: "While building my Task Management API with FastAPI, I encountered a bug that made me appreciate the distinction between Pydantic, SQLAlchemy and PostgreSQL.",
          },
          {
            type: "paragraph",
            text: "The request passed validation. The database insert succeeded. Yet the stored data was incorrect.",
          },
        ],
      },

      {
        id: "understanding-the-layers",
        heading: "Understanding the three layers",
        blocks: [
          {
            type: "paragraph",
            text: "Pydantic — What data should the API accept and return?",
          },
          {
            type: "paragraph",
            text: "SQLAlchemy — How should Python objects map to database records?",
          },
          {
            type: "paragraph",
            text: "PostgreSQL — What constraints and defaults should govern stored data?",
          },
        ],
      },

      {
        id: "root-cause",
        heading: "What actually happened?",
        blocks: [
          {
            type: "paragraph",
            text: "Pydantic validated the request. SQLAlchemy handled the database operation. PostgreSQL supplied the missing timestamp through a column default.",
          },
          {
            type: "paragraph",
            text: "Each layer behaved exactly as configured. The configuration itself was wrong.",
          },
        ],
      },

      {
        id: "the-solution",
        heading: "The solution",
        blocks: [
          {
            type: "paragraph",
            text: "I removed the unintended database default through an Alembic migration, restoring the expected behavior.",
          },
          {
            type: "paragraph",
            text: "created_at — Set upon creation.",
          },
          {
            type: "paragraph",
            text: "completed_at — Remain NULL until completion.",
          },
        ],
      },

      {
        id: "engineering-reflection",
        heading: "The engineering reflection",
        blocks: [
          {
            type: "paragraph",
            text: "When designing your next API, ask yourself two questions:",
          },
          {
            type: "paragraph",
            text: "Which layer should own this field?",
          },
          {
            type: "paragraph",
            text: "What event should populate it?",
          },
        ],
      },
    ],

    takeaway: "Valid input doesn't guarantee correct business data.",

    linkedinUrl: "https://lnkd.in/p/dQmphs8g",

    media: {
      type: "image",
      src: "LI-001.png",
      alt: "Technical illustration explaining how an unintended PostgreSQL column default populated the completion timestamp of a pending task.",
    },
  },

  // POST: LI-002
  {
    status: "published",
    publishedAt: "2026-12-26T16:30:00+05:30",

    slug: "why-did-renaming-a-task-erase-its-due-date",

    title: "Why did renaming a task erase its due date?",

    excerpt:
      "A PATCH request can omit a due date or explicitly clear it. Pydantic's exclude_unset=True keeps the two requests distinct.",

    category: "API design",

    tags: [
      "FastAPI",
      "Python",
      "Pydantic",
      "Backend Engineering",
      "REST API",
      "PATCH",
    ],

    author: fullName,

    sections: [
      {
        id: "the-problem",
        heading: "The problem",
        blocks: [
          {
            type: "paragraph",
            text: 'A task is due on 28 December. You rename it to "Ship API". The title updates, but the deadline disappears.',
          },
          {
            type: "paragraph",
            text: "Here's how that can happen in a FastAPI PATCH endpoint.",
          },
        ],
      },

      {
        id: "understanding-the-requests",
        heading: "Two requests, two intentions",
        blocks: [
          {
            type: "paragraph",
            text: "The first request updates the title while preserving the existing deadline.",
          },
          {
            type: "code",
            language: "json",
            text: `{
  "title": "Ship API"
}`,
          },
          {
            type: "paragraph",
            text: "The second request updates the title and explicitly clears the deadline.",
          },
          {
            type: "code",
            language: "json",
            text: `{
  "title": "Ship API",
  "due_date": null
}`,
          },
        ],
      },

      {
        id: "root-cause",
        heading: "What actually happened?",
        blocks: [
          {
            type: "paragraph",
            text: "If due_date defaults to None in your Pydantic model, a plain model_dump() produces the same dictionary for both requests.",
          },
          {
            type: "code",
            language: "python",
            text: `changes = payload.model_dump()`,
          },
          {
            type: "paragraph",
            text: "Write every field back to the database and both requests erase the deadline, even though the first request never intended to modify it.",
          },
        ],
      },

      {
        id: "the-solution",
        heading: "The solution",
        blocks: [
          {
            type: "paragraph",
            text: "The fix in Pydantic v2 is one line.",
          },
          {
            type: "code",
            language: "python",
            text: `changes = payload.model_dump(exclude_unset=True)`,
          },
          {
            type: "paragraph",
            text: "Apply only those changes. An omitted field stays out of the update. An explicit null still gets through.",
          },
        ],
      },

      {
        id: "the-wrong-alternative",
        heading: "Why exclude_none is not the answer",
        blocks: [
          {
            type: "code",
            language: "python",
            text: `changes = payload.model_dump(exclude_none=True)`,
          },
          {
            type: "paragraph",
            text: "The tempting alternative, exclude_none=True, would silently ignore the request to clear the date.",
          },
          {
            type: "paragraph",
            text: "An omitted field and an explicitly null field represent two different intentions. Your API must preserve that distinction.",
          },
        ],
      },

      {
        id: "engineering-reflection",
        heading: "The engineering reflection",
        blocks: [
          {
            type: "paragraph",
            text: "One test worth adding to your API suite is verifying that fields omitted from a PATCH request remain unchanged.",
          },
          {
            type: "paragraph",
            text: "After a successful update, do you also check what stayed unchanged?",
          },
        ],
      },
    ],

    takeaway:
      "A successful PATCH request should preserve fields the client never intended to modify. An omitted field is not the same as an explicit null.",

    linkedinUrl: "https://lnkd.in/p/dZkCDvAy",

    media: {
      type: "image",
      src: "LI-002.png",
      alt: "Technical illustration explaining how Pydantic's exclude_unset parameter prevents unintended due date removal during a FastAPI PATCH request.",
    },
  },

  // POST: LI-003
  {
    status: "published",
    publishedAt: "2026-12-26T21:30:00+05:30",

    slug: "valid-jwt-access-denied",
    title: "Valid JWT, access denied?",
    excerpt:
      "A valid token identifies a user. The API still needs to check resource ownership before granting access.",

    category: "API security",
    tags: [
      "BackendEngineering",
      "FastAPI",
      "Python",
      "APISecurity",
      "SoftwareEngineering",
    ],

    author: fullName,

    sections: [
      {
        id: "the-problem",
        heading: "The problem",
        blocks: [
          {
            type: "paragraph",
            text: "A valid JWT proves that I'm authenticated. But does it give me access to someone else's data?",
          },
          {
            type: "paragraph",
            text: "While building my Task Management API with FastAPI, I came across an important distinction in backend security.",
          },
        ],
      },
      {
        id: "authentication-vs-authorization",
        heading: "Authentication vs authorization",
        blocks: [
          {
            type: "paragraph",
            text: "Authentication — Who are you?",
          },
          {
            type: "paragraph",
            text: "Authorization — What are you allowed to do?",
          },
        ],
      },
      {
        id: "the-scenario",
        heading: "Consider a simple scenario",
        blocks: [
          {
            type: "paragraph",
            text: "User A creates a private task.",
          },
          {
            type: "paragraph",
            text: "User B logs in with valid credentials.",
          },
          {
            type: "paragraph",
            text: "User B requests User A's task.",
          },
          {
            type: "paragraph",
            text: "Authentication succeeds. But authorization must prevent access.",
          },
        ],
      },
      {
        id: "backend-implementation",
        heading: "How should the backend handle it?",
        blocks: [
          {
            type: "paragraph",
            text: "Verify the access token.",
          },
          {
            type: "paragraph",
            text: "Identify the authenticated user.",
          },
          {
            type: "paragraph",
            text: "Enforce resource ownership.",
          },
          {
            type: "paragraph",
            text: "Perform the operation only if permitted.",
          },
        ],
      },
      {
        id: "engineering-reflection",
        heading: "The engineering reflection",
        blocks: [
          {
            type: "paragraph",
            text: "A protected endpoint can still expose unprotected data.",
          },
          {
            type: "paragraph",
            text: "Whenever you build an API, test it with two different users. Verify that each user can access only the resources they're entitled to.",
          },
        ],
      },
    ],

    takeaway:
      "When testing your endpoints, do you check both who gets access and who should be denied?",

    linkedinUrl: "https://lnkd.in/p/dZVQQmdT",

    media: {
      type: "image",
      src: "LI-003.png",
      alt: "Illustration explaining authentication, authorization and resource ownership in a JWT-protected FastAPI application.",
    },
  },


  // POST: LI-004
  {
  status: "published",
  publishedAt: "2026-12-27T09:30:00+05:30",

  slug: "how-failed-logins-reveal-existing-accounts",
  title: "How failed logins can reveal which accounts exist",
  excerpt:
    "A login endpoint that skips password verification for unknown users can reveal which accounts exist. Checking a dummy hash reduces the timing gap.",

  category: "API security",
  tags: [
    "BackendEngineering",
    "FastAPI",
    "Python",
    "APISecurity",
    "CyberSecurity",
    "SoftwareEngineering",
  ],

  author: fullName,

  sections: [
    {
      id: "the-problem",
      heading: "The problem",
      blocks: [
        {
          type: "paragraph",
          text: "Both login attempts failed. But one revealed something it shouldn't have.",
        },
        {
          type: "paragraph",
          text: "While implementing authentication in my FastAPI Task Management API, I came across a line of code that made me question its necessity.",
        },
        {
          type: "paragraph",
          text: "Why verify a password when the user doesn't even exist in the database?",
        },
        {
          type: "paragraph",
          text: "My first instinct was to eliminate that unnecessary computation and return an error immediately. Turns out, that seemingly harmless optimization could introduce a security vulnerability.",
        },
      ],
    },
    {
      id: "the-timing-discrepancy",
      heading: "The timing discrepancy",
      blocks: [
        {
          type: "paragraph",
          text: "Consider two hypothetical login attempts.",
        },
        {
          type: "paragraph",
          text: "Unknown username → 401 Unauthorized → 12 ms",
        },
        {
          type: "paragraph",
          text: "Incorrect password → 401 Unauthorized → 287 ms",
        },
        {
          type: "paragraph",
          text: "Same HTTP status code. Same error message. Different response times.",
        },
        {
          type: "paragraph",
          text: "That difference could reveal something the API was never supposed to disclose — whether an account exists.",
        },
      ],
    },
    {
      id: "timing-based-user-enumeration",
      heading: "Timing-based user enumeration",
      blocks: [
        {
          type: "paragraph",
          text: "This vulnerability is known as timing-based user enumeration.",
        },
        {
          type: "paragraph",
          text: "Consistent response-time differences could reveal registered accounts without exposing passwords, potentially enabling targeted phishing and credential attacks.",
        },
      ],
    },
    {
      id: "the-solution",
      heading: "The solution: dummy password hashing",
      blocks: [
        {
          type: "paragraph",
          text: "So, how do we mitigate this? By introducing a precomputed dummy password hash.",
        },
        {
          type: "paragraph",
          text: "Even when a username doesn't exist, the backend performs password verification against the dummy hash before rejecting the request.",
        },
        {
          type: "paragraph",
          text: "Both authentication paths perform comparable computational work, reducing the timing discrepancy and making account discovery harder.",
        },
        {
          type: "paragraph",
          text: "Dummy hash verification reduces timing leakage but does not guarantee identical response times. Consistent error responses, rate limiting and monitoring provide additional protection.",
        },
      ],
    },
    {
      id: "engineering-reflection",
      heading: "The engineering reflection",
      blocks: [
        {
          type: "paragraph",
          text: "What initially appeared to be wasted computation turned out to be an intentional security measure.",
        },
        {
          type: "paragraph",
          text: "And that changed the way I think about backend engineering.",
        },
        {
          type: "paragraph",
          text: "Sometimes, the most efficient implementation isn't the most secure one.",
        },
        {
          type: "paragraph",
          text: "A well-designed API should protect both the information it stores and the information its behaviour unintentionally reveals.",
        },
      ],
    },
  ],

  takeaway:
    "Have you ever encountered a piece of code that seemed unnecessary until you understood the engineering decision behind it?",

  linkedinUrl: "https://lnkd.in/p/d26qZfmH",

  media: {
    type: "pdf",
    src: "LI-004-PDF.pdf",
    title: "How failed logins can reveal which accounts exist",
    summary:
      "A technical explanation of timing-based user enumeration in authentication endpoints and how dummy password hash verification helps reduce response-time discrepancies.",
  },
},

];
