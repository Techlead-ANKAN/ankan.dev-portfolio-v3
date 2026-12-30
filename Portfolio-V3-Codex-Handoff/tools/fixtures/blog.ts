import type { Entry } from "../../src/content/blog/types";
import { fullName } from "../../src/content/site.ts";

// Unapproved reference copy. Only the isolated review build imports this file.
const draft = { author: fullName, status: "draft" } as const;
const image = (src: string, alt: string) => ({ type: "image" as const, src, alt });
const paragraph = (text: string) => ({ type: "paragraph" as const, text });
const note = (heading: string, text: string) => [{ id: "example", heading, blocks: [paragraph(text)] }];

export const samples: Entry[] = [
  {
    ...draft,
    slug: "two-requests-one-deletion",
    title: "Two requests, one deletion",
    category: "FastAPI",
    tags: ["HTTP"],
    excerpt: "The first DELETE returns 204. The retry returns 404. Did anything go wrong?",
    sections: [
      {
        id: "retry",
        heading: "The retry",
        blocks: [
          paragraph(
            "You delete task 42. The server commits the change, but the connection drops before you get a response. Your app sends DELETE /tasks/42 again. This time it gets a 404. Did the first request fail?",
          ),
        ],
      },
      {
        id: "delete",
        heading: "The delete",
        blocks: [
          paragraph(
            "In this FastAPI example, one PostgreSQL statement checks ownership, deletes the task and returns its ID. The API supplies the signed-in user’s ID as $1.",
          ),
          {
            type: "code",
            language: "PostgreSQL",
            text: "DELETE FROM tasks\nWHERE id = 42 AND owner_id = $1\nRETURNING id;",
          },
        ],
      },
      {
        id: "result",
        heading: "The result",
        blocks: [
          paragraph(
            "The API sends 204 No Content after the first delete commits. The retry finds no row and returns 404 Not Found. The task stays deleted. The 404 alone cannot tell the client who deleted it.",
          ),
        ],
      },
    ],
    takeaway:
      "That’s idempotency. Repeating the request has the same intended effect as sending it once.",
    media: image(
      "deletion.png",
      "The first DELETE removes task 42 and returns 204. A retry finds no matching row and returns 404. Both leave the task deleted.",
    ),
  },
  {
    ...draft,
    slug: "valid-jwt-access-denied",
    title: "Valid JWT, access denied",
    category: "Security",
    tags: ["Auth"],
    excerpt: "A token proves who made the request. Who decides which tasks they can read?",
    sections: note(
      "The ownership check",
      "Two users can both have valid tokens. Only the owner of this private task should be able to read it. Check the owner against the authenticated identity when loading the task.",
    ),
    media: image(
      "jwt.png",
      "Both users have valid tokens. User A owns the private task and has access. User B does not own it and is denied.",
    ),
  },
  {
    ...draft,
    slug: "thinking-ahead",
    title: "Thinking ahead",
    category: "Mindset",
    tags: ["Design"],
    excerpt: "Before shipping a feature, ask what else could fail if it breaks.",
    sections: note(
      "The next dependency",
      "If a request times out after a write, the caller may retry. Trace what a second request would change before adding automatic retries.",
    ),
    media: image(
      "anticipate.png",
      "A blue divider stops a falling row of dominoes before it reaches the next group.",
    ),
  },
  {
    ...draft,
    slug: "the-missing-due-date",
    title: "The missing due date",
    category: "FastAPI",
    tags: ["Pydantic"],
    excerpt: "A PATCH request changed the title. Why did the task lose its due date too?",
    sections: note(
      "Omitted fields",
      "An omitted due date and an explicit null have different meanings. Apply only the fields supplied in the PATCH request to preserve the existing date.",
    ),
    media: image(
      "due-date.png",
      "The task was renamed to Ship API, but an eraser removed the December due date too.",
    ),
  },
  {
    ...draft,
    slug: "already-completed",
    title: "Already completed?",
    category: "Databases",
    tags: ["PostgreSQL"],
    excerpt: "A new task had a completion time before anyone had started it.",
    sections: note(
      "The default",
      "A database default populated completed_at on insert. Removing that default keeps the timestamp empty until the task is completed.",
    ),
    media: image(
      "completed.png",
      "Before the migration a pending task was marked completed at creation. After the fix completed_at is NULL.",
    ),
  },
  {
    ...draft,
    slug: "a-stale-read",
    title: "A stale read",
    category: "Databases",
    tags: ["Caching"],
    excerpt: "The update succeeded. Then an older request put the old name back in Redis.",
    sections: note(
      "The race",
      "A reader fetched the old name before the update committed. Its delayed cache write put the old value back after invalidation.",
    ),
    media: {
      type: "pdf",
      src: "cache.pdf",
      title: "Why is my old name back?",
      preview: {
        src: "cache-preview.png",
        alt: "Three successful requests race to read and update a cached profile name.",
      },
      summary:
        "A successful profile update can still be followed by stale reads. A concurrent reader can repopulate Redis with an older database value after the key was cleared. The order of cache writes matters even when every request returns 200 OK.",
    },
  },
];

export const gallery: Entry = {
  ...draft,
  slug: "login-response-times",
  title: "Both login attempts failed",
  category: "Security",
  tags: ["Authentication"],
  excerpt: "Two identical error messages can still reveal a timing difference.",
  sections: note(
    "Consistent checks",
    "The diagram compares two failed sign-ins. Handling missing accounts with a dummy password check reduces the difference in response times.",
  ),
  media: {
    type: "gallery",
    images: [
      {
        src: "login/01.png",
        alt: "Two failed sign-ins both return 401, with illustrated times of 12 and 287 milliseconds.",
      },
      {
        src: "login/02.png",
        alt: "The shorter path skips the password check for a missing account, which can reveal account existence.",
      },
      {
        src: "login/03.png",
        alt: "A dummy hash check for a missing account brings the response times closer together.",
      },
    ],
  },
};
