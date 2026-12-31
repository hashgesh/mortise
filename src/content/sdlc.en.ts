import * as base from './sdlc';
import type { Lesson, SortCard, SortExercise } from './types';

type Phase = { lesson: Lesson; sort: SortExercise };
/** The right bins and ids come from the Turkish version, so that the two cannot drift apart. */
const cards = (from: SortCard[], texts: [text: string, why: string][]) => from.map((card, i) => ({ ...card, text: texts[i][0], why: texts[i][1] }));
const bins = (from: SortExercise['bins'], texts: [name: string, help: string][]) => from.map((bin, i) => ({ ...bin, name: texts[i][0], help: texts[i][1] }));

export const requirements: Phase = {
  lesson: {
    problem: 'The restaurant said “we want a cancel button”, and the team built it the same day. A week later, pizzas already in the oven were being canceled. Nobody had asked “until when should it be possible to cancel?”.',
    idea: [
      'A requirement is a sentence that says what the software must do. A good one says who can do what, and in which situation. It does not say how to build it.',
      'People often describe not their need but the solution that came to mind: “Put a button here.” Ask why they want it. A completely different need may be underneath.',
      'You should be able to try out the sentence once the work is done. “It should be fast” cannot be tried. “The search gives results within 1 second” can.',
    ],
    avoidWhen: [
      'Small jobs that are easy to undo. A typo does not need a document; talking is enough.',
      'New ideas where nobody knows yet what they want. Building a small trial and showing it teaches more than a long list.',
    ],
    quiz: [
      { question: '“The report screen should be handy.” What is wrong with this sentence?', options: ['It is too short', 'You cannot try out whether it is done', 'It has no technical details'], answer: 1, why: '“Handy” means something else to everyone. Who should be able to do which job, and how quickly?' },
      { question: 'The customer says “I want a button to export to Excel”. What do you ask first?', options: ['What color should the button be?', 'Which version of Excel?', 'What will you do with that file?'], answer: 2, why: 'Maybe they send a single total to their manager every month. Then the need is not a file but a summary that sends itself.' },
      { question: 'When do you stop talking about requirements?', options: ['When coding starts', 'When the customer approves', 'There is no such moment'], answer: 2, why: 'People notice new things as they see the software. What matters is hearing about changes early, while they are cheap.' },
    ],
    further: [],
  },
  sort: {
    ...base.requirements.sort,
    title: 'Library app',
    brief: 'The local library wants an app. These are your notes from the meeting. Which can you write down as they are and start building, and which need a question first?',
    bins: bins(base.requirements.sort.bins, [
      ['Ready to write', 'It is clear who does what, and when. It can be tried out once done.'],
      ['Ask first', 'There is a need, but its limits are unclear. Two people would understand two things.'],
      ['Ask why', 'This is a solution. The need underneath was not said.'],
    ]),
    cards: cards(base.requirements.sort.cards, [
      ['A member can borrow at most 5 books at a time.', 'The person, the limit and the situation are clear. You check it by trying to lend a 6th book.'],
      ['The search should be fast.', 'How many seconds, among how many books? Without a number, you cannot say it is done.'],
      ['Put a red button on the home page.', 'Maybe they keep missing overdue books. The real need may not be a button.'],
      ['When a reserved book comes back, the next member gets a notification.', 'It says when, to whom and what happens.'],
      ['Those who return late should get a suitable fine.', 'How many days, how much money is “suitable”? The library decides that, not you.'],
      ['Records should be in a table like the one in Excel.', 'They name what they are used to. Find out what they do in the table: sort, or add up?'],
    ]),
    change: {
      request: 'The librarian called and mentioned three more things.',
      detail: 'Sort the new notes in the same way.',
      cards: cards(base.requirements.sort.change.cards, [
        ['Children should not see some of the books.', 'Up to what age, which books, and who marks them?'],
        ['When a member card is scanned, the borrowed books are listed within 2 seconds.', 'The event, the result and the time are clear. You could even check it with a stopwatch.'],
        ['Add artificial intelligence, everybody has it.', 'Nobody said which job it should make easier. Until the need is found, there is nothing to build.'],
      ]),
    },
    debrief: {
      title: 'The cheapest mistake is the one caught before it is built',
      paragraphs: [
        'Fixing a misunderstood sentence in the meeting takes one question. After release, the same mistake costs code, tests and the trust of users.',
        'What you marked “ask why” is not a bad request. People explain their need with a solution, and it is your job to turn it back.',
      ],
    },
  },
};

export const planning: Phase = {
  lesson: {
    problem: 'The school announced the exam results at 10:00. Before showing a result, the page waited for an email to be sent to that student. When a thousand people came at once, the email got stuck, and the site stopped with it.',
    idea: [
      'Design means deciding on the parts and the connections between them before writing code. It answers this question: if one part slows down or breaks, who is affected?',
      'You do not have to decide everything up front. Decide now on what is expensive to change later: how data is stored, who may see what, how the parts talk to each other. The rest can wait.',
      'A few boxes and arrows on paper are often enough. Asking “what if this goes down?” while drawing brings problems to light.',
    ],
    avoidWhen: [
      'Small jobs like others you did before. Following the existing structure is better than a new design.',
      'When you try to solve something you do not know at a desk. A small trial of one day tells more than a week of drawing.',
    ],
    quiz: [
      { question: 'Which is the most important to decide before writing code?', options: ['The color of the buttons', 'Who may see patient records', 'The order of the menu'], answer: 1, why: 'Permissions touch every screen and every record. Adding them later means going through the whole app.' },
      { question: 'The results page waits for an email to be sent. How do you fix it?', options: ['I put the email in a queue and show the page right away', 'I buy a faster email program', 'I tell the students to come one at a time'], answer: 0, why: 'With the two jobs apart, the results show up even when email is slow.' },
      { question: 'What should a good design document explain at the very least?', options: ['All classes and methods', 'The colors used', 'What was decided, and why'], answer: 2, why: 'Classes can be read from the code. What cannot be read from it is why this way was chosen.' },
    ],
    further: [],
  },
  sort: {
    ...base.planning.sort,
    title: 'Hospital appointments',
    brief: 'You are starting an app for appointments. There are many questions on the table, and you cannot decide on all of them today. Which would be very expensive to change later if you get them wrong, and which can wait?',
    bins: bins(base.planning.sort.bins, [
      ['Decide now', 'It touches all records or parts. Changing it later is expensive.'],
      ['Leave for later', 'It lives in one place. It is easy to change after seeing how people use the app.'],
    ]),
    cards: cards(base.planning.sort.cards, [
      ['Who can see the records of a patient?', 'Permissions affect every screen. Getting them wrong also leaks personal data.'],
      ['What color should the appointment button be?', 'It changes in a single place.'],
      ['Should the app keep working without internet?', 'It decides from the start where data is kept and how it is synchronized.'],
      ['What should the reminder message say?', 'It is a text. It can change every day, depending on how people react.'],
      ['Does an appointment belong to a doctor or to a room?', 'It decides the shape of the records. After thousands of appointments, it is hard to change.'],
      ['Should doctors be sorted by name or by department?', 'The same data in a different order. You ask the users and change it.'],
    ]),
    change: {
      request: 'The hospital will open two more branches next year.',
      detail: 'This news brought new questions. Sort them too.',
      cards: cards(base.planning.sort.change.cards, [
        ['Will every record know which branch it belongs to?', 'Adding a field now is easy. Finding the branch for a year of records later is hard.'],
        ['Where should the logos of the branches go?', 'It is about looks and changes in one place.'],
        ['Is a patient who visits two branches a single person?', 'If not, the same person has two files. Merging them later is both hard and dangerous.'],
      ]),
    },
    debrief: {
      title: 'Design is also knowing what can wait',
      paragraphs: [
        'You did not build the second and third branch today. You only avoided decisions that would make them impossible.',
        'Postponing a decision is not forgetting it. Writing “we will decide once we see this” is enough.',
      ],
    },
  },
};

export const development: Phase = {
  lesson: {
    problem: 'Ada and Can worked on the same screen separately for three weeks. The day they merged their code, 214 lines were in conflict. They went through them, choosing one side each time, and the Save button got lost. Nobody noticed.',
    idea: [
      'Development means turning decisions into working code. The hard part is not writing code but having many people touch the same code.',
      'Work in small pieces and merge often. When one day of work conflicts, it is solved in five minutes. When three weeks of work conflict, nobody knows what is right.',
      'Before merging, let someone else read the change. This is called code review. It is there to catch mistakes, but just as much to make sure at least two people know the code.',
    ],
    avoidWhen: [
      'Trials that will be thrown away. Reviewing code that was written to see an idea and will be deleted is a waste of time.',
      'If you work alone, there may be nobody to review. Saving your work in small pieces helps even then.',
    ],
    quiz: [
      { question: 'Which change is easier and more useful to review?', options: ['A single change of 2,000 lines', 'A change of 80 lines that does one thing', 'Both are the same'], answer: 1, why: 'With a big change, people skim and approve. A small one is really read.' },
      { question: 'Reviews keep being about indentation and spaces. What do you do?', options: ['I ask people to be more careful', 'I stop doing reviews', 'I give that job to a tool that does it by itself'], answer: 2, why: 'Do not let people do what a machine can. People should look at logic and clarity.' },
      { question: 'Which comment is not acceptable in a review?', options: ['“Whoever wrote this knows nothing.”', '“Does this fail if the list is empty?”', '“Could it be called unpaid instead of total?”'], answer: 0, why: 'Comments are about the code, not the person. Asking a question is often the best way.' },
    ],
    further: [],
  },
  sort: {
    ...base.development.sort,
    title: 'Code review',
    brief: 'You are reviewing a change to the payment of an online shop. These are your thoughts. Which should stop the merge, which are only suggestions, and which should come from a tool instead of a person?',
    bins: bins(base.development.sort.bins, [
      ['Fix first', 'It works wrongly or does harm. It must not be merged like this.'],
      ['Suggest', 'It works but could be better. Leave the decision to the author.'],
      ['Let a tool say it', 'It needs no opinion. It can be checked automatically.'],
    ]),
    cards: cards(base.development.sort.cards, [
      ['The card number is written to the log file.', 'Everyone who reads the logs sees card numbers. This cannot wait.'],
      ['These two lines would be easier to read as a separate function.', 'A reasonable idea, but the code works correctly.'],
      ['The indentation is four spaces instead of two.', 'A formatter fixes it by itself. It is not worth talking about.'],
      ['The payment page fails when the cart is empty.', 'A real user will run into this on the first day.'],
      ['An unused import was left behind.', 'Tools that check code find it every time; people sometimes miss it.'],
      ['The name “order” would explain more than “data”.', 'A good suggestion. Just do not stop the merge because of it.'],
    ]),
    change: {
      request: 'It is Friday 5 p.m. and the sale starts tomorrow. Can you approve quickly?',
      detail: 'There is a rush. Sort these three comments too. Which of them does the rush move?',
      cards: cards(base.development.sort.change.cards, [
        ['Pressing the button twice charges the customer twice.', 'The rush makes this even more important: during the sale, everyone will press at once.'],
        ['This file could be split in two one day.', 'True, but it does not affect tomorrow. Note it and do it later.'],
        ['One line is longer than allowed.', 'A job for the tool, on Friday at 5 p.m. as well as on Monday at 9 a.m.'],
      ]),
    },
    debrief: {
      title: 'Not every comment has the same weight',
      paragraphs: [
        'Even writing “suggestion:” before a comment is enough. The other person knows what they have to do, and the discussion gets shorter.',
        'A rush does not make real mistakes smaller. It only postpones suggestions.',
      ],
    },
  },
};

export const testing: Phase = {
  lesson: {
    problem: 'The gate on the bus was tried with a balance of 50 and of 5, and both worked. On the first morning, people with exactly 20 on their card could not get through. The fare was also 20. The code said “greater than” when it should have said “greater than or equal to”.',
    idea: [
      'Testing means seeing that the software behaves as you expect before the user does. A test that runs by itself does this again on every change.',
      'Most bugs sit at the limits: exactly equal, zero, an empty list, the first and the last day. Try the place where the rule changes.',
      'Tests come in three sizes. A small one tries a single rule and is very fast. A middle one checks that two parts work together. A large one goes through the app from start to end like a user, and is slow. Write many small tests and few large ones.',
    ],
    avoidWhen: [
      'Trying to test every line. Code that makes no decision and only carries values has few bugs to find.',
      'Whether something looks good. A person should look at that.',
    ],
    quiz: [
      { question: 'Shipping is free from 750. Which three values do you try?', options: ['100, 500, 1000', '750, 751, 752', '749, 750, 751'], answer: 2, why: 'The rule changes at 750. Trying the limit and both sides of it catches a comparison that was written wrong.' },
      { question: 'Why not write all tests as ones that go through the whole app?', options: ['They are slow and do not say why they failed', 'They cannot find bugs', 'They only run on phones'], answer: 0, why: 'A large test says “something is wrong somewhere”. A small test shows which rule broke.' },
      { question: 'A user reported a bug. What do you write before fixing it?', options: ['An apology', 'A test that shows the bug and fails right now', 'A new feature'], answer: 1, why: 'The test fails first and passes after the fix. If the same bug returns, you see it at once.' },
    ],
    further: [],
  },
  sort: {
    ...base.testing.sort,
    title: 'Ordering pizza',
    brief: 'You are going to test an app for ordering pizza. Give every item to the smallest test that can catch it.',
    bins: bins(base.testing.sort.bins, [
      ['Small test', 'A single rule. No other part is needed. Its name: unit test.'],
      ['Middle test', 'Do two parts work together? For example, code and a database. Its name: integration test.'],
      ['Large test', 'Like a user, on the screen, from start to end. Its name: end-to-end test.'],
    ]),
    cards: cards(base.testing.sort.cards, [
      ['A 10 percent discount is computed correctly for 0, 1 and 100.', 'It is only a calculation. Thousands of these run in a second.'],
      ['An order written to the database is read back the same.', 'You check that the code and the database understand each other.'],
      ['A customer picks a pizza, pays and sees the confirmation.', 'This is the most important path. It deserves one try from start to end.'],
      ['An incomplete phone number counts as invalid.', 'A single rule that takes a text and says yes or no.'],
      ['When the payment service says “card declined”, the order stays on hold.', 'You check that the app understands the answer of the service.'],
      ['A new member signs up and places a first order.', 'A real journey through many screens.'],
    ]),
    change: {
      request: 'The discount was computed wrongly last night.',
      detail: 'Three new items came in with the bug report. Again, choose the smallest test.',
      cards: cards(base.testing.sort.change.cards, [
        ['The night discount starts at exactly 00:00.', 'The bug shows on the screen, but the rule is a single comparison. You try it by passing in the time.'],
        ['The kitchen screen gets a new order from the server.', 'You try the conversation between two parts.'],
        ['When the courier says “delivered”, the customer sees it on the phone.', 'The courier app, the server and the customer app must work together.'],
      ]),
    },
    debrief: {
      title: 'The smallest test that is enough is the best one',
      paragraphs: [
        'You could also have caught the night discount bug by opening the app at midnight. A small test does the same in a millisecond, at any time of day.',
        'This spread is called the test pyramid: many small tests at the bottom, some in the middle and a few large ones at the top.',
      ],
    },
  },
};

export const release: Phase = {
  lesson: {
    problem: 'A new version of the messaging app was sent to everyone at once on a Friday evening. It did not open on old phones. Millions of people spent the weekend without messages, because nobody had thought about a way to undo it.',
    idea: [
      'Releasing means bringing the software to real users. However much you test, the real world holds a phone or a habit that you have not seen.',
      'So do not give it to everyone at once. Give it to a small group first, look at the numbers and grow the group if all is well. If there is a bug, few people see it.',
      'Answer this before you send it: how do we undo it if it goes badly? When undoing is as easy as pressing a button, releasing is not scary and happens more often.',
    ],
    avoidWhen: [
      'An internal tool used by ten people does not need groups. Telling them and updating is enough. Have a way to undo it even there.',
      'With a serious security hole, opening slowly may not be right. Then everyone gets the fix quickly.',
    ],
    quiz: [
      { question: 'What do you gain by giving a new version to 2% of users first?', options: ['The version runs faster', 'If there is a bug, few people are affected', 'There is no need to write tests'], answer: 1, why: 'It does not replace testing. It shows, at a small price, what tests cannot see.' },
      { question: 'Right after a release, payment errors doubled. What do you do first?', options: ['Undo the release and look for the cause later', 'Wait until I find the cause', 'Watch until tomorrow'], answer: 0, why: 'Stop the harm first. You can look for the cause while nobody is losing money.' },
      { question: 'What makes releasing safer?', options: ['One big release a year', 'Releasing only on Friday evenings', 'Small releases, often'], answer: 2, why: 'When something breaks in a small release, there are few places to look.' },
    ],
    further: [],
  },
  sort: {
    ...base.release.sort,
    title: 'The new version is out',
    brief: 'You opened the new version of a messaging app to 2% of users. An hour later, this is on your screen. What would you do if you saw each of them on its own?',
    bins: bins(base.release.sort.bins, [
      ['Go on', 'As expected. Nothing keeps you from growing the group.'],
      ['Wait and watch', 'It may get worse, but it is not clear yet. Do not grow the group, keep measuring.'],
      ['Undo', 'Users are being harmed right now. Stop first, investigate later.'],
    ]),
    cards: cards(base.release.sort.cards, [
      ['The error rate is the same as in the old version.', 'This is exactly what you want to see.'],
      ['The app does not open on half of the old phones.', 'These people cannot use the app at all. You are lucky to see it at 2%.'],
      ['Two people say that the battery drains quickly.', 'Two is few and may be chance. Look at the battery numbers and wait a few more hours.'],
      ['Some people do not like the new icon.', 'Expected when a habit changes. Note it, but do not stop the release.'],
      ['Some of the messages that are sent never arrive.', 'The main job of the app is broken, and users do not know it.'],
      ['Opening the app went from 1.0 to 1.1 seconds.', 'A small difference. Do not grow the group before you see whether it is growing or stable.'],
    ]),
    change: {
      request: 'We fixed it. The new version is now at 50%.',
      detail: 'Half of the users are now on the new version. Sort the three things that came in.',
      cards: cards(base.release.sort.change.cards, [
        ['The memory of the server fills up a little more every hour.', 'Nobody is affected for now, but it is heading the wrong way. Find the cause before going to 100%.'],
        ['The error rate went from 0.1 percent to 4 percent.', 'That is 40 times more. With half of the users on this version, you do not wait.'],
        ['The number of questions to the support team did not change.', 'Silence is good news.'],
      ]),
    },
    debrief: {
      title: 'Undoing is not a defeat',
      paragraphs: [
        'Good teams are not reliable because they make no mistakes, but because they undo them while few people have seen them.',
        'Write the decision down in advance: “we undo it if the error rate goes above 1%.” Then you do not have to argue in the middle of the night.',
      ],
    },
  },
};

export const maintenance: Phase = {
  lesson: {
    problem: 'The weather app had been running without trouble for two years. Three months ago, the service it takes its map from wrote “we are closing the old version”. The message went to an address nobody looks at. One morning, everyone saw an empty map.',
    idea: [
      'Maintenance means keeping released software working and useful. Code does not age by itself, but its surroundings change: phones, services, laws and users.',
      'Software spends most of its life here. So there should be someone who sees the warnings, a list of things to do, and time set aside for that list.',
      'Not every request gets done. What does harm now is done at once; what will do harm is done before its time comes. What helps nobody is openly refused.',
    ],
    avoidWhen: [
      'Software with a short life. The page of a one-day event needs no maintenance plan, it needs a closing date.',
      'Keeping a feature alive that nobody uses. The cheapest maintenance is to remove it.',
    ],
    quiz: [
      { question: 'Why can an app break although its code never changed?', options: ['Code wears out over time', 'The services and devices around it change', 'It cannot'], answer: 1, why: 'Every outside service you use has a calendar of its own.' },
      { question: 'A service wrote “we are closing in 3 months”. What do you do?', options: ['Put it on the list with its date and finish early', 'Look at it when it closes', 'Drop everything today'], answer: 0, why: 'It is not urgent, but its date is known. Left to the last day, it becomes urgent.' },
      { question: 'The same bug came back for the third time after a fix. What is the best next step?', options: ['Apply the same fix again', 'Tell users to get used to it', 'Find the real cause and add a test'], answer: 2, why: 'A bug that keeps returning shows that the symptom was fixed while the cause stayed.' },
    ],
    further: [],
  },
  sort: {
    ...base.maintenance.sort,
    title: 'The Monday list',
    brief: 'You look after a shopping app. On Monday morning, the list is full. What do you do at once, what goes in the queue with a date, and what do you say no to?',
    bins: bins(base.maintenance.sort.bins, [
      ['Now', 'Users are being harmed, or could be at any moment.'],
      ['Queue it', 'Worth doing, but not today. Put it on the list, with a date if it has one.'],
      ['Say no', 'It costs more than it brings. Refuse it and say why.'],
    ]),
    cards: cards(base.maintenance.sort.cards, [
      ['Some customers are charged twice.', 'Every minute, another customer is affected.'],
      ['The old version of the map service closes in 3 months.', 'It works today, but the date is known. Do not leave it to the last week.'],
      ['Let us rewrite the app in the language that just came out.', 'Users gain nothing, and for months no other work gets done.'],
      ['A security hole was found in a library you use, and it was announced publicly.', 'The moment it was announced, those looking for it learned about it too.'],
      ['There is a typo on the help page.', 'Small and easy. It goes out with the next version.'],
      ['Add ten new colors to a report that two people open once a year.', 'Everything you add has to be looked after. It is not worth it for two people.'],
    ]),
    change: {
      request: 'Two people are missing from the team this month.',
      detail: 'There is less time. Sort the three new items.',
      cards: cards(base.maintenance.sort.change.cards, [
        ['Anyone who opens a certain address can see the orders of others.', 'Personal data is in the open. The size of the team does not change that.'],
        ['The security certificate of the site expires in 5 weeks.', 'Once it expires, browsers will not open the site. Not today, but be sure to put it in the calendar.'],
        ['A report opened once a month should load in 3 seconds instead of 4.', 'Nobody will notice. When time is short, this has to be said openly.'],
      ]),
    },
    debrief: {
      title: 'Maintenance is making choices',
      paragraphs: [
        'Everything on the list is something somebody wants. If you say yes to all of it, none of it is done in time.',
        'Give a date to what you queue. Work without a date is forgotten work. That is how the story of the map service began.',
      ],
    },
  },
};

export const waterfall: Phase = {
  lesson: {
    problem: 'The metro ordered 200 ticket machines. The design looked good on paper, but nobody tried it at full size. Once the machines were in place, it turned out that the screen was too high for children and for people in wheelchairs.',
    idea: [
      'Waterfall means going through the phases in order: first requirements, then design, development, testing and release. It flows down like water, and going back is hard.',
      'That is why it matters to stop and check at the end of every step. A mistake that is missed in one step is carried into all the next ones and gets more expensive each time.',
      'It works well when it is clear from the start what is wanted, and when changing things later is very expensive anyway. It works badly when the need shows up along the way, because users see the product at the very end.',
    ],
    avoidWhen: [
      'If you do not know yet what people will want. A year later, you may have finished the wrong product.',
      'Things that can be updated over the internet every day. Going in small steps and learning each time is cheaper.',
    ],
    quiz: [
      { question: 'When do users see the working product in waterfall?', options: ['Every week', 'At the very end', 'Before the design'], answer: 1, why: 'This is the main risk. So you have to show a model, a drawing or a mock-up in the steps between.' },
      { question: 'Which job fits working in order better?', options: ['A device that is manufactured and mounted on a wall', 'A new social app', 'The look of a blog'], answer: 0, why: 'A device cannot be changed once it is made. The decisions have to be finished beforehand.' },
      { question: 'The design is approved and development is under way. A big mistake is found in the requirements. What do you do?', options: ['Keep quiet so that the plan holds', 'It will be fixed during testing', 'Go back now'], answer: 2, why: 'Going back is expensive, but waiting is more expensive. Working in order does not mean ignoring mistakes.' },
    ],
    further: [],
  },
  sort: {
    ...base.waterfall.sort,
    title: 'In order or in short rounds?',
    brief: 'A software company got six jobs. In which does it make sense to decide everything up front and go in order, and in which to try things out in small rounds?',
    bins: bins(base.waterfall.sort.bins, [
      ['In order', 'It is clear what is wanted, and changing it later is very expensive or impossible.'],
      ['In short rounds', 'The need will show up while trying, and changes are cheap.'],
    ]),
    cards: cards(base.waterfall.sort.cards, [
      ['200 ticket machines will be made and mounted in stations.', 'The mold is made once. You do not want to collect 200 machines again.'],
      ['A new phone game. Nobody knows who will like it.', 'A plan cannot tell you whether it is fun. Players can.'],
      ['The software of a spacecraft.', 'After launch, it is very hard to fix. Every step is checked and closed.'],
      ['The home page of a shop. They wonder which layout will work.', 'Try it today, look at the result tomorrow, change it the day after.'],
      ['A tax calculation with rules written in the law, starting on January 1.', 'Both the work and the date are known. It has to be complete, not tried out.'],
      ['An app for neighbors to meet. New wishes come up in every talk.', 'People say what they really want once they see a first version.'],
    ]),
    change: {
      request: 'You got the job with the ticket machines.',
      detail: 'Work has started and was split into parts. Should every part of one project go the same way?',
      cards: cards(base.waterfall.sort.change.cards, [
        ['The metal case of the machine is about to be manufactured.', 'It cannot change after that. Try a cardboard model first, then approve.'],
        ['The texts on the screen. They can be updated over the internet, and passengers often have questions.', 'Changes are cheap, and passengers teach you something new every week.'],
        ['The electrical connection needs an official safety approval.', 'The rules are known. Any change after the approval starts it all over again.'],
      ]),
    },
    debrief: {
      title: 'One project can use both',
      paragraphs: [
        'The case was made in order, and the texts on the screen grew in rounds. What decided was not fashion but how expensive it is to change.',
        'Show users something early, even when you work in order. A cardboard model is cheaper than 200 machines.',
      ],
    },
  },
};

export const scrum: Phase = {
  lesson: {
    problem: 'A team built a recipe app for six months without showing it to anyone. The first person to use it tried it in the kitchen: with dough on their hands, they could not touch the screen, and the text was too small to read. Most of the six months of work was done again.',
    idea: [
      'Scrum means splitting the work into short rounds of equal length. A round is called a sprint and usually takes two weeks. At the end of each, there is a working piece that can be shown.',
      'A round turns on four conversations. Planning: what will be finished in this round? Daily meeting: is anyone stuck today? Review: what did users say? Retrospective: what should we improve in the way we work?',
      'There are three roles. The product owner chooses what comes first. The team decides how to build it. The scrum master helps remove what gets in the way.',
    ],
    avoidWhen: [
      'If work cannot be planned ahead and comes in during the day. Kanban suits repair or support teams better.',
      'If the meetings take place but nothing is shown to anyone. Then only the calendar is left.',
    ],
    quiz: [
      { question: 'What must there be at the end of a sprint, at the very least?', options: ['A working piece that can be shown', 'A long report', 'The whole product'], answer: 0, why: 'Something that works, however small, gets you a real reaction.' },
      { question: 'Who is the daily meeting for?', options: ['For the manager to check on people', 'For the customer to watch', 'For the team, so that they can help each other'], answer: 2, why: 'It is there to notice work that is stuck, in fifteen minutes. It is not for reporting.' },
      { question: 'A new request that is not urgent comes in the middle of a round. What happens?', options: ['Everyone switches to it at once', 'It goes on the list and is discussed in the next planning', 'It is refused'], answer: 1, why: 'It waits two weeks at most. That way, the team can finish what it started.' },
    ],
    further: [],
  },
  sort: {
    ...base.scrum.sort,
    title: 'Which meeting is it for?',
    brief: 'The recipe app is now built in rounds of two weeks. These sentences came up in the team. In which meeting should each be discussed?',
    bins: bins(base.scrum.sort.bins, [
      ['Planning', 'The start of the round. What will we finish in this one?'],
      ['Daily meeting', '15 minutes every day. Who is stuck today, and who will help?'],
      ['Review', 'The end of the round. Showing the working piece to those who use it, and listening. Also called sprint review.'],
      ['Retrospective', 'The very end of the round. Talking not about the product but about the way we work.'],
    ]),
    cards: cards(base.scrum.sort.cards, [
      ['“Can we finish reading aloud in these two weeks?”', 'What goes into a round is discussed at its start.'],
      ['“I have been stuck on the same bug since yesterday, can anyone look?”', 'Do not let it wait two weeks. Someone should help today.'],
      ['“I tried it in the kitchen, the text is too small.”', 'This is a reaction from a user. It shapes the work of the next round.'],
      ['“We always leave the tests to the last day.”', 'The problem is not in the product but in the way of working.'],
      ['“Let us open the new reading aloud together and try it.”', 'You show the working piece, not slides.'],
      ['“What is the goal of this round in one sentence?”', 'With a clear goal, it is also clear what to drop when time gets short.'],
    ]),
    change: {
      request: 'It is the middle of the round, and things got messy.',
      detail: 'Day five. Three more sentences came up.',
      cards: cards(base.scrum.sort.change.cards, [
        ['“Can is ill today. Who takes over the unfinished work?”', 'It is about today and is solved today.'],
        ['“Our meetings always run late, what can we do?”', 'It is about the way of working. You discuss it calmly at the end of the round.'],
        ['“They want a shopping list too. Does it fit into the next round?”', 'It does not disturb this round. It goes on the list, and the next planning looks for room.'],
      ]),
    },
    debrief: {
      title: 'Rounds are not about speed but about learning early',
      paragraphs: [
        'You heard that the text was too small after two weeks, not after six months. That is the gain.',
        'Each of the four meetings answers a different question. When a meeting runs late, the question of another one has usually slipped in.',
      ],
    },
  },
};

export const kanban: Phase = {
  lesson: {
    problem: 'To keep no customer waiting, the bike repair shop started on every bike as soon as it came in. By the weekend, six bikes lay in pieces and not one was finished. Everyone had worked hard, and no customer got a bike back.',
    idea: [
      'Kanban means making work visible on a board. Every job is a card that moves from left to right: to do, doing, done. Anyone who looks at the board sees where work piles up.',
      'The real rule is the limit: only so many jobs may be in progress at once. If the limit is reached, nobody starts something new; what was started gets finished. Working on few jobs together is faster than working on many by halves.',
      'There are no rounds and no closing dates. When there is room, the next job is pulled in. That is why it suits teams that do not know when work will arrive.',
    ],
    avoidWhen: [
      'For a big job in one piece that has to be ready on a certain day, a board is not enough. You need a plan too.',
      'If the limit is written down but nobody keeps to it. A board without a limit is just a long list.',
    ],
    quiz: [
      { question: 'The limit of the “doing” column is 3, and it is full. You are free. What do you do?', options: ['I start a fourth job', 'I sit and wait', 'I help finish one of the jobs in progress'], answer: 2, why: 'Finished work has value, started work does not.' },
      { question: 'Cards keep piling up in the “review” column. What does this tell you?', options: ['Review is the narrow spot and needs support', 'Everyone should write faster', 'The column should be deleted'], answer: 0, why: 'Writing faster makes the pile bigger. The narrow spot has to be widened first.' },
      { question: 'What sets Kanban apart from Scrum?', options: ['It uses a board', 'It has no rounds; work is pulled in when there is room', 'It is done by one person'], answer: 1, why: 'Scrum teams use boards too. The difference is whether work flows in rounds or continuously.' },
    ],
    further: [],
  },
  sort: {
    ...base.kanban.sort,
    title: 'The board in the repair shop',
    brief: 'The shop now has a board, and at most 3 bikes are repaired at the same time. You are one of the mechanics. What is the best next move in each situation?',
    bins: bins(base.kanban.sort.bins, [
      ['Take a new job', 'There is room within the limit and nothing is waiting. Pull the card at the top.'],
      ['Help finish', 'The limit is reached, or work is piling up somewhere. First finish what was started.'],
      ['Remove the obstacle', 'A job does not move because it waits for something from outside.'],
    ]),
    cards: cards(base.kanban.sort.cards, [
      ['1 bike is being repaired. You are free.', 'The limit is 3, so there is room. Take the next bike.'],
      ['3 bikes are being repaired. You are free.', 'Taking a fourth one apart slows down all three. Lend a hand with one of them.'],
      ['A bike has been waiting for a spare part for 6 days.', 'Standing next to it does not help. Call the supplier or find the part elsewhere.'],
      ['4 bikes are lined up for the final check.', 'The check is the narrow spot. Finishing more repairs makes the pile bigger.'],
      ['Painting has stopped because the customer has not approved the color.', 'An obstacle that one phone call removes.'],
      ['You finished a repair. Now 2 bikes are being repaired, and everything flows.', 'There is room again. This is how work is pulled in Kanban.'],
    ]),
    change: {
      request: 'There is a bike race tomorrow, and the shop is full.',
      detail: 'Everyone is in a hurry. Three new situations came up.',
      cards: cards(base.kanban.sort.change.cards, [
        ['3 bikes are being repaired. Someone at the door says “start on mine too”.', 'Starting would please them, but then no bike would be ready in time. Finish one first.'],
        ['The special wrench is at the shop next door, and two repairs are waiting for it.', 'A walk of five minutes opens up two jobs at once.'],
        ['Two bikes were handed over, and 1 is still being repaired.', 'There is room. Now it is the turn of the person at the door.'],
      ]),
    },
    debrief: {
      title: 'Stop starting, start finishing',
      paragraphs: [
        'The limit is not there to slow people down but to show where work gets stuck. The moment you hit it, you have found the place to improve.',
        'Nobody knows the right limit from the start. Pick a number, try it for two weeks and see whether jobs get finished sooner.',
      ],
    },
  },
};

export const cicd: Phase = {
  lesson: {
    problem: 'Elif updated the website of the bakery by hand every time, following a list of twelve steps. On New Year’s Eve, in a hurry, step nine was skipped. The site opened, but all pictures of the cakes were missing.',
    idea: [
      'CI/CD means letting a machine take a change all the way to the user. The same steps run in the same order every time, and nobody forgets one.',
      'CI (continuous integration): whenever a change is sent in, the code is built and tested automatically. If something broke, you know within minutes.',
      'CD (continuous delivery): code that passes the tests is always kept ready for release. In some teams a person presses the last button, in others that happens automatically too. If a test fails, everything stops there.',
    ],
    avoidWhen: [
      'A small page that is released once and never touched again. Setting this up takes longer than doing it by hand.',
      'If you have no tests. The machine then releases bugs just as quickly. Write the few most important tests first.',
    ],
    quiz: [
      { question: 'What does CI do, at the very least?', options: ['It writes the code for you', 'It builds and tests the code on every change', 'It emails customers'], answer: 1, why: 'The point is to see what broke at the moment it is merged.' },
      { question: 'A test fails on the way. What should happen?', options: ['The release stops and the team is told', 'The release goes on, someone looks later', 'The test is deleted'], answer: 0, why: 'A way that ignores failing tests is no better than having no tests.' },
      { question: 'Why let a machine do the steps instead of doing them by hand?', options: ['Only because people are slow', 'Because it is cooler', 'Because it does the same every time and forgets nothing'], answer: 2, why: 'You gain speed too, but the real gain is trust. It works on Fridays as well as on Mondays.' },
    ],
    further: [],
  },
  sort: {
    ...base.cicd.sort,
    title: 'Machine or person?',
    brief: 'You are setting up automatic releases for the website of the bakery. Which jobs do you give to the machine, and where should a person decide?',
    bins: bins(base.cicd.sort.bins, [
      ['Let the machine do it', 'It is the same every time. You can write down the right result in advance.'],
      ['Let a person decide', 'There is no single right answer. You have to look at the situation and at people.'],
    ]),
    cards: cards(base.cicd.sort.cards, [
      ['Running all tests on every change.', 'Boring, repeated and with a clear rule. Just right for a machine.'],
      ['Is the new home page clear to customers?', 'A test says that the button works. A person says whether it is understood.'],
      ['Copying the files to the server.', 'This was the step where the pictures were forgotten.'],
      ['Going back to the old version when the error rate passes the limit you set.', 'You chose the limit. At three in the morning, the machine is faster than you.'],
      ['How do we tell customers about higher prices?', 'The right words depend on the situation, and someone has to stand behind them.'],
      ['Is this feature really worth building?', 'The machine carries what was built. It does not choose what to build.'],
    ]),
    change: {
      request: 'The tests now take 40 minutes, and sometimes they fail for nothing.',
      detail: 'The team is tired of waiting. Sort these three jobs too.',
      cards: cards(base.cicd.sort.change.cards, [
        ['Splitting the tests among four computers and running them at the same time.', '40 minutes get close to 10, and nobody has to do a thing.'],
        ['Should a test that sometimes passes and sometimes fails be fixed or deleted?', 'Does it show a real bug, or is the test badly written? Someone has to look.'],
        ['Finding and listing tests that both pass and fail on the same code.', 'Counting results is enough. You decide what to do with the list.'],
      ]),
    },
    debrief: {
      title: 'The machine carries, people choose the direction',
      paragraphs: [
        'You gave every repeated step to the machine. The time that is left goes to decisions a machine cannot make.',
        'Mortise is released this way too. When a change is merged, the tests run and packages for three operating systems are built automatically.',
      ],
    },
  },
};
