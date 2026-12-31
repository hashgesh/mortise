import type { Lesson } from './types';

export const srp: Lesson = {
  problem: 'Whoever translated the receipt into English changed only how numbers are written: 40.50 instead of 40,50. But the same class also read the total from that text. Nobody touched the sum, yet the customer was charged 6,050 lira.',
  idea: [
    'A reason to change is usually a person or a team. Ask yourself: who would want this code to change? A designer changes the look of the receipt, accounting changes the total. Two separate requests, two separate classes.',
    'This does not mean “a class has one method”. Bill may have five methods. If all of them change because of the rules for the sum, it still has a single responsibility.',
    'A practical test: look at the last few changes. If unrelated requests keep opening the same file, it holds more than one responsibility.',
  ],
  bad: 'Look, sum and payment share one class. When the language of the receipt changes, so does the amount charged.',
  good: 'The sum does not know what the receipt looks like. Whatever the language, the amount charged is the same.',
  avoidWhen: [
    'The parts always change together. Splitting them spreads one change over four files.',
    'The code is small and short-lived. A one-off script does not need three classes.',
  ],
  quiz: [
    { question: 'What is the best reading of “single responsibility”?', options: ['The class has one public method', 'The class has one reason to change', 'The class stays under 100 lines'], answer: 1, why: 'The measure is the number of reasons for change, not the number of methods or lines.' },
    { question: 'Which is the strongest sign of an SRP violation?', options: ['The same file changes for both sum and receipt design requests', 'The class has six methods', 'The class uses another class'], answer: 0, why: 'When unrelated requests meet in one file, one can break the other.' },
    { question: 'You have four small classes that are edited together in every change. What do you think?', options: ['SRP is applied perfectly', 'They should be split even further', 'The responsibility may be split too far, so I consider merging them'], answer: 2, why: 'Things that change together belong together. SRP is about gathering as much as separating.' },
  ],
  further: [{ label: 'Refactoring Guru: Divergent Change', url: 'https://refactoring.guru/smells/divergent-change' }],
};

export const ocp: Lesson = {
  problem: 'Your payment method has worked with card and transfer for months. For the QR code you open the same method, add another branch and break the card branch without noticing. The bug is not in the new code but in the code that worked.',
  idea: [
    'Find the part that varies and put it behind an interface. Here, that is the way to pay. Checkout knows only the PaymentMethod interface, not whether a card or a QR code is behind it.',
    '“Without touching” does not mean “never open it”. You still open code to fix bugs. What you avoid is opening the same code again for every new way to pay.',
    'The startup code that adds the new class to the list also changes, and that is normal.',
  ],
  bad: 'Every way to pay is in the same method. Adding the QR code means testing card and transfer again.',
  good: 'The QR code arrived as a new class. Card, transfer and Checkout did not change.',
  avoidWhen: [
    'The options really are fixed. For a state with two values, a plain if is easier to read.',
    'You do not know the direction of change yet. An abstraction built on the first example often abstracts the wrong thing; waiting for the second or third is cheap.',
    'New operations are added often, not new types. Then each operation changes every class, and one branching function may be better.',
  ],
  quiz: [
    { question: 'Which of these fits OCP best?', options: ['Adding an else if to ReportService for a new report format', 'Writing a new class for the format and registering it in the startup code', 'Copying ReportService into ReportService2'], answer: 1, why: 'The working service stays the same. The only existing place that changes is the code that wires the parts together.' },
    { question: 'You found a calculation bug in Card. What do you do under OCP?', options: ['The class is closed, so I fix it in a subclass', 'I open the class and fix the bug', 'I compensate for the bug in the calling code'], answer: 1, why: 'The principle does not forbid bug fixes. It aims to reduce the need to open old code when adding new behavior.' },
    { question: 'You turned an if chain into a lookup table inside the same class ({ card: ..., transfer: ... }). What did you gain?', options: ['The class is now fully closed to new ways to pay', 'Nothing, the two are identical', 'Tidier code, but the class still changes for a new way to pay'], answer: 2, why: 'The table is easier to read. To close the class, the contents of the table must come from outside.' },
    { question: 'When is it better to postpone an abstraction?', options: ['You have one notification channel and may never get a second', 'Three payment providers were added in the last three sprints', 'Other teams will write the plugins'], answer: 0, why: 'An abstraction built without evidence adds complexity and often sits in the wrong place.' },
  ],
  further: [
    { label: 'Refactoring Guru: Strategy', url: 'https://refactoring.guru/design-patterns/strategy' },
    { label: 'Refactoring Guru: Switch Statements', url: 'https://refactoring.guru/smells/switch-statements' },
    { label: 'Refactoring Guru: Replace Conditional with Polymorphism', url: 'https://refactoring.guru/replace-conditional-with-polymorphism' },
  ],
};

export const lsp: Lesson = {
  problem: 'The player shows the +10 button for every Video. Live counts as a Video too, so the code compiles without complaint. The stream stops for the first person who presses the button during a live match.',
  idea: [
    'Code that uses the parent class should not need to know which subclass it was handed.',
    'It is about the promise made, not the method names. A subclass cannot demand more, deliver less, or break the rules its parent protects.',
    'The symptoms are familiar: methods that throw “not supported”, overrides left empty, and ifs that check for a subclass. The fix is usually a better hierarchy: Live extends Playable, not Video.',
  ],
  bad: 'The live stream poses as a video but cannot keep the promise to skip ahead.',
  good: 'Only Video promises to skip ahead. The live stream never makes that promise, so it cannot break it.',
  avoidWhen: [
    'The principle applies to inheritance and interfaces. Where there is no subtype relationship, there is no need to force it.',
    'If the contract says from the start that an operation may be unsupported, throwing is not a violation. It should still be a last resort, because it forces callers to check.',
  ],
  quiz: [
    { question: 'A method in a subclass only throws “not supported”. What is the best first step?', options: ['Catch the error and ignore it', 'Consider moving the method into a separate contract', 'Add a subtype check to the calling code'], answer: 1, why: 'If the subtype cannot make that promise, the promise should not live in the shared type.' },
    { question: 'The supertype accepts any positive amount; the subtype only accepts 100 or more. Does this follow LSP?', options: ['Yes, the signature is the same', 'Yes, the subtype is safer', 'No, the subtype demands more'], answer: 2, why: 'Code that trusts the supertype and sends 50 now breaks. A subtype cannot strengthen a precondition.' },
    { question: 'Can LSP be violated in a language without inheritance, such as Go?', options: ['Yes, by satisfying an interface without keeping its promise', 'No, without inheritance it does not apply', 'Only when generics are used'], answer: 0, why: 'The principle is about one thing standing in for another, not about the inheritance mechanism.' },
  ],
  further: [{ label: 'Refactoring Guru: Refused Bequest', url: 'https://refactoring.guru/smells/refused-bequest' }],
};

export const isp: Lesson = {
  problem: 'You reuse the Device interface, written for a TV, for a lamp. The interface also asks for channel and volume, so you write empty methods and move on. The app draws a button for every method, and the lamp ends up with two buttons that do nothing.',
  idea: [
    'The boundary is set by the code that uses the interface, not by the class that implements it. If the “turn everything on” button only needs turnOn, that is all it should ask for.',
    'A device can fulfill several small interfaces. A lamp turns on and dims. A TV turns on and changes channel and volume.',
    'It is a close relative of LSP. A bloated interface leads to empty or throwing methods, and those break LSP.',
  ],
  bad: 'The lamp carries two methods it will never use and is affected whenever they change.',
  good: 'Each device states only what it can do. The lamp knows nothing about channel or volume.',
  avoidWhen: [
    'The methods are always used together. Splitting inseparable parts such as read and close only adds clutter.',
    'You have started writing one interface per method. The goal is the contract that fits its user best, not the smallest one.',
  ],
  quiz: [
    { question: 'What best determines the boundary of an interface?', options: ['The needs of the code that uses it', 'All the methods of the implementing class', 'The number of classes in the project'], answer: 0, why: 'A contract describes what its user wants.' },
    { question: 'Which is a typical sign of an ISP violation?', options: ['A class implements two interfaces', 'Empty methods written just to satisfy an interface', 'An interface has three methods'], answer: 1, why: 'An empty method shows that the class was forced into a contract it does not want.' },
    { question: 'changeChannel and setVolume are called together every time. Should you separate them?', options: ['Yes, an interface should have one method', 'Yes, SRP requires it', 'No, users need both'], answer: 2, why: 'If no user depends on a method it does not need, splitting brings no benefit.' },
  ],
  further: [],
};

export const dip: Lesson = {
  problem: 'The taxi app creates the map inside itself. When the map service goes down, you have to open the code of a working app to switch to a backup. Every test connects to the real map service too.',
  idea: [
    'Calling a taxi is the main job. Which map service is used is a detail, and so are the database and the email service.',
    'What gets inverted is who owns the interface. The taxi app writes Maps for its own needs, and the map services conform to it.',
    'The interface does not switch to the backup by itself, it makes switching easy. The code that starts the app decides which map to pass in.',
    'Dependency injection is not the principle itself but one way to apply it: an object receives what it needs instead of creating it. You do not need a framework for this; a constructor is enough.',
  ],
  bad: 'TaxiApp creates the map itself. When the map goes down, you cannot pass in another one.',
  good: 'TaxiApp only asks “how many minutes?”. Production passes in CityMap, BackupMap if that is down, and tests pass in a fake map.',
  avoidWhen: [
    'The dependency is stable. Abstracting the standard library’s string or list classes gains nothing.',
    'The interface is an exact copy of a single class, with no need for testing or change. Then it only makes the code harder to read.',
  ],
  quiz: [
    { question: 'Where does the Maps interface belong?', options: ['Next to the library of the map service', 'Next to the taxi app that uses it', 'In a shared package that holds all interfaces'], answer: 1, why: 'The main job owns the interface. That is exactly the dependency being inverted.' },
    { question: 'How are dependency injection and DIP related?', options: ['They are the same thing', 'DIP can only be applied with a DI framework', 'DI is one way to apply DIP'], answer: 2, why: 'You can also inject a concrete class. Then you have DI, but you still depend on a detail.' },
    { question: 'Which of these gains the least from an abstraction?', options: ['A payment provider', 'The standard library’s list class', 'An email service'], answer: 1, why: 'Hiding a stable dependency without side effects brings no benefit.' },
  ],
  further: [],
};

export const strategy: Lesson = {
  problem: 'A parking lot has hourly, daily and subscriber rates, all inside one fee function. Now the city wants a night rate too, and the same lot must use one rule by day and another by night.',
  idea: [
    'Each tariff lives in its own part, and all of them answer the same question: what do this many hours cost? That is why one can take the place of another.',
    'There are three roles: the shared contract (Tariff), the rules that fulfill it (hourly, daily) and the object that uses a rule (ParkingLot). Outside code decides which rule applies.',
    'Languages that can pass functions as values do not need separate classes. In the TypeScript, Python, Go, C++ and Rust examples a tariff is just a function. The pattern is the same, in a lighter form.',
  ],
  bad: 'Every tariff lives inside the parking lot. Both adding and switching tariffs make this class grow.',
  good: 'The tariff comes from outside and can change at runtime. Each rule is tested on its own.',
  avoidWhen: [
    'There are two rules that have not changed in years. An if is enough.',
    'The rules need each other’s internal state or switch among themselves. You may be looking for State.',
  ],
  quiz: [
    { question: 'In Strategy, who usually chooses the rule?', options: ['A switch inside the object that uses it', 'The outside code that creates or uses the object', 'The rules themselves'], answer: 1, why: 'If the choice is made inside, the object still has to know every rule.' },
    { question: 'What is the simplest one-method strategy in Python?', options: ['An abstract class with three subclasses', 'Passing the rule as a function', 'Passing the rule’s name as text'], answer: 1, why: 'When the language can pass functions as values, an extra class adds nothing.' },
    { question: 'An order moves from “preparing” to “shipped” and its behavior changes. Which fits better?', options: ['Strategy, because behavior changes', 'Observer, because there is an event', 'State, because the object moves between its own states'], answer: 2, why: 'They are built alike but differ in intent. A strategy is chosen from outside; State describes an object’s life cycle.' },
  ],
  further: [{ label: 'Refactoring Guru: Strategy', url: 'https://refactoring.guru/design-patterns/strategy' }],
};

export const observer: Lesson = {
  problem: 'Your temperature sensor calls the display and the alarm directly. Once mobile notifications, logging and reports are added, the sensor has to know five modules that have nothing to do with measuring. Even turning off the alarm means changing the sensor.',
  idea: [
    'The sensor only says “the temperature changed”. It does not know who is listening, how many there are, or what they will do.',
    'Listeners subscribe and unsubscribe while the program runs. Adding a new one does not touch the sensor.',
    'The most common mistake is forgetting to unsubscribe. As long as the sensor holds a listener, the object stays in memory and closed screens keep reacting. Also decide early whether an error in one listener should stop the others.',
  ],
  bad: 'The sensor knows every interested module by name. A new one means changing the sensor.',
  good: 'The sensor only knows a list of listeners. Anyone can subscribe, and leave when done.',
  avoidWhen: [
    'There is one interested party that never changes. A direct call is easier to read.',
    'The order of steps matters. A hidden order among listeners produces bugs that are hard to find.',
    'Events trigger more events in a chain. The flow becomes hard to follow, and an explicit workflow is better.',
  ],
  quiz: [
    { question: 'Which dependency does Observer remove?', options: ['The listener’s dependency on the event data', 'The publisher’s dependency on concrete listeners', 'All dependencies'], answer: 1, why: 'The listener still knows the event. The publisher no longer knows anyone by name.' },
    { question: 'A screen you closed still reacts to temperature events. What is the most likely cause?', options: ['It never unsubscribed', 'The sensor measures too fast', 'The event name is wrong'], answer: 0, why: 'As long as the publisher holds the listener, it calls it and keeps it in memory.' },
    { question: 'Stock must be reduced before invoicing. Should both listen to the same event?', options: ['Yes, subscription order is enough', 'Yes, Observer guarantees order', 'No, a required order is safer in an explicit flow'], answer: 2, why: 'An order that is a business rule should not be hidden in the order of subscriptions.' },
  ],
  further: [{ label: 'Refactoring Guru: Observer', url: 'https://refactoring.guru/design-patterns/observer' }],
};

export const godObject: Lesson = {
  problem: 'Everyone on the project knows the ShopManager class. Login, cart, stock, coupons and reports are all in it. Every PR touches it, every merge conflicts, and because nobody understands all of it, new code goes there too.',
  idea: [
    'A class like this does not appear in a day. The decision “it’s already here, I’ll just add one more method” is repeated hundreds of times.',
    'The real damage comes from shared state, not size. A cart method can change the session field, a report method can change the cart. To understand the effect of one line you must know the whole class.',
    'The way out is not a rewrite. Find fields and methods that are used together, move them into a small class, and let the old class delegate to it for a while. Shrink the old class as callers move over. Protect each step with tests.',
  ],
  bad: 'Session, cart and notification share the same fields. Testing the cart requires setting up a user.',
  good: 'Each part owns its data. Checkout only runs the flow and stays short.',
  avoidWhen: [
    'A large class is not always a God Object. A long parser focused on one subject can be healthy without being split.',
    'A facade may touch many parts. If it does not do the work itself and holds no state, there is no problem.',
    'Do not split an old class that never changes just because it is ugly. Start with code that changes often.',
  ],
  quiz: [
    { question: 'What makes a God Object most harmful?', options: ['The file is long', 'Unrelated work shares the same state', 'Its name contains Manager'], answer: 1, why: 'Length and name are only signs. Shared state is what makes changes risky.' },
    { question: 'You inherited a 4,000-line God Object. What is the safest start?', options: ['Rewrite it from scratch', 'Spread the methods alphabetically over ten files', 'Extract fields and methods used together one group at a time, protected by tests'], answer: 2, why: 'Small, reversible steps preserve behavior. Random splitting does not resolve shared state.' },
    { question: 'A Checkout class calls the cart, payment and notification objects in order and holds no state. Is it a God Object?', options: ['No, it only runs the flow', 'Yes, it knows three classes', 'Yes, the whole flow is in one place'], answer: 0, why: 'Coordination is a responsibility too. The trouble starts when it takes over all the work and data.' },
  ],
  further: [
    { label: 'Refactoring Guru: Large Class', url: 'https://refactoring.guru/smells/large-class' },
    { label: 'Refactoring Guru: Extract Class', url: 'https://refactoring.guru/extract-class' },
  ],
};

export const factoryMethod: Lesson = {
  problem: 'You have a flow that imports files: open the file, split it, clean it up. The flow never changes; only the class that splits it depends on the format. Because that choice sits in the middle of the flow, every new format reopens working code.',
  idea: [
    'Creating the object moves into a method of its own, which gives the pattern its name: the factory method. Subclasses write only that method.',
    'The flow knows the Parser contract but not which Parser it gets. A new format means a new subclass.',
    'An ordinary function with a switch that returns objects is often called a “factory” too. It is useful, but it is not this pattern: here a subclass makes the choice, not a condition. Go and Rust have no inheritance. In Go you pass in the function that creates the object; in Rust the shared flow lives in the trait.',
  ],
  bad: 'The flow and the choice of object are tangled. Every new format changes the run method.',
  good: 'The flow is written once. Each subclass says which Parser to create.',
  avoidWhen: [
    'There is only one class to create. Calling new directly is the clearest way.',
    'Only the object varies and there is no shared flow. Passing the object as a parameter is simpler than adding subclasses.',
  ],
  quiz: [
    { question: 'In Factory Method, who decides which class is created?', options: ['A switch in the flow', 'The subclass that writes the method', 'The created object itself'], answer: 1, why: 'The superclass only says “give me a Parser”. The subclass answers.' },
    { question: 'JSON files must be imported too. What do you do in the improved code?', options: ['Write a new subclass called JsonImporter', 'Add another if to run', 'Add a format field to Importer'], answer: 0, why: 'The flow has not changed, so run does not need to be touched.' },
    { question: 'When is Factory Method unnecessary?', options: ['Three subclasses share the same flow', 'Other teams will add new formats', 'There is no shared flow and the object can be passed as a parameter'], answer: 2, why: 'The benefit comes from protecting the shared flow. Without one, inheritance is only a burden.' },
  ],
  further: [{ label: 'Refactoring Guru: Factory Method', url: 'https://refactoring.guru/design-patterns/factory-method' }],
};

export const builder: Lesson = {
  problem: 'A flight search takes seven parameters: from, to, adults, children, direct, refundable, maximum price. In the calling code, true, false and 0 stand side by side, and you open the constructor every time to see what they mean. If two of them are swapped, the compiler says nothing.',
  idea: [
    'Required information is asked for first; the rest is written only when needed.',
    'Checks are gathered in the build step. An object that is incomplete or breaks the rules never exists, and a finished one does not change afterwards.',
    'Some languages do not need a separate class for this. Keyword arguments in Python, required and init in C#, an object parameter in TypeScript and functional options in Go are enough in most cases. The Java, C++ and Rust examples show the classic builder.',
  ],
  bad: 'Only the position tells what a value means. The wrong order compiles and silently runs the wrong search.',
  good: 'Every value is written with its name, missing ones get a sensible default, and the rules are checked in one place.',
  avoidWhen: [
    'There are two or three required fields. A constructor is shorter and clearer.',
    'Your language has named arguments. Try those first.',
  ],
  quiz: [
    { question: 'Which problem does Builder solve?', options: ['Creating an object with many options is unreadable and error-prone', 'Creating an object is slow', 'There must be only one instance of an object'], answer: 0, why: 'You gain calling code that can be read, and invalid objects that never exist.' },
    { question: 'Where should the rule “at least one adult” be checked?', options: ['Everywhere the search is used', 'When the object is completed, inside build', 'Nowhere, users enter correct values'], answer: 1, why: 'If the rule is checked during creation, the rest of the code can trust that the object is valid.' },
    { question: 'You are writing a Python class with six optional fields. What should you try first?', options: ['A Builder class with a method per field', 'Six separate subclasses', 'Keyword arguments with defaults'], answer: 2, why: 'When the language can already pass values by name, a separate builder does the same job with more code.' },
  ],
  further: [{ label: 'Refactoring Guru: Builder', url: 'https://refactoring.guru/design-patterns/builder' }],
};

export const singleton: Lesson = {
  problem: 'The tax rate must be the same across the whole application, so you put the settings in a single object that can be reached from anywhere. Now, when one test sets the rate to zero, unrelated tests fail too, and you only learn that a class depends on the settings by reading its body.',
  idea: [
    'Singleton does two things at once: it ensures there is only one instance, and it gives access to it from everywhere. Usually you only need the first.',
    'The second is where most trouble starts. An object that is reachable from everywhere and can change behaves like a global variable: dependencies are hidden and tests affect each other.',
    'A sturdier way is to create the object once when the application starts and hand it to whoever needs it. There is still one instance, but the code that creates it ensures that, not the class.',
    'If you really need the classic form, do not write lazy creation by hand. Use the safe tool of your language: an enum in Java, Lazy<T> in C#, sync.OnceValue in Go, a function-local static in C++, OnceLock in Rust.',
  ],
  bad: 'Invoice reaches for the settings in secret. In many languages, this lazy creation can also produce two instances when called concurrently.',
  good: 'The single object is created at startup and passed as a parameter. A test simply passes its own settings.',
  avoidWhen: [
    'The only reason is that access from everywhere would be convenient.',
    'The code holds no state. You do not even need an object; a function is enough.',
    'You may need a second one some day, such as a second database or customer. Writing “only one” into the class makes that hard to undo.',
  ],
  quiz: [
    { question: 'What makes Singleton hard on tests?', options: ['It uses little memory', 'State reachable from everywhere is shared between tests', 'Its name is bad'], answer: 1, why: 'State changed by one test carries over to the next, so results depend on the order in which tests run.' },
    { question: 'You want a single settings object but visible dependencies. What do you do?', options: ['Create it once at startup and pass it to whoever needs it', 'Call getInstance in every class', 'Create new settings in every class'], answer: 0, why: 'There is still one instance, and the signature shows who needs what.' },
    { question: 'What is the risk of lazy creation with “if (instance == null)” in Java?', options: ['The object is never created', 'Compilation slows down', 'Two threads entering at once may create two instances'], answer: 2, why: 'Another thread can step in between the check and the assignment. An enum or a static field lets the language solve this.' },
  ],
  further: [{ label: 'Refactoring Guru: Singleton', url: 'https://refactoring.guru/design-patterns/singleton' }],
};

export const adapter: Lesson = {
  problem: 'The routing library you use returns distances in miles and wants the stops as a list. Your application works in kilometers. The conversion is repeated in the fuel calculation, the travel time and the distance screen; forget it in one place and the result is silently wrong.',
  idea: [
    'The application sees a contract written in its own terms. Only the adapter knows the library behind it and how to translate.',
    'First write the contract for what the application needs: “how many kilometers between two points?” Then add a small class that makes the library fit that contract.',
    'If the library changes or is replaced, only the adapter changes. In tests, you can supply a fixed distance instead of the real library.',
  ],
  bad: 'The conversion from miles and the library’s list format are repeated in every method.',
  good: 'The translation lives in one class. Trip does not know that miles exist.',
  avoidWhen: [
    'You own the code on both sides. Fix one of the interfaces instead of putting a translator between them.',
    'The library’s interface already fits. Do not add a layer that only forwards calls.',
  ],
  quiz: [
    { question: 'What is the job of an Adapter?', options: ['Adding new behavior to an object', 'Putting a complex subsystem behind a single door', 'Translating an existing interface into the expected one'], answer: 2, why: 'The first option describes Decorator, the second Facade.' },
    { question: 'What should decide the name and unit of the method in the Distances contract?', options: ['The library’s method', 'What the application needs', 'Alphabetical order'], answer: 1, why: 'If the contract resembles the library, the application has to change whenever the library does.' },
    { question: 'You switch to a new map provider. What changes in the improved code?', options: ['A new adapter is written and passed in during setup', 'Every calculation in Trip', 'The Distances contract'], answer: 0, why: 'Trip only knows the contract, so it never notices that the provider changed.' },
  ],
  further: [{ label: 'Refactoring Guru: Adapter', url: 'https://refactoring.guru/design-patterns/adapter' }],
};

export const decorator: Lesson = {
  problem: 'Your photo app has black and white, a frame and a date. Users can pick any of them together, so you wrote a class for every combination. A fourth feature will double the number of classes.',
  idea: [
    'The wrapper fulfills the same interface as the object it wraps. It leaves the work to the one inside and does its own job before or after.',
    'Because the interface stays the same, wrappers can be stacked and the caller sees no difference. The code that creates the object decides which features are on.',
    'Order changes the result. Add black and white first and the frame keeps its color. Add the frame first and black and white turns it gray too.',
    'Languages that can wrap functions do not even need classes. Python’s @ syntax does exactly this.',
  ],
  bad: 'Every combination is its own class. The code that adds a frame is repeated in two places, the date in four.',
  good: 'Each feature lives in one class. Wrap the ones you want, in the order you want.',
  avoidWhen: [
    'The extra behavior is always needed and never changes. Writing it directly in the method is clearer.',
    'The wrappers have to know each other’s details. Then the separation is not real.',
    'Five or six layers would pile up. That makes debugging hard, so keep the number of layers small.',
  ],
  quiz: [
    { question: 'Why does it matter that a decorator fulfills the same contract as the object it wraps?', options: ['So the caller works the same with or without the wrapper', 'So it uses less memory', 'So nobody can write a subclass'], answer: 0, why: 'The shared contract is also what lets wrappers be stacked.' },
    { question: 'What does a photo wrapped as Gray(Framed(Photo)) look like?', options: ['The photo is gray, the frame keeps its color', 'Both the photo and the frame are gray', 'Only the frame is gray'], answer: 1, why: 'Gray is outermost, so it turns everything inside it gray. To keep the frame in color, put Framed on the outside.' },
    { question: 'What is the main difference between Decorator and Adapter?', options: ['Decorator only exists in Python', 'There is no difference', 'Decorator keeps the interface and adds behavior, Adapter changes the interface'], answer: 2, why: 'Both wrap an object, but for different purposes.' },
  ],
  further: [{ label: 'Refactoring Guru: Decorator', url: 'https://refactoring.guru/design-patterns/decorator' }],
};

export const abstractFactory: Lesson = {
  problem: 'Notes are written as HTML or Markdown. The code that writes the heading asks for the format, and so does the code that writes the list. You forgot to update one of them: an HTML list appeared under a Markdown heading, and nothing reported an error.',
  idea: [
    'The format is decided once, when the factory is chosen; the heading and the list can no longer come from different formats.',
    'The code that uses them sees only the contracts: Parts, Heading and Bullets. It does not know whether it is writing HTML or Markdown.',
    'Do not confuse it with Factory Method. There, a subclass chooses a single object inside a shared flow. Here, a separate object creates a whole family that fits together.',
    'It has a price: adding a new format is easy, but adding a new part to the family, such as a table, changes every factory.',
  ],
  bad: 'Every part asks for the format again. Only your attention keeps the parts matching.',
  good: 'The format is chosen once. Parts from the same factory always match.',
  avoidWhen: [
    'Only one kind of object varies. There is no family, so passing the object directly is enough.',
    'There is only one family and no second one in sight. All those contracts would be written for nothing.',
    'The list of parts changes often, rather than the families. Every addition then touches all factories.',
  ],
  quiz: [
    { question: 'What does Abstract Factory really guarantee?', options: ['Objects are created faster', 'There is only one instance of each object', 'Objects used together come from the same family'], answer: 2, why: 'They all come from the same factory, so an HTML heading cannot end up next to a Markdown list.' },
    { question: 'The improved code needs a plain text format. What do you do?', options: ['Write a new factory that fulfills the Parts contract', 'Add a condition to Report', 'Change the two existing factories'], answer: 0, why: 'A new family means a new factory. Report and the existing families stay the same.' },
    { question: 'Which change is expensive in this design?', options: ['Adding a new format', 'Adding a table part to every format', 'Changing the title of the report'], answer: 1, why: 'The Parts contract gains a method, and every factory has to write it.' },
  ],
  further: [{ label: 'Refactoring Guru: Abstract Factory', url: 'https://refactoring.guru/design-patterns/abstract-factory' }],
};

export const prototype: Lesson = {
  problem: 'A presentation program has a “duplicate slide” button. The code first checks the type of the slide, then copies its fields one by one. When a new slide type was added, the button did not work on it. With text slides it was worse: a line added to the copy also appeared in the original.',
  idea: [
    'Code that wants a copy only calls copy(). A new slide type brings its own copy() method, and the code behind the button does not change.',
    'The real decision is how deep the copy goes. In a shallow copy, both objects share the same list; in a deep copy, each has its own. Make that decision deliberately for every part that can change later.',
    'Languages offer ready-made tools, but they do not all do the same thing. In Python, deepcopy copies deeply. In C#, with is shallow, and so is struct assignment in Go. In TypeScript, structuredClone does not carry over class methods. In Java, prefer your own copy() method or a copy constructor to Cloneable. In Rust, Clone copies the contents of a list too; to share it you have to say so with Rc.',
  ],
  bad: 'Deck knows every slide type. Because the list is shared, editing the copy damages the original.',
  good: 'Each slide copies itself and does not share its list. Deck only calls copy().',
  avoidWhen: [
    'The object never changes. No copy is needed; sharing the same object is safe.',
    'The object is easy to create from a few simple values. Creating a new one is clearer.',
    'The object holds an open file or connection. It is unclear what a copy of it would mean.',
  ],
  quiz: [
    { question: 'Adding a line to the copy also changed the original slide. Why?', options: ['copy() was called twice', 'Both slides share the same list', 'The slides have the same title'], answer: 1, why: 'A shallow copy copies the reference to the list, not the list itself.' },
    { question: 'A video slide is being added. What changes in Deck in the improved code?', options: ['duplicate gets a new branch', 'Deck learns the fields of the video', 'Nothing, VideoSlide writes its own copy() method'], answer: 2, why: 'Deck only uses the Slide contract, so it does not need to know the new type.' },
    { question: 'Which object is there no need to copy?', options: ['A currency object that never changes', 'A slide the user is editing', 'A draft that contains a list of lines'], answer: 0, why: 'Everyone can safely share an object that does not change.' },
  ],
  further: [{ label: 'Refactoring Guru: Prototype', url: 'https://refactoring.guru/design-patterns/prototype' }],
};

export const composite: Lesson = {
  problem: 'The storage screen on your phone shows the size of a folder. The code adds up the files, and goes one level down when it meets a folder. When someone put another folder inside the inner one, the video in it was not counted. The same check is repeated in the code for deleting and sharing.',
  idea: [
    'A file and a folder fulfill the same interface: size(). A file tells its own size, a folder asks its contents and adds up the answers.',
    'A folder inside a folder is not a special case, because a folder does not check what is inside it. The depth is decided by the structure, not by the code.',
    'The pattern is for structures shaped like a tree: menus and submenus, teams and subteams, boxes on a screen. If your data is not a tree, it does not fit.',
    'In Rust and similar languages, an enum and a function that calls itself do the same job when the types are known. In the Go example, the folder is itself a list of Items.',
  ],
  bad: 'The code that calculates the size asks for the type of every item, and the number of levels is written into it.',
  good: 'Files and folders both answer size(). It does not matter how many levels there are.',
  avoidWhen: [
    'Your data is not nested. A flat list is enough.',
    'A single part and a group really behave very differently. The shared interface then fills up with methods such as add() that mean nothing for a file.',
    'The tree is very large. Adding everything up each time is slow, so you also have to think about storing the result.',
  ],
  quiz: [
    { question: 'What does size() of a folder do when an item inside is a folder too?', options: ['Checks its type and calculates differently', 'Asks it for size() as well', 'Skips it'], answer: 1, why: 'Files and folders fulfill the same interface, so a folder does not need to know the type of what is inside.' },
    { question: 'A shortcut type with size 0 is being added. What changes in the improved code?', options: ['Only a new Shortcut class is added', 'The sum inside Folder changes', 'Every screen that asks for a size changes'], answer: 0, why: 'Shortcut fulfills the Item interface and returns 0. Folder keeps asking the same question.' },
    { question: 'Which one is a good candidate for Composite?', options: ['A sorted price list', 'A single settings file', 'A menu with submenus'], answer: 2, why: 'A submenu is a menu too. This nested structure is a tree.' },
  ],
  further: [{ label: 'Refactoring Guru: Composite', url: 'https://refactoring.guru/design-patterns/composite' }],
};

export const facade: Lesson = {
  problem: 'Three things must happen when a guest leaves a hotel: the bill is closed, the key card is turned off, and cleaning is requested. The reception screen had these steps first. Then the mobile app wrote them again for itself and forgot the card. The card of a guest who checked out with the app still opens the room.',
  idea: [
    'The steps move into a single class, Hotel in this case. The reception and the mobile app only say checkOut(room).',
    'When a new step arrives, such as turning off the parking card, it is written in one place and every screen gets it.',
    'A facade does not forbid the classes behind it. The screen of the cleaning team can use Cleaning directly. The facade only makes the most common path easy.',
    'Do not confuse it with Adapter. An adapter makes an existing interface fit another one. A facade puts a new, simpler interface in front of many parts.',
  ],
  bad: 'The check-out steps are written separately in two screens. One forgot to turn off the card.',
  good: 'The steps are only in Hotel. Both screens call the same method.',
  avoidWhen: [
    'There is a single class behind it. The facade is then an empty layer that only passes calls on.',
    'Every new job is added to the facade. After a while it becomes a God Object. A few small facades, one per subject, are better.',
    'Every caller really needs different steps. A single front door then fills up with option parameters.',
  ],
  quiz: [
    { question: 'The step “turn off the parking card” is added to check-out. What do you change in the improved code?', options: ['The reception and the mobile app', 'Only Hotel', 'The Bill class'], answer: 1, why: 'The steps are written only in Hotel. The screens keep calling the same method.' },
    { question: 'The screen of the cleaning team calls Cleaning directly. Is that wrong?', options: ['Yes, everything must go through the facade', 'Yes, Cleaning must be hidden', 'No, a facade is a convenience, not a ban'], answer: 2, why: 'A facade simplifies the common path. Whoever needs a single part can use it directly.' },
    { question: 'What is the difference between Facade and Adapter?', options: ['Facade gives many parts a simple entrance, Adapter makes one interface fit another', 'Facade is only for the web', 'There is no difference'], answer: 0, why: 'Adapter solves a mismatch, Facade hides complexity.' },
  ],
  further: [{ label: 'Refactoring Guru: Facade', url: 'https://refactoring.guru/design-patterns/facade' }],
};

export const proxy: Lesson = {
  problem: 'Your email app lists attachments. Each one is downloaded from the server when its object is created. The user only wanted to look at plan.pdf, but the 900 MB film was downloaded too and used up their mobile data.',
  idea: [
    'The email receives a LazyFile instead of the file itself. LazyFile knows the name of the file, leaves the download to the first open() call and keeps the downloaded file.',
    'The email does not see the difference, because both fulfill the Attachment interface. That is why a proxy can be added later.',
    'A proxy can do more than delay. Some check permissions, some keep results in a cache, some talk to a remote service.',
    'It looks a lot like Decorator; both wrap with the same interface. A decorator adds behavior, and outside code picks and stacks it. A proxy controls access to the real object and often creates it itself.',
  ],
  bad: 'An attachment is downloaded the moment its object is created. Just showing the list downloads every file.',
  good: 'The proxy only knows the name. The file is downloaded once, when it is first opened.',
  avoidWhen: [
    'The real object is cheap to create and always used. The proxy is just an extra layer.',
    'It matters when the delay happens. The download now starts on opening, so that is where the user waits and where errors appear.',
    'Several threads can open the file at once. The check in the example is not enough; use the safe tool of your language.',
  ],
  quiz: [
    { question: 'Why does the email code not notice that it uses LazyFile?', options: ['Because LazyFile is faster', 'Because LazyFile is a copy of ServerFile', 'Because both fulfill the same interface'], answer: 2, why: 'Mail only knows Attachment. It cannot tell whether the real file or a proxy is behind it.' },
    { question: 'plan.pdf is opened twice. How many times is it downloaded in the improved code?', options: ['Once', 'Twice', 'Never'], answer: 0, why: 'LazyFile keeps the file it downloaded the first time and uses it again.' },
    { question: 'Which one is a proxy?', options: ['A class that adds a frame to a photo', 'A class with the same interface that checks the user’s permission before showing a report', 'A class that converts miles to kilometers'], answer: 1, why: 'It controls access. Adding a frame is Decorator, converting units is Adapter.' },
  ],
  further: [{ label: 'Refactoring Guru: Proxy', url: 'https://refactoring.guru/design-patterns/proxy' }],
};

export const bridge: Lesson = {
  problem: 'The app has two kinds of message and three channels. Every combination was written as its own class: AlarmSms, AlarmEmail, AlarmApp, ReminderSms, ReminderEmail. The sixth was forgotten. A user who wanted their reminder as an app notification got nothing.',
  idea: [
    'There are two independent questions here: what is being said, and how is it sent? Put both in one class and the numbers multiply; keep them apart and they add up.',
    'A message carries its channel inside. A new channel does not touch the messages, and a new kind of message does not touch the channels.',
    'It resembles Strategy, since both hold an object inside. In Strategy, the rule for a single job changes. In Bridge, both sides vary on their own.',
  ],
  bad: 'There is a separate class for every kind and channel. One of the six combinations was forgotten, and nobody noticed.',
  good: 'Kinds and channels are separate. Two kinds and three channels give all six combinations for free.',
  avoidWhen: [
    'Only one side varies. With a single kind of message, being able to swap the channel is enough.',
    'The two sides are tightly bound. If every combination needs special behavior, separating them gains nothing.',
  ],
  quiz: [
    { question: 'There are 4 kinds of message and 5 channels. How many classes do you write with Bridge?', options: ['20', '9', '5'], answer: 1, why: 'Four kinds plus five channels. A class for every combination would make 20. Shared interfaces are not counted.' },
    { question: 'The app gets a WhatsApp channel. What changes with Bridge?', options: ['Every kind of message gets a WhatsApp class', 'The messages are edited to know WhatsApp', 'Only a new channel class is added'], answer: 2, why: 'Messages only know deliver() of the channel. To them, the new one is like all the others.' },
    { question: 'Which is a good sign that Bridge fits?', options: ['Class names that combine two independent traits: PdfSalesReport, HtmlSalesReport, PdfStockReport', 'A class that is very long', 'The interface of another library does not fit'], answer: 0, why: 'The format and the subject of the report vary separately. For an interface that does not fit, use Adapter.' },
  ],
  further: [{ label: 'Refactoring Guru: Bridge', url: 'https://refactoring.guru/design-patterns/bridge' }],
};

export const flyweight: Lesson = {
  problem: 'The same cat sticker was sent 1000 times in a group chat. Every message loads the 2 MB image again for itself. That makes 2 GB, and the phone shuts the app down.',
  idea: [
    'Split what an object holds in two: what is the same for everyone and what belongs only to it. Here the image is shared and the sender is not.',
    'The shared part is created once and kept in a pool. Messages do not hold the image itself, only where it is.',
    'The shared part must never change. If someone changes the image, every message that uses it changes too.',
  ],
  bad: 'Every sticker loads its own image. 1000 pictures that look the same on screen also sit in memory 1000 times.',
  good: 'The image is loaded once and all stickers share it. Only the sender stays in the message.',
  avoidWhen: [
    'There are few objects. A pool for ten stickers only complicates the code.',
    'You have not measured memory. First make sure that repeated data really is the problem.',
  ],
  quiz: [
    { question: 'Which part of a sticker should not be shared?', options: ['Its image', 'The sender', 'The width of the image'], answer: 1, why: 'The sender is different in every message. The image and its size are always the same for one sticker.' },
    { question: 'Why must the shared object be immutable?', options: ['A change in one place shows up everywhere it is used', 'Immutable objects cannot be written to disk', 'The pool can only hold text'], answer: 0, why: 'Flip the cat in one message and the cat in all 1000 messages flips too.' },
    { question: 'What is the difference between Flyweight and Singleton?', options: ['There is none', 'Flyweight is faster', 'Singleton is one object; Flyweight has one shared object for each different value'], answer: 2, why: 'One image for the cat, one for the dog. The goal is not a single object but removing the repetition.' },
  ],
  further: [{ label: 'Refactoring Guru: Flyweight', url: 'https://refactoring.guru/design-patterns/flyweight' }],
};

export const chainOfResponsibility: Lesson = {
  problem: 'In a company, a team lead can approve expenses up to 1,000, a manager up to 20,000 and a director up to 100,000 lira. All limits sit in one function. The line for the manager has no upper limit, so the manager approved an expense of 50,000 and the director never saw it.',
  idea: [
    'Each person is a link in a chain and knows only two things: their own limit and who comes next.',
    'The request goes to the first link. A link either answers or passes it on. The sender does not know who will answer.',
    'Do not forget the end of the chain. It must be clear what happens when nobody answers. This example returns “nobody”.',
  ],
  bad: 'All limits and their order are in one function. The second condition catches everything, so the third is never reached.',
  good: 'Everyone checks only their own limit. An expense above it moves on to the next person by itself.',
  avoidWhen: [
    'You already know who should answer. Calling them directly is clearer.',
    'The links are few and never change. A correct three-line if chain is easier to read.',
  ],
  quiz: [
    { question: 'What does the manager in the chain know about the director?', options: ['Their limit', 'Their name and limit', 'Only that there is a next link'], answer: 2, why: 'That is why the manager’s code stays the same when a new link goes in between.' },
    { question: 'A regional manager comes between the manager and the director. What changes?', options: ['The place where the chain is built', 'The code of every link', 'The screen that sends the expense'], answer: 0, why: 'The new link is connected in between. The other links and the sender stay the same.' },
    { question: 'Which one works like this pattern?', options: ['Adding a frame and then a date to a photo', 'A support request goes to a bot, then to an agent if it is not solved, then to an expert', 'Telling all subscribers at the same time'], answer: 1, why: 'The request moves on until it finds someone who can answer. Adding a frame is Decorator, telling subscribers is Observer.' },
  ],
  further: [{ label: 'Refactoring Guru: Chain of Responsibility', url: 'https://refactoring.guru/design-patterns/chain-of-responsibility' }],
};

export const command: Lesson = {
  problem: 'A user deleted the milk from their shopping list by accident and pressed undo. Nothing happened. The undo code only knew the last item added; deleting came later, and this place was forgotten.',
  idea: [
    'Turn the action into an object. A Remove object remembers what it removed and from which position, so it can put it back.',
    'The history is a list of commands that were run. On undo, it takes the last one and calls undo(). It does not need to know what the command does.',
    'Once an action is an object, you can do more with it: queue it, run it later, log it. A button and a keyboard shortcut can use the same command.',
  ],
  bad: 'Undo lives in a separate place and only knows about adding. Every new action has to be remembered here too.',
  good: 'Every action carries its own undo. Adding a new action does not touch the history.',
  avoidWhen: [
    'You need no undo, queue or log. A plain method call is enough.',
    'The action cannot be taken back. undo() does not return an email that was already sent.',
  ],
  quiz: [
    { question: 'Why does the Remove command also remember the position?', options: ['To delete faster', 'To put the item back where it was', 'To keep the list in alphabetical order'], answer: 1, why: 'If it knew only the name, the milk would come back at the end of the list, not in its old place.' },
    { question: 'The app gets a “rename item” action. What do you do with Command?', options: ['Add a Rename class with run() and undo()', 'Add a condition to the History class', 'Put renaming in the Add class too'], answer: 0, why: 'History uses every command the same way. A new action is a new class.' },
    { question: 'What is the difference between Command and Strategy?', options: ['Command is only for buttons', 'Strategy can be undone, Command cannot', 'Strategy picks how a job is done; Command stores the job itself'], answer: 2, why: 'A command is stored, queued and undone. A strategy is a rule plugged into one and the same job.' },
  ],
  further: [{ label: 'Refactoring Guru: Command', url: 'https://refactoring.guru/design-patterns/command' }],
};

export const state: Lesson = {
  problem: 'An order was shipped. The customer pressed cancel, got 900 lira back, and the parcel still arrived. The order had three separate flags: paid, shipped and cancelled. The cancel code forgot to check shipped, so the order was on its way and cancelled at the same time.',
  idea: [
    'Three yes/no flags make eight combinations, but only a few make sense. With State, the order is in exactly one state at any moment, so a meaningless combination cannot exist.',
    'Each state is a class that knows what is possible in it. Shipped refuses to cancel; Paid gives the money back and moves to Cancelled.',
    'It resembles Strategy, since both hand the work to an object inside. A strategy is picked from outside. States move on to each other by themselves.',
  ],
  bad: 'The state is spread over three flags. Every method has to check all of them correctly; forget one and money is lost.',
  good: 'The order is in a single state. The Shipped state turns down the request to cancel.',
  avoidWhen: [
    'There are two or three states with nearly the same behavior. A single field and a short condition are enough.',
    'There are no moves between states. If a rule is simply picked, Strategy fits better.',
  ],
  quiz: [
    { question: 'What is the biggest gain of one state over three flags?', options: ['Less memory', 'Meaningless combinations, such as shipped and cancelled, cannot exist', 'Shorter method names'], answer: 1, why: 'Flags do not know about each other. With a single state, the contradiction cannot be written.' },
    { question: 'A “delivered” state is coming, and returns are possible in it. What do you do with State?', options: ['Add a delivered condition to every method', 'Add a new flag to Order', 'Write a Delivered class and let Shipped move to it'], answer: 2, why: 'The rules of the new state sit in one class. Only the state that leads to it changes.' },
    { question: 'What is the difference between State and Strategy?', options: ['In State, a state can move on to the next one by itself', 'Strategy is only used for payments', 'State is written with a single class'], answer: 0, why: 'Strategies do not know each other. States know which one comes next.' },
  ],
  further: [{ label: 'Refactoring Guru: State', url: 'https://refactoring.guru/design-patterns/state' }],
};

export const templateMethod: Lesson = {
  problem: 'To free up space, photos are copied to the cloud and then deleted from the phone. The version for the memory card checked that everything was copied before deleting. The cloud version forgot that step. The connection dropped, and 2 of 3 photos were lost.',
  idea: [
    'Both versions have the same steps: copy, check, delete. Only copying differs. The shared order is written once, in the parent class.',
    'The subclass fills in only copy(). It cannot forget the check, because it does not write that step.',
    'Factory Method is a special case of this: the step left to the subclass creates an object. Go and Rust have no class inheritance; there, the same idea is written with an interface or a trait.',
  ],
  bad: 'Every version wrote all the steps itself. The cloud version skipped the check and deleted the photos on the phone.',
  good: 'The order lives in one place. If the copy is incomplete, no version ever reaches the delete step.',
  avoidWhen: [
    'The versions need their steps in a different order. You will start adding flags to fit them into the shared flow.',
    'Many steps are left to the subclass. Passing in small parts, which is Strategy, is more comfortable.',
  ],
  quiz: [
    { question: 'Who decides the order of the steps in Template Method?', options: ['The parent class', 'The subclass', 'The code that calls the method'], answer: 0, why: 'The subclass only fills in the steps that were left open.' },
    { question: 'Backup to a USB stick is coming. What do you write?', options: ['All of the copy, check and delete steps', 'A USB condition in the parent class', 'A subclass that contains only copy()'], answer: 2, why: 'Checking and deleting come ready from the parent class.' },
    { question: 'What would you use for the same job without inheritance?', options: ['Singleton', 'An object passed in for the step that varies, which is Strategy', 'Prototype'], answer: 1, why: 'The Go sample does exactly this: the order is in a function and the copier comes from outside.' },
  ],
  further: [{ label: 'Refactoring Guru: Template Method', url: 'https://refactoring.guru/design-patterns/template-method' }],
};

export const memento: Lesson = {
  problem: 'A player saved the game on level 7 with 350 coins. After loading, the level was right but the coins were 0. The save menu copied the fields of the game one by one. Coins were added to the game later, and nobody remembered to add them to the menu.',
  idea: [
    'The game itself knows best what has to be saved. It makes the save, and it loads it back.',
    'A save is a closed box. The menu keeps it, lines it up and hands it back, but never looks inside. The menu stays the same even when the inside of the game changes.',
    'A save must keep the state of the moment it was made. If it holds a list that changes later, store a copy of the list, not the list itself.',
  ],
  bad: 'The save menu knows the inside of the game. When the game gets a new field, the menu silently saves too little.',
  good: 'The game makes its own save. The menu only keeps the saves.',
  avoidWhen: [
    'The state is very large and saved often. A full copy every time fills up memory.',
    'It is easy to reverse what was done. Then Command is lighter.',
  ],
  quiz: [
    { question: 'Should the save menu know what is inside a save?', options: ['Yes, or it could not keep it', 'No, it only keeps it and hands it back', 'Only the level number'], answer: 1, why: 'If it knew the inside, every new field of the game would change the menu too.' },
    { question: 'The game gets a bag with a list of items. What should save() do?', options: ['Store a copy of the list', 'Put the same list in the save', 'Ask the menu for the list'], answer: 0, why: 'If the list is shared, items picked up after saving also end up in the old save.' },
    { question: 'Which one is easier with Command than with Memento?', options: ['Returning the game to the start of a level', 'Restoring all settings', 'Putting back a single item deleted from a list'], answer: 2, why: 'There is no need to store the whole list for one item; reversing the action is enough.' },
  ],
  further: [{ label: 'Refactoring Guru: Memento', url: 'https://refactoring.guru/design-patterns/memento' }],
};

export const mediator: Lesson = {
  problem: 'The wiring of a house can take 3500 watts. Before starting, the kettle checked that the oven was off. Then a washing machine arrived, and the kettle did not know it. Both ran together and the fuse blew.',
  idea: [
    'If every device knows the others, connections grow fast: 3 pairs for 3 devices, 45 pairs for 10. Each newcomer has to be introduced to all of them.',
    'A mediator steps in between. A device only asks the panel: “May I start?” The panel knows the total and decides.',
    'Unlike Observer, it makes decisions. Observer announces what happened and does not care who does what. A mediator arranges who does what.',
  ],
  bad: 'The devices know each other one by one. Nobody told the kettle about the washing machine that came later.',
  good: 'The devices know only the panel. The panel adds up the power and makes the kettle wait.',
  avoidWhen: [
    'Only two objects talk. A third in between just makes it longer.',
    'Every rule piles up in one mediator. It turns into a God Object over time and needs to be split by subject.',
  ],
  quiz: [
    { question: 'An air conditioner arrives. Which devices need new code with Mediator?', options: ['All of them', 'Only the kettle', 'None'], answer: 2, why: 'The air conditioner asks the panel too. The other devices do not even know it exists.' },
    { question: 'What is the best known danger of a mediator?', options: ['It collects every rule and becomes a God Object', 'It works with one device only', 'The devices have to know each other'], answer: 0, why: 'Since decisions gather in one place, that place swells easily.' },
    { question: 'Which one works like a mediator?', options: ['A newspaper sent to its subscribers', 'Planes talk to the tower, not to each other, and get their turn to land', 'Copying a document'], answer: 1, why: 'The tower sets the order and the planes do not know each other. The newspaper is like Observer, the copy like Prototype.' },
  ],
  further: [{ label: 'Refactoring Guru: Mediator', url: 'https://refactoring.guru/design-patterns/mediator' }],
};

export const iterator: Lesson = {
  problem: 'A birthday invitation was meant for everyone in the contacts. The contacts were kept in pages, and whoever wrote the invitation did not know that. The code only went through the first page. 3 of 5 people got no invitation.',
  idea: [
    'Inside, a collection may be pages, a tree or a plain list. The code that walks through it should not know; it should only say “next”.',
    'The walking object remembers where it is: which page, which person? When a page ends, it moves on to the next one by itself.',
    'Most languages have it built in: a for loop already uses an iterator. Teach it to your own collection, and everyone can walk through it like a plain list.',
  ],
  bad: 'The code that walks has to know about pages. It only visits the first one and gives no error.',
  good: 'The contacts walk through themselves. The invitation code does not know about pages and reaches everyone.',
  avoidWhen: [
    'You already have a plain list. The loop of the language is enough; do not write a separate class.',
    'The collection will change while you walk through it. Take a copy first or postpone the changes.',
  ],
  quiz: [
    { question: 'Who should know which page we are on?', options: ['The code that sends the invitation', 'The iterator', 'The person invited'], answer: 1, why: 'The current position is a detail of walking. If it sits outside, every loop writes it again.' },
    { question: 'The contacts are now kept by letter instead of by page. What changes in the invitation code if there is an iterator?', options: ['Nothing', 'The inside of the loop', 'The number of letters is added'], answer: 0, why: 'The invitation code only asks for the next person. The inner layout is the job of the iterator.' },
    { question: 'What else is an iterator good for?', options: ['It encrypts the contacts', 'It shortens the list', 'It can move on as needed, without loading all pages first'], answer: 2, why: 'The next page can be fetched when the next person is asked for. If you find what you want on the first page, the rest is never loaded.' },
  ],
  further: [{ label: 'Refactoring Guru: Iterator', url: 'https://refactoring.guru/design-patterns/iterator' }],
};

export const visitor: Lesson = {
  problem: 'A recipe app shows recipes on the screen and reads them aloud. Allergy warnings were added later. They were added to the screen, but reading aloud was forgotten. There was no error; the warning was silently skipped. Someone cooking by ear never heard about the peanuts.',
  idea: [
    'The kinds of part are step, timer and warning. The jobs are showing and reading. Every job must say what it does with every kind.',
    'A visitor is a job, with one method for each kind. When a kind is added, the interface gets a new method, and a job without it does not compile.',
    'That is also the price: a new job is easy, but a new kind opens up all the jobs. In Rust, enum and match give the same guarantee with less code; in C++, variant does.',
  ],
  bad: 'Every job tells the kinds apart by itself. When a kind it does not know comes along, it silently skips it.',
  good: 'Reader has to say something for every kind. The allergy warning cannot be skipped.',
  avoidWhen: [
    'The kinds change often. Each new kind changes every visitor.',
    'There is only one job. Writing the method in the parts themselves is simpler.',
  ],
  quiz: [
    { question: 'Turning a recipe into a printable file is coming. What do you write with Visitor?', options: ['A method in each of Step, Timer and Allergy', 'A single new visitor class', 'A new kind of part'], answer: 1, why: 'A new job is a new visitor. The part classes are not touched.' },
    { question: 'Recipes get a “video” part. What happens?', options: ['Nothing changes', 'Only Printer changes', 'Every visitor needs a method for video'], answer: 2, why: 'That is the price of the pattern, but also its guarantee: nobody can forget the video.' },
    { question: 'What does accept() do?', options: ['The part calls the visitor method that fits its own kind', 'It checks whether the visitor has permission', 'It removes the part from the list'], answer: 0, why: 'The part knows its own kind, so no type checks are needed outside.' },
  ],
  further: [{ label: 'Refactoring Guru: Visitor', url: 'https://refactoring.guru/design-patterns/visitor' }],
};

export const interpreter: Lesson = {
  problem: 'A photo app can search by tag: “cat and sofa” finds photos with both. A user typed “cat and not dog” and got nothing. The code only split the text at “and”, so it looked for a tag named “not dog”.',
  idea: [
    'If you have a small language, make each of its rules an object: Tag, Not, And. All of them answer the same question: does this photo match?',
    'Rules nest. You can put a Tag in a Not and a Not in an And. The structure is the same as Composite.',
    'Turning text into rules is a separate job called parsing. The pattern is not about that; it describes how the rules work.',
  ],
  bad: 'The search language is squeezed into splitting text. When a new word comes along, it is taken for a tag.',
  good: 'Each rule has its own class. When “not” comes, the Not rule says the opposite of what is inside it.',
  avoidWhen: [
    'The language is growing. If you need brackets, precedence and functions, use a ready-made parser.',
    'The options are known. A few checkboxes are easier than a language to type.',
  ],
  quiz: [
    { question: 'What does “cat and not dog” turn into?', options: ['And(Tag(cat), Not(Tag(dog)))', 'Not(And(Tag(cat), Tag(dog)))', 'Tag(cat and not dog)'], answer: 0, why: '“not” applies only to dog. The second one would return every photo that does not have both a cat and a dog.' },
    { question: 'The language gets “or”. What changes in the rules?', options: ['The Tag, Not and And classes', 'Nothing, it works by itself', 'A new Or class is added; the existing rules stay the same'], answer: 2, why: 'Or answers matches() too. The part that turns text into rules also has to learn the word “or”.' },
    { question: 'Whose structure does Interpreter use?', options: ['Singleton', 'Composite', 'Adapter'], answer: 1, why: 'Rules carry other rules inside, and all of them fulfill the same interface.' },
  ],
  further: [{ label: 'Refactoring Guru: full catalog (it does not cover Interpreter)', url: 'https://refactoring.guru/design-patterns/catalog' }],
};

export const spaghettiCode: Lesson = {
  problem: 'A cinema ticket costs 100 lira. Members get 20 off and a coupon takes 10 off. A member with a coupon should have paid 70 but paid 90. The member discount was stuck inside the “no coupon” branch, and among six nested conditions nobody saw it.',
  idea: [
    'The name comes from tangled pasta: pull one end and you cannot tell where it comes out. It does not happen in a day; it grows by squeezing in one more if with every request.',
    'The real problem is independent rules written inside each other. The member discount did not depend on the coupon, but the code placed it underneath.',
    'To untangle it, first pin down today’s behavior with tests. Then move each rule to its own named function. Handling the unwanted cases first and returning early also reduces nesting.',
  ],
  bad: 'Three independent rules are tangled together. A member with a coupon never reaches the member line.',
  good: 'Every rule has its own function. The total reads in a single line.',
  avoidWhen: [
    'A long but straight function is not spaghetti. If it reads from top to bottom, you do not have to split it.',
    'Do not spend time tidying a script that will run once and be thrown away.',
  ],
  quiz: [
    { question: 'What is the clearest sign of spaghetti code?', options: ['Many comments in the file', 'Independent rules written inside each other', 'A function longer than five lines'], answer: 1, why: 'If you have to follow the others to understand one rule, the code is tangled.' },
    { question: 'Where do you start fixing such a function?', options: ['By pinning down today’s behavior with tests', 'By deleting it all and starting over', 'By shortening the variable names'], answer: 0, why: 'Without tests, you cannot see what you break while fixing.' },
    { question: 'What do you gain by moving rules to separate functions?', options: ['The program always gets faster', 'There are certainly fewer lines', 'Every rule can be read and tested on its own'], answer: 2, why: 'You can try the member discount without thinking about the coupon.' },
  ],
  further: [
    { label: 'Refactoring Guru: Long Method', url: 'https://refactoring.guru/smells/long-method' },
    { label: 'Refactoring Guru: Replace Nested Conditional with Guard Clauses', url: 'https://refactoring.guru/replace-nested-conditional-with-guard-clauses' },
  ],
};

export const goldenHammer: Lesson = {
  problem: 'The team was very good at checking text with regex, so it checked appointment dates with regex too. A regex looks at the shape of the text; it knows nothing about the calendar. 31.02.2026 had the right shape, and the appointment was saved on a day that does not exist.',
  idea: [
    'If the only tool you have is a hammer, everything looks like a nail. The tool you know best is not the tool for every problem.',
    'People usually fall into this trap after a success: the same database, the same framework, the same pattern is applied everywhere. That includes the patterns in this app.',
    'Look at the problem, not the tool. Ask: “Is there something that already knows this job?” Dates are known by the date type of the language.',
  ],
  bad: 'A date is checked as if it were text. The shape is right, so February 31 gets through.',
  good: 'The date is checked by code that knows the calendar. A day that does not exist is rejected.',
  avoidWhen: [
    'The tool you know really solves the job. Switching just to try something new is a trap of its own.',
    'The difference does not matter. In a small internal tool, the way the team knows may be enough.',
  ],
  quiz: [
    { question: 'Why was regex not enough here?', options: ['Because it is slow', 'Because it was written wrong', 'It checks the shape and does not know the calendar'], answer: 2, why: 'How many days a month has is not about the shape of the text.' },
    { question: 'Which one is a golden hammer?', options: ['Building a Factory, a Strategy and an Observer for a three-line sum', 'Using the sort function of the language to sort a list', 'Using a date library for dates'], answer: 0, why: 'Newly learned patterns can turn into a hammer too. The problem comes first, then the pattern.' },
    { question: 'How do you avoid this trap?', options: ['By using a new language in every project', 'By writing down the problem and at least one other option before picking a tool', 'By never using ready-made tools'], answer: 1, why: 'Writing down a second option makes you choose by comparing, not by habit.' },
  ],
  further: [{ label: 'Refactoring Guru: Criticism of Patterns', url: 'https://refactoring.guru/design-patterns/criticism' }],
};

export const lavaFlow: Lesson = {
  problem: 'The code had a line saying “left over from 2019, do not touch”. Nobody was left who knew what it did, and nobody dared to delete it. A customer found the old PARTY19 coupon online and shopped at half price from a campaign that ended years ago.',
  idea: [
    'Lava is hot while it flows, then it hardens into rock. Trial code written in a hurry hardens in a project the same way. In time, nobody knows why it is there.',
    'Dead code looks harmless, but it gets read, compiled and carried along, and sometimes, as here, it still runs.',
    'Deleting is not final; the old version stays in git. If you are not sure, first measure whether it is used, then remove it in a small PR.',
  ],
  bad: 'The old campaign code was kept out of fear. The coupon still works.',
  good: 'Only today’s coupons are here, each with an end date. The old one is in the git history.',
  avoidWhen: [
    'Code that looks odd is not always dead. It may be a report that runs once a year, so measure first.',
    'It has a comment or a test that explains why it is there. That code is documented, not hardened.',
  ],
  quiz: [
    { question: 'What do you do with old code that is commented out?', options: ['Delete it and find it in git if needed', 'Leave it in case it is needed', 'Move it to another file'], answer: 0, why: 'Code in comments is not tested and ages quickly. Keeping history is the job of git.' },
    { question: 'You found a function and are not sure whether it is used. First step?', options: ['Delete it right away', 'Write “do not touch” above it', 'Look for its callers and, if needed, log its use and watch'], answer: 2, why: 'Decide with information. A “do not touch” note only adds another layer of lava.' },
    { question: 'What keeps a new campaign code from turning into lava?', options: ['A long name', 'Giving it an end date and deleting it that day', 'Writing it in a separate class'], answer: 1, why: 'If it is clear from the start when temporary code goes away, it is not forgotten.' },
  ],
  further: [{ label: 'Refactoring Guru: Dead Code', url: 'https://refactoring.guru/smells/dead-code' }],
};

export const copyPasteProgramming: Lesson = {
  problem: 'Shipping was free from 500 lira, and the calculation had been copied to two pages. The limit rose to 750, but only the cart page was changed. For a cart of 600 lira, the cart said “shipping 40 lira” and the payment page charged nothing.',
  idea: [
    'Copying is fast at that moment. You pay on the first change: you must find every copy, and none of them tells you about the others.',
    'What is really copied is knowledge, not lines. “From how much is shipping free?” should have one answer in one place.',
    'Not all similar code is duplication. If two lines are the same today but change for different reasons, merging them locks them together.',
  ],
  bad: 'The same rule is written on two pages. One changed, the other stayed at the old limit.',
  good: 'The rule is in one function. When the limit changes, both pages change at once.',
  avoidWhen: [
    'Two pieces of code are alike only by chance. Keep rules apart if different people ask for their changes.',
    'It is not clear yet what the shared part would be. Waiting for the third repeat often shows a better solution.',
  ],
  quiz: [
    { question: 'When does the real cost of copied code show up?', options: ['When the rule changes', 'While writing it', 'While the program starts'], answer: 0, why: 'One copy is forgotten and two places in the app give different answers.' },
    { question: 'Which should you not merge?', options: ['Two copies of the same shipping rule', 'Three copies of the same tax calculation', 'An age limit and a screen margin that both happen to be 18 today'], answer: 2, why: 'The numbers are the same but the meanings differ. Changing one would break the other.' },
    { question: 'What do you do before merging copies?', options: ['Delete them all', 'Compare them to see whether they differ', 'Keep only the longest one'], answer: 1, why: 'Copies drift apart over time. A small difference may be intended, or it may be a bug.' },
  ],
  further: [{ label: 'Refactoring Guru: Duplicate Code', url: 'https://refactoring.guru/smells/duplicate-code' }],
};

export const singletonAddiction: Lesson = {
  problem: 'The app had a single “current user” that everything could reach. Ada wrote a message to the work group. While it was uploading, Deniz logged in on the same computer. The message looked up the user at the moment of sending and went out under Deniz’s name.',
  idea: [
    'A singleton can be reached from anywhere, so it feels easier than passing a parameter. One is not enough; then comes the second and the tenth.',
    'The harm is the hidden dependency. Looking at send(text), you cannot tell that it depends on the user. Any other place can change the value, too.',
    'The cure is ordinary: take what you need through the constructor or a parameter. Creating the object once at the start and passing it along also keeps it single.',
  ],
  bad: 'The message secretly reads the user from a shared place. When the user changes meanwhile, it goes out under the wrong name.',
  good: 'The chat knows from the start whose it is. Somebody else logging in does not affect it.',
  avoidWhen: [
    'A value that truly never changes can be read from anywhere. Passing pi around as a parameter is pointless.',
    'For work that does not affect the result of the program, such as logging, most teams accept a shared object.',
  ],
  quiz: [
    { question: 'What is the greatest harm of a changing object that is reachable from everywhere?', options: ['It takes up memory', 'You cannot see what a function depends on', 'Its name is long'], answer: 1, why: 'A dependency missing from the signature surprises the reader and blocks the tester.' },
    { question: 'What fixes the message bug most reliably?', options: ['Waiting a little before sending', 'Adding a second field to Session', 'Giving the user to Chat from the start'], answer: 2, why: 'The owner of the message is known when it is created. There is no need to look at a shared place later.' },
    { question: 'You want a single database connection. Do you need a Singleton?', options: ['No, I create it once at the start and pass it to those who need it', 'Yes, there is no other way', 'Yes, a connection must always be visible everywhere'], answer: 0, why: 'Being single and being reachable from everywhere are different things. You only need the first.' },
  ],
  further: [{ label: 'Refactoring Guru: Singleton', url: 'https://refactoring.guru/design-patterns/singleton' }],
};

export const prematureOptimization: Lesson = {
  problem: 'Someone thought adding up the balance every time would be slow and stored the result. Nobody had measured it, and the account had only a few entries. Clearing the stored result when new money came in was forgotten. 500 lira arrived, but the screen still said 1,000.',
  idea: [
    'Speed is not free. Every stored result is a second truth that has to be kept up to date.',
    'Guesses are often wrong. A program usually spends its time in a small place you do not expect. Measure first, find the slowest part and change only that.',
    'Simple code can be made fast later. Making complicated code simple later is much harder.',
  ],
  bad: 'A cache was added for a slowness nobody measured. When it goes stale, the balance is wrong.',
  good: 'The balance is worked out from the entries every time. For a few entries, nobody notices, and it is always right.',
  avoidWhen: [
    'You measured it and saw that it is slow. Then making it faster is not premature.',
    'Big decisions known from the start. Not asking for millions of records one by one is good design, not premature optimization.',
  ],
  quiz: [
    { question: 'You think a page is slow. First step?', options: ['Add a cache everywhere', 'Switch to a faster language', 'Measure where the time goes'], answer: 2, why: 'A place sped up without measuring is usually not the cause.' },
    { question: 'Why is a cache risky?', options: ['It may keep showing the old result after the real data changes', 'It stops the program from starting', 'It only works with numbers'], answer: 0, why: 'The same information now lives in two places, and keeping them equal is your job.' },
    { question: 'Which one is not premature optimization?', options: ['Writing a special sort for a list of three', 'Adding an index to a query measured at 4 seconds', 'Storing the balance because it may be needed'], answer: 1, why: 'The slowness was measured and felt. You can also measure again to see that the change helped.' },
  ],
  further: [{ label: 'Refactoring Guru: Speculative Generality (a related topic)', url: 'https://refactoring.guru/smells/speculative-generality' }],
};

export const anemicDomainModel: Lesson = {
  problem: '11 people came to a yoga class for 10. The code that took bookings by phone checked whether the class was full. The web booking, written later, did not. YogaClass only held information and did not know its own rule.',
  idea: [
    'Anemic means short of blood. The class has data but no behavior, and all the rules are scattered over the services that use it.',
    'If the rule sits next to the data, it cannot be skipped. YogaClass does not expose its people, so book() is the only way in.',
    'There are still services: sending an email or writing to the database is their job. “Is the class full?” is a rule of the class itself.',
  ],
  bad: 'The class is only data. Every service has to remember the rule, and the web booking forgot.',
  good: 'The rule is inside the class. Whichever way they come, person 11 is not accepted.',
  avoidWhen: [
    'The data is only being carried. A record going from the screen to the server needs no behavior.',
    'The app has no rules. In a tool that only saves and shows, plain data is enough.',
  ],
  quiz: [
    { question: 'Why should the people list in YogaClass be private?', options: ['To make the list faster', 'So that nobody can skip the rule and add directly', 'To take up less memory'], answer: 1, why: 'If the list stays open, book() is only a suggestion.' },
    { question: 'What does not belong in YogaClass?', options: ['Whether the class is full', 'That the same person cannot book twice', 'Sending the confirmation email'], answer: 2, why: 'Sending email is not a rule of the class but work with the outside world.' },
    { question: 'What is the typical sign of an anemic model?', options: ['Classes with only getters and setters, and services full of rules', 'Very short class names', 'A class that uses an interface'], answer: 0, why: 'If the data is in one place and the rules that protect it are in others, one gets forgotten sooner or later.' },
  ],
  further: [{ label: 'Refactoring Guru: Data Class', url: 'https://refactoring.guru/smells/data-class' }],
};

export const magicNumbers: Lesson = {
  problem: 'The return period went from 14 days to 30. The code had several 14s without a name, and all of them were turned into 30 with find and replace. One was the delivery time, not the return period. Customers were told their orders would take 30 days.',
  idea: [
    'A bare 14 in the code does not say why it is 14. Whoever wrote it knows; whoever reads it six months later does not.',
    'Give the number a name that carries its meaning: RETURN_DAYS. The name should tell the purpose, not the value. FOURTEEN gains nothing.',
    'Two numbers with the same value are not the same thing. If the meanings differ, they need two names. The same goes for text: a status of “A3” in the code is a magic value too.',
  ],
  bad: 'Two numbers that looked the same had different meanings. When one changed, so did the other.',
  good: 'Every number has a name. The return period changes and the delivery time stays put.',
  avoidWhen: [
    'The meaning is clear from the context. Everybody knows 0 as the first item of a list and 100 in a percentage.',
    'Sample values in tests. There, seeing the number itself makes reading easier.',
  ],
  quiz: [
    { question: 'Which is the better name?', options: ['THIRTY = 30', 'RETURN_DAYS = 30', 'N = 30'], answer: 1, why: 'A name should tell the purpose. If the period becomes 45, the name THIRTY starts to lie.' },
    { question: 'If returns and delivery were both 14 days, would one constant be enough?', options: ['No, they mean different things and can change separately', 'Yes, it is the same number', 'Yes, the file gets shorter'], answer: 0, why: 'They are equal by chance today. One name would tie them together.' },
    { question: 'Which one is not a magic number?', options: ['if (status == 7)', 'wait(86400)', 'items[0]'], answer: 2, why: 'Everybody knows the first item of a list. 7 and 86400 need an explanation.' },
  ],
  further: [{ label: 'Refactoring Guru: Replace Magic Number with Symbolic Constant', url: 'https://refactoring.guru/replace-magic-number-with-symbolic-constant' }],
};

export const summaries: Record<string, string> = {
  srp: 'A module has a single reason to change.',
  ocp: 'Add new behavior without reopening working code.',
  lsp: 'A subtype keeps the promises of its supertype.',
  isp: 'Don’t depend on methods you don’t use.',
  dip: 'Separate business rules from technical details.',
  'factory-method': 'Leave creating an object to the subclasses of a shared flow.',
  'abstract-factory': 'Get objects that must fit together from a single place.',
  prototype: 'Let an object make its own copy.',
  composite: 'Use a single part and a group the same way.',
  facade: 'Give a job with many steps a single, simple entrance.',
  bridge: 'Split two things that vary separately and connect them.',
  flyweight: 'Share repeated data instead of storing it in every object.',
  'chain-of-responsibility': 'Pass a request along until someone can answer it.',
  command: 'Turn an action into an object that can be stored and undone.',
  state: 'Keep an object in one state that knows what can be done.',
  'template-method': 'Fix the order of the steps and leave the blanks to subclasses.',
  memento: 'Let an object make its own save, kept by others.',
  mediator: 'Manage how objects affect each other from one place.',
  iterator: 'Go through a collection without knowing how it is built.',
  visitor: 'Put a new job in its own class that covers every kind.',
  interpreter: 'Turn each rule of a small language into an object.',
  'spaghetti-code': 'Rules tangled together until nobody can follow them.',
  'golden-hammer': 'Using the one tool you know on every problem.',
  'lava-flow': 'Old code that stays because nobody dares to delete it.',
  'copy-paste-programming': 'Copying the same rule to several places.',
  'singleton-addiction': 'Putting everything in objects reachable from anywhere.',
  'premature-optimization': 'Making code faster before measuring it.',
  'anemic-domain-model': 'Classes that hold data but do not know their rules.',
  'magic-numbers': 'Numbers that do not say what they mean.',
  proxy: 'Control access to the real object with a stand-in.',
  builder: 'Create objects with many options in named steps.',
  singleton: 'Keep a single instance, and the price of doing so.',
  adapter: 'Translate an interface into the one you need.',
  decorator: 'Add behavior by wrapping, without changing the object.',
  strategy: 'Make rules interchangeable.',
  observer: 'Announce an event without knowing who listens.',
  'god-object': 'One class that knows and does everything.',
};
