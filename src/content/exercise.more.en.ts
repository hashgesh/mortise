import { mainRule, rename, translate } from './exercise.en';
import * as base from './exercises.more';
import type { Exercise } from './types';

export const bridge: Exercise = {
  ...base.bridgeExercise,
  title: 'Remote controls',
  brief: 'There are remotes for a TV and a radio. A kids remote must not go above volume 40. A separate kids remote was written for each device, and the one for the radio forgot the limit. Split the kind of remote from the device: every remote should work with every device without knowing what it is.',
  rules: ['createRemotes() returns tv, radio, kidsTv and kidsRadio. Keep louder() and level() as they are.', 'louder() raises the volume by 10. On a kids remote, it never goes above 40.', mainRule],
  files: translate(base.bridgeExercise.files),
  coreAdvice: 'You had to open the remotes for a new device. Go back to step 1 and try giving the remote a shared interface instead of the type of the device.',
  checks: [{ ...base.bridgeExercise.checks[0], name: 'The remotes do not know the device types', detail: 'remotes.ts depends on this file, directly or through another one' }],
  hints: [
    'A remote wants two things from a device: what is the volume, and change the volume. Write them as an interface in a separate file.',
    'Let Tv and Radio fulfill that interface. Turning the knob of the radio into a volume is the job of the radio.',
    'A single KidsRemote is enough. It checks the limit itself and does not know the device. main.ts pairs remotes with devices.',
  ],
  tests: rename(base.bridgeExercise.tests, ['The TV gets louder by 10', 'The radio gets louder by 10', 'A normal remote can go above 40', 'The kids remote stops at 40 on the TV', 'The kids remote stops at 40 on the radio']),
  change: {
    request: 'The new speaker should work with the remotes too.',
    detail: 'speaker.ts was added to your project. createRemotes must also return speaker and kidsSpeaker. One step of the speaker is 5, so louder() must go up two steps.',
    files: base.bridgeExercise.change.files,
    tests: rename(base.bridgeExercise.change.tests, ['The speaker gets louder by 10', 'The kids remote stops at 40 on the speaker']),
  },
  debrief: {
    title: 'Remotes and devices now grow separately',
    paragraphs: [
      'You wrote a single class for the speaker, and it worked with both remotes. In the old layout, every kind of remote would have needed its own class for the speaker.',
      'Fitting the radio and the speaker to the shared interface looks like Adapter. What makes it Bridge is that both sides are designed to vary separately from the start.',
    ],
  },
};

export const flyweight: Exercise = {
  ...base.flyweightExercise,
  title: 'City map',
  brief: 'Every place on the map loads its own icon again. With 1000 trees, the same image is downloaded 1000 times. Let places of the same kind share one icon. CityMap should not create icons, only ask for one.',
  rules: ['Keep createMap(output), add(kind, x, y) and draw() as they are; the tests call them.', 'Creating an icon writes “load kind”. Each kind must be loaded only once.', mainRule],
  files: translate(base.flyweightExercise.files),
  coreAdvice: 'You had to open CityMap for a rule about icons. Go back to step 1 and let the class that keeps the icons decide which one to give.',
  checks: [{ ...base.flyweightExercise.checks[0], name: 'CityMap does not create icons', detail: 'created with new inside map.ts' }],
  hints: [
    'A place holds two kinds of information: the icon, which is the same for all, and the position, which is its own. The icon is what to share.',
    'Write a pool named Icons. get(kind) returns the icon if it is there; otherwise it creates it once and keeps it.',
    'Let CityMap receive the pool in its constructor and ask it inside add(). main.ts creates the pool.',
  ],
  tests: rename(base.flyweightExercise.tests, ['Places are drawn at their positions', 'The same kind is loaded only once', 'Different kinds are loaded separately', 'An unused icon is not loaded']),
  change: {
    request: 'Some kinds have no image and the map looks broken.',
    detail: 'Only tree, school and bus have an image. Use the “pin” icon for all other kinds. It must be loaded only once, too.',
    tests: rename(base.flyweightExercise.change.tests, ['A kind without an image is drawn as a pin', 'Different unknown kinds share one pin']),
  },
  debrief: {
    title: 'Places now share their icons',
    paragraphs: [
      'However many places there are, each image is loaded once. The rule about the pin stayed in the pool too, so CityMap did not change.',
      'A shared icon must never change. That is what readonly in Icon was for: if someone could rename one tree, every tree on the map would change.',
    ],
  },
};

export const chain: Exercise = {
  ...base.chainExercise,
  title: 'Support desk',
  brief: 'Support decides who answers a question with a long chain of ifs. Every new person makes this function longer. Turn those who answer into links: each link either answers or passes the question on.',
  rules: ['Keep createSupport() and ask({ topic, urgent }) as they are. ask() returns the name of whoever answers.', 'bot answers password, billing answers invoice, engineer answers bug and crash. If nobody can, it is the manager.', mainRule],
  files: translate(base.chainExercise.files),
  coreAdvice: 'You had to open Support for a new person. Go back to step 1 and try giving Support those who answer from outside.',
  checks: [{ ...base.chainExercise.checks[0], name: 'No branching by topic', detail: 'a single function tells several topics apart' }],
  hints: [
    'A link needs to know two things: which question does it answer, and who comes next?',
    'Give all links the same method: ask(question). If it cannot answer, it says next.ask(question). At the end of the chain stands a manager who accepts everything.',
    'Pass the topics when creating a link: new Agent(\'billing\', [\'invoice\'], next). main.ts builds the chain; Support only knows the first link.',
  ],
  tests: rename(base.chainExercise.tests, ['bot answers a password question', 'billing answers an invoice question', 'engineer answers bugs and crashes', 'A question nobody knows goes to the manager']),
  change: {
    request: 'Urgent questions should not wait; send them to whoever is on call.',
    detail: '“on-call” must answer every question with urgent: true, whatever the topic. Questions that are not urgent go on as before.',
    tests: rename(base.chainExercise.change.tests, ['An urgent password question goes to on-call', 'An urgent question on an unknown topic goes to on-call', 'A question that is not urgent keeps its way']),
  },
  debrief: {
    title: 'The question finds who can answer it',
    paragraphs: [
      'On-call looks at urgency, not at the topic. The links only share a method, so this difference did not affect anyone.',
      'The order matters: with on-call at the end of the chain, the bot would have answered the urgent password question. That is why the chain should be built in one readable place.',
    ],
  },
};

export const command: Exercise = {
  ...base.commandExercise,
  title: 'Text editor',
  brief: 'The editor can type, erase and undo. Undo only knows about typing, so erased text does not come back. The History class knows every action by name and grows with each new one. Turn each action into an object that can undo itself. History should only keep these objects in order.',
  rules: ['createEditor() returns text, type(text), erase(count), undo() and history. Keep them as they are.', 'undo() takes back actions from the last one. If there is nothing to undo, it does nothing.', mainRule],
  files: translate(base.commandExercise.files),
  coreAdvice: 'You had to open History for a new action. Go back to step 1 and try leaving the undo to the action itself.',
  checks: [{ ...base.commandExercise.checks[0], name: 'History does not know the actions by name', detail: 'used inside history.ts' }],
  hints: [
    'Take the text out of History and keep it in its own object: { text: string }. Leave only the actions to History.',
    'Write a Command interface: run() and undo(). Let TypeText and EraseText fulfill it. EraseText remembers what it erased during run().',
    'history.run(command) runs the command and adds it to the list; history.undo() takes the last one out and undoes it. main.ts creates the commands for type and erase.',
  ],
  tests: rename(base.commandExercise.tests, ['Typed text is added', 'Erasing removes from the end', 'Typing can be undone', 'Erasing can be undone', 'Actions are undone from the last one', 'Undo is harmless with an empty history']),
  change: {
    request: 'We want a button that turns the text into capitals.',
    detail: 'createEditor must also return upper(). It turns the whole text into capitals and can be undone. After undo, the letters are as they were.',
    tests: rename(base.commandExercise.change.tests, ['upper() turns the text into capitals', 'Undoing upper() restores the letters', 'upper() is undone together with other actions']),
  },
  debrief: {
    title: 'Every action carries its own undo',
    paragraphs: [
      'History knows neither typing nor erasing; it only keeps the order. That is why upper() was added without changing it.',
      'upper() had to store the old text, because you cannot tell the old letters from “HI ADA”. When an action cannot be computed backwards, the command carries a small memento.',
    ],
  },
};

export const interpreter: Exercise = {
  ...base.interpreterExercise,
  title: 'Inbox search',
  brief: 'The inbox can be searched with queries such as “from:ada and unread”. Inbox splits the query and interprets it by itself. “not” only works with unread, so “not from:ada” finds nothing. Turn every rule of the language into a small object, so that Inbox does not know the query language.',
  rules: ['Keep createInbox() and search(query) as they are. search() returns the numbers of the matching messages.', 'The language: from:<name>, unread, not <rule>, <rule> and <rule>.', mainRule],
  files: translate(base.interpreterExercise.files),
  coreAdvice: 'You had to open Inbox for a new word in the language. Go back to step 1 and try moving the code that turns a query into rules out of Inbox.',
  checks: [{ ...base.interpreterExercise.checks[0], name: 'Inbox does not know the query language', detail: 'used inside inbox.ts' }],
  hints: [
    'All rules answer the same question: matches(message). Write the classes From, Unread, Not and And with this interface.',
    'Not carries one rule inside, And carries several. Not says the opposite of what is inside it and does not know what that is.',
    'Let parse(query) turn text into rules: first split at “ and ”, then look for “not ” at the start; from: and unread remain. Inbox receives this function in its constructor.',
  ],
  tests: rename(base.interpreterExercise.tests, ['Finds by sender', 'Finds unread messages', 'and requires both rules', 'not unread finds read messages', 'not works with from as well', 'not can be used inside and']),
  change: {
    request: 'We want to search for messages from two people at once.',
    detail: 'Add or to the language. and binds more tightly: “from:elif or from:ada and unread” finds messages from elif, and unread ones from ada.',
    tests: rename(base.interpreterExercise.change.tests, ['or needs only one of two rules', 'and binds more tightly than or', 'or works together with not']),
  },
  debrief: {
    title: 'You wrote a small language',
    paragraphs: [
      'One rule for Or and one step in parse() were enough. And, Not and From stayed as they were.',
      'Precedence comes from the order in which you split the text: first or, then and. If brackets are wanted, splitting is not enough; at that point a ready-made parser is the better choice.',
    ],
  },
};

export const iterator: Exercise = {
  ...base.iteratorExercise,
  title: 'News digest',
  brief: 'The server returns news page by page. Digest shows the first headlines and searches them, but it only looks at the first page. Take the job of going through pages away from Digest. It should only ask for the next headline. Careful: pages that are not needed must not be loaded.',
  rules: ['Keep createDigest(output), first(count) and find(word) as they are; the tests call them.', 'The server writes “load number” for every page. Once the headline is found, the next page is not loaded.', mainRule],
  files: translate(base.iteratorExercise.files),
  coreAdvice: 'You had to open Digest for a new source. Go back to step 1 and try giving Digest headlines it can loop over instead of the server.',
  checks: [{ ...base.iteratorExercise.checks[0], name: 'Digest does not know about pages', detail: 'used inside digest.ts' }],
  hints: [
    'All Digest needs is the next headline. In TypeScript this is an Iterable<string>, and for…of loops over it.',
    'A generator function makes it easy: write the [Symbol.iterator] method with *, ask for a page, yield its headlines and stop at an empty page.',
    'In first(), leave the loop as soon as you have enough. If you ask for one headline too many, an extra page is loaded.',
  ],
  tests: rename(base.iteratorExercise.tests, ['Returns the first two headlines', 'Two headlines load only the first page', 'Headlines continue on the next pages', 'Finds a headline on the last page', 'Loads no more pages once found', 'Returns undefined for a missing headline']),
  change: {
    request: 'When the news runs out, continue with the archive.',
    detail: 'archive.ts was added to your project. After the news from the server, the archive must follow in order, and the search must cover it too.',
    files: base.iteratorExercise.change.files,
    tests: rename(base.iteratorExercise.change.tests, ['Headlines continue from the archive', 'Finds a headline in the archive']),
  },
  debrief: {
    title: 'Digest only says “next”',
    paragraphs: [
      'A server with pages and a plain array became one walk. Digest never saw the difference.',
      'Headlines arrive as they are asked for, so no extra page is loaded. If you had put all pages into an array first, the tests would have caught it by the line “load 2”.',
    ],
  },
};

export const mediator: Exercise = {
  ...base.mediatorExercise,
  title: 'Meeting room',
  brief: 'When the projector starts, the lamp goes off and the curtain closes. Projector knows the other two devices directly. The curtain does not know the projector, so if it is opened during a film, nobody stops the projector. The devices should not know each other; let the room manage the rules between them.',
  rules: ['createRoom() returns projector, lamp and curtain. Keep start(), stop(), open(), close(), running, lit and isOpen as they are.', 'When the projector starts, the lamp goes off and the curtain closes. When it stops, the lamp goes on and the curtain stays. Opening the curtain stops a running projector.', mainRule],
  files: translate(base.mediatorExercise.files),
  coreAdvice: 'You had to open Projector for the air conditioner. Go back to step 1 and let the devices only report what happened, while the room decides.',
  checks: [{ ...base.mediatorExercise.checks[0], name: 'Projector does not know the other devices', detail: 'projector.ts depends on this file, directly or through another one' }],
  hints: [
    'A device should change its own state and only report: “I started”, “I opened”. Write whoever receives the report as a small interface in a separate file.',
    'Let Room fulfill that interface and know all devices. What to do on which report lives only there.',
    'The devices wait for the room and the room waits for the devices. A way out: create the devices first and give them the room later. Or pass a function for reporting to the constructor of the device.',
  ],
  tests: rename(base.mediatorExercise.tests, ['Starting the projector turns off the lamp and closes the curtain', 'Stopping the projector turns on the lamp, the curtain stays closed', 'Opening the curtain stops a running projector', 'The curtain leaves the lamp alone when the projector is off']),
  change: {
    request: 'The air conditioner is too loud in meetings.',
    detail: 'airCon.ts was added to your project. createRoom must also return airCon. Its mode is “quiet” while the projector runs and “normal” when it stops, also when it stops because the curtain was opened.',
    files: base.mediatorExercise.change.files,
    tests: rename(base.mediatorExercise.change.tests, ['Starting the projector makes the air conditioner quiet', 'Stopping the projector brings it back to normal', 'Opening the curtain brings it back to normal too']),
  },
  debrief: {
    title: 'The room now knows the rules',
    paragraphs: [
      'The projector does not know about the air conditioner. You added the new rule only to the room, and the case with the curtain worked by itself.',
      'The price: all rules gather in one place. If a sound system, a calendar and a door lock arrive too, Room swells. Then it has to be split by subject.',
    ],
  },
};

export const memento: Exercise = {
  ...base.mementoExercise,
  title: 'Drawing board',
  brief: 'The board has a color, a width and lines. To undo, History copies the fields of the board one by one, and it forgot the lines. Every field added to the board also changes History. Let the board make its own save, and let History keep it without looking inside.',
  rules: ['createBoard() returns canvas and history. history.save() stores the current state, history.undo() returns to the last save.', 'What is drawn after a save must not change that save. Without a save, undo() does nothing.', mainRule],
  files: translate(base.mementoExercise.files),
  coreAdvice: 'You had to open History for a new field. Go back to step 1 and try leaving the saving and restoring to Canvas.',
  checks: [{ ...base.mementoExercise.checks[0], name: 'History does not know the fields of the board', detail: 'used inside history.ts' }],
  hints: [
    'Add two methods to Canvas: save() returns its own save, restore(save) goes back to it.',
    'lines is an array. If you put the array itself in the save, whatever is drawn later ends up there too. Store a copy.',
    'History only keeps the saves in a list: saves.push(canvas.save()). It may take the type of a save from Canvas, but it should not look at its fields.',
  ],
  tests: rename(base.mementoExercise.tests, ['Color and width come back', 'A drawn line can be undone', 'Later drawings do not leak into an old save', 'Steps are undone from the last one', 'Undo is harmless without a save']),
  change: {
    request: 'The background color of the board should be changeable too.',
    detail: 'Add canvas.background, “white” at the start. After a save and an undo, it must return to what it was.',
    tests: rename(base.mementoExercise.change.tests, ['The background starts white', 'The background can be undone too']),
  },
  debrief: {
    title: 'The board makes its own save',
    paragraphs: [
      'The new field only changed Canvas, because that is the one place that knows what to save.',
      'Every save carries a copy of all lines. With thousands of lines, memory fills up. Then you would think of Command, which undoes step by step, or of a structure that shares the parts that did not change.',
    ],
  },
};

export const state: Exercise = {
  ...base.stateExercise,
  title: 'Article approval',
  brief: 'An article is a draft, in review or published. Article compares the status in every method. One of them forgot about published, so a published article can be changed. Turn each state into its own class that knows what is allowed and which state comes next.',
  rules: ['Keep createArticle() and edit(text), submit(), approve(), reject(), text and label as they are.', 'A draft can be edited and submitted. In review, it is approved or goes back to draft. Anything not allowed throws an error.', mainRule],
  files: translate(base.stateExercise.files),
  coreAdvice: 'You had to open Article for a new state. Go back to step 1 and let the states themselves decide which one comes next.',
  checks: [{ ...base.stateExercise.checks[0], name: 'Article does not compare states', detail: 'used inside article.ts' }],
  hints: [
    'Write a State interface: label, edit(), submit(), approve(), reject(). Let the methods return the next state.',
    'Most actions are forbidden in most states. Write a base class where all of them throw, and let each state change only what it allows.',
    'Let Article leave the work to the state: this.state = this.state.approve(). It receives the first state in its constructor, so main.ts says new Article(new Draft()).',
  ],
  tests: rename(base.stateExercise.tests, ['A new article is a draft and can be edited', 'A submitted article is in review and cannot be changed', 'A rejected article is a draft again', 'Once all approvals are in, the article is published', 'A published article cannot be changed', 'An action out of turn throws an error']),
  change: {
    request: 'A second person should approve before publishing.',
    detail: 'After the first approval, the article moves to “Second review”. The second approval publishes it, a rejection returns it to draft. It cannot be edited in this state either.',
    tests: rename(base.stateExercise.change.tests, ['The first approval moves to the second review', 'The second approval publishes', 'The second review can return it to draft']),
  },
  debrief: {
    title: 'The article asks its state',
    paragraphs: [
      'The new state came with one class and one move. No line in Article mentions a second approval.',
      'The base class that always throws paid off: a new state does not allow forgotten actions, it refuses them. That is the safe default.',
    ],
  },
};

export const templateMethod: Exercise = {
  ...base.templateMethodExercise,
  title: 'Cleaning robot',
  brief: 'The robot has programs for vacuuming and mopping. The steps are the same: leave the dock, go through the rooms, return to the dock. The Program class wrote both from start to end, and mopping forgot to return, so the robot runs out of battery. Write the shared order once, and let the programs only say what to do in a room.',
  rules: ['createRobot(output) returns vacuum and mop. Keep run(rooms) as it is.', 'With an empty list of rooms, the robot never leaves the dock.', mainRule],
  files: translate(base.templateMethodExercise.files),
  coreAdvice: 'You had to open Program for a new program. Go back to step 1 and try moving the work done in a room to an abstract method.',
  checks: [
    { ...base.templateMethodExercise.checks[0], name: 'Every program is a subclass', detail: 'at least two classes must extend Program' },
    { ...base.templateMethodExercise.checks[1], name: 'No branching by kind of program', detail: 'a single function tells several programs apart' },
  ],
  hints: [
    'Put the two branches side by side. Only the work in the room differs, the rest is the same.',
    'Make Program abstract: run() writes the steps in order, abstract clean(room) stays empty.',
    'Let the classes Vacuum and Mop extend Program and write only clean(). They should not touch run().',
  ],
  tests: rename(base.templateMethodExercise.tests, ['Vacuum: leaves, vacuums, returns', 'Mop: leaves, mops, returns', 'With no rooms, the robot stays at the dock']),
  change: {
    request: 'The robot should clean the air too.',
    detail: 'createRobot must also return air. In every room, it writes “open filter room” and then “clean air room”. Leaving and returning stay the same.',
    tests: rename(base.templateMethodExercise.change.tests, ['Air: two steps in every room', 'Air: stays at the dock with no rooms']),
  },
  debrief: {
    title: 'The order is in one place, programs fill in the blank',
    paragraphs: [
      'The air program could not forget to return, because writing that step was not its job.',
      'Keep the promise between the shared flow and the subclass small. If one program wants to go through the rooms backwards, do not add a flag to run(); move that work to an object passed in from outside.',
    ],
  },
};

export const visitor: Exercise = {
  ...base.visitorExercise,
  title: 'Web page',
  brief: 'A page is made of headings, paragraphs and pictures. The HTML and plain text outputs are inside page.ts. Plain text forgot about pictures and silently skips them. Every new output makes this file longer. Separate the outputs from the page: each output should be a class that says what to do with every kind of part.',
  rules: ['createPage() returns page, html() and plain(). Keep them as they are.', 'Leave the part classes in page.ts. This file must not change when a new output is added.', 'In plain text, a picture appears as its caption in square brackets: [A cat].', mainRule],
  files: translate(base.visitorExercise.files),
  coreAdvice: 'You had to open page.ts for a new output. Go back to step 1 and let the parts only tell their kind, while a class outside does the work.',
  checks: [{ ...base.visitorExercise.checks[0], name: 'The page does not know the outputs', detail: 'used inside page.ts' }],
  hints: [
    'Write the Visitor interface: heading(), paragraph() and picture(). Each method takes what that part holds and returns a line.',
    'Add accept(visitor) to every part. The one in Heading only says visitor.heading(this.title).',
    'Let Page.accept(visitor) go through all parts and return the lines. Write Html and Plain in separate files; main.ts says html: () => page.accept(new Html()).',
  ],
  tests: rename(base.visitorExercise.tests, ['HTML contains all parts', 'The heading is in capitals in plain text', 'The picture is in plain text too']),
  change: {
    request: 'The editors want to see the number of words.',
    detail: 'createPage must also return words(). It gives the number of words for each part in order. For a picture, the words of its caption count: [2, 4, 2].',
    tests: rename(base.visitorExercise.change.tests, ['The words of every part are counted']),
  },
  debrief: {
    title: 'A new job became a new class',
    paragraphs: [
      'The word counter did not touch page.ts. You had to write all three methods; had you skipped one, the editor would have shown an error. That is why the bug with the forgotten picture cannot come back.',
      'The price is on the other side: if the page gets a “video” part, all three outputs change. If parts change often and jobs rarely, writing the methods in the parts themselves is better.',
    ],
  },
};
