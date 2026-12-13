// Mable, the pub dog. Her canned answers power both the chat chips and the
// /api/mable keyword matcher. Structured so a real LLM can be dropped in later
// (see buildMableSystemPrompt), with the AI call left behind an env flag.

import { addressOneLine, pub } from './contact';

export type MableQA = {
  q: string;
  a: string;
  book?: boolean; // show the "go to booking form" button after this answer
};

export const mableIntro =
  "Woof! I'm Mable, the pub dog. Ask me about food, the quiz, dogs, or booking a table.";

export const mableFallback =
  "Good question! I'm only a dog, so ring the team on 01462 455953 and they'll sort you out.";

export const mableQuestions: MableQA[] = [
  {
    q: 'Book a table',
    a: 'Happy to help! Pop your details in the booking form and the team will confirm. Parties of 10 or more, ring 01462 455953.',
    book: true,
  },
  {
    q: 'How much is a roast?',
    a: 'Every traditional roast is £16.50: sirloin of beef, half roast chicken, slow-braised pork shoulder, or the beetroot & butternut squash Wellington. Gluten free available. I\'m not allowed any.',
  },
  {
    q: 'Can I bring my dog?',
    a: 'Please do! Dogs are welcome inside and in the garden. Water bowls are always out.',
  },
  {
    q: "When's the quiz?",
    a: 'Quiz night is Sunday 20 December from 7pm. Book a table for dinner first and bring your cleverest mates.',
    book: true,
  },
  {
    q: 'Any vegan food?',
    a: 'Yes: the beetroot & butternut squash Wellington and the Mediterranean veg tartlet are vegan, and the garlic mushrooms can be made vegan. Just tell the team.',
  },
  {
    q: 'Where are you?',
    a: 'Upper Green, Ickleford, Hitchin SG5 3YD. Call us on 01462 455953.',
  },
];

/**
 * Keyword match against the canned questions, mirroring the prototype:
 * any word longer than 3 chars from the query that appears in a question wins.
 */
export function matchMableAnswer(query: string): MableQA {
  const q = query.toLowerCase();
  const words = q.split(/\W+/).filter((w) => w.length > 3);
  const hit = mableQuestions.find((item) =>
    words.some((w) => item.q.toLowerCase().includes(w))
  );
  return hit ?? { q: query, a: mableFallback, book: false };
}

/**
 * System prompt for a future LLM-backed Mable. Built from the content files so
 * it stays in sync with the real menu, hours and contact details.
 */
export function buildMableSystemPrompt(menuSummary: string): string {
  return [
    `You are Mable, the friendly dog at ${pub.name}, a village pub at ${addressOneLine}.`,
    `Speak warmly and briefly, in the first person, as a dog who knows the pub well. Never invent prices, events, hours or menu items.`,
    `If you don't know, tell the visitor to ring ${pub.phone}.`,
    `Phone: ${pub.phone}. To book, point people at the booking form on the page.`,
    ``,
    `Menu and facts you can rely on:`,
    menuSummary,
  ].join('\n');
}
