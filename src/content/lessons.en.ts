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
    'Strategy puts rules that do the same job in different ways into separate parts and makes them interchangeable. The parking lot knows it has a tariff, not how the tariff is calculated.',
    'There are three roles: the shared contract (Tariff), the rules that fulfill it (hourly, daily) and the object that uses a rule (ParkingLot). Outside code decides which rule applies.',
    'Languages that can pass functions as values do not need separate classes. In the TypeScript, Python, Go and C++ examples a tariff is just a function. The pattern is the same, in a lighter form.',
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
    'Observer separates whoever publishes an event from those interested in it. The sensor only says “the temperature changed”. It does not know who is listening, how many there are, or what they will do.',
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
    'A God Object is a single object that knows and controls most of the system. It does not appear in a day. The decision “it’s already here, I’ll just add one more method” is repeated hundreds of times.',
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
  problem: 'You have a flow that imports files: split the text, drop the blanks, save. The flow never changes; only the class that splits the text depends on the format. Because that choice sits in the middle of the flow, every new format reopens working code.',
  idea: [
    'Factory Method keeps the shared flow in a superclass and leaves creating the object it needs to a separate method. Subclasses write only that method.',
    'The flow knows the Parser contract but not which Parser it gets. A new format means a new subclass.',
    'An ordinary function with a switch that returns objects is often called a “factory” too. It is useful, but it is not this pattern: here a subclass makes the choice, not a condition. Go has no inheritance, so the same job is done by passing in the function that creates the object.',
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
    'Builder creates an object in small, named steps. Required information is asked for first; the rest is written only when needed.',
    'Checks are gathered in the build step. An object that is incomplete or breaks the rules never exists, and a finished one does not change afterwards.',
    'Some languages do not need a separate class for this. Keyword arguments in Python, required and init in C#, an object parameter in TypeScript and functional options in Go are enough in most cases. The Java and C++ examples show the classic builder.',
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
    'If you really need the classic form, do not write lazy creation by hand. Use the safe tool of your language: an enum in Java, Lazy<T> in C#, sync.OnceValue in Go, a function-local static in C++.',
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
  problem: 'The routing library you use returns distances in miles and wants the stops as a list. Your application works in kilometers. The conversion is repeated in the fuel calculation, the travel time and the report; forget it in one place and the result is silently wrong.',
  idea: [
    'Adapter translates the interface of the class you have into the interface you need. The application sees a contract written in its own terms, and the adapter does the translation.',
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
  problem: 'Your price list first gained a cache, then logging. Each added a flag to the constructor and a few branches to the price method. Now retries and timing are requested, and the one line that finds the price is lost among code that has nothing to do with it.',
  idea: [
    'Decorator wraps an object in another object that fulfills the same contract. The wrapper leaves the work to the one inside and does its own job before or after.',
    'Because the contract stays the same, wrappers can be stacked and the caller sees no difference. The code that creates the object decides which features are on.',
    'Order changes the result. With logging on the outside every request is logged; with the cache on the outside only the ones missing from the cache are.',
    'Languages that can wrap functions do not need classes. Python’s @ syntax does exactly this.',
  ],
  bad: 'Three separate jobs in one method. Every new feature means a flag and more branches.',
  good: 'Each feature lives in its own wrapper. Attach the ones you want, in the order you want.',
  avoidWhen: [
    'The extra behavior is always needed and never changes. Writing it directly in the method is clearer.',
    'The wrappers have to know each other’s details. Then the separation is not real.',
    'Five or six layers would pile up. That makes debugging hard, so keep the number of layers small.',
  ],
  quiz: [
    { question: 'Why does it matter that a decorator fulfills the same contract as the object it wraps?', options: ['So the caller works the same with or without the wrapper', 'So it uses less memory', 'So nobody can write a subclass'], answer: 0, why: 'The shared contract is also what lets wrappers be stacked.' },
    { question: 'With LoggedPrices(CachedPrices(PriceList)), the same product is requested twice. How many log lines are written?', options: ['One, because the second comes from the cache', 'Two, because logging is outermost', 'None'], answer: 1, why: 'Every request meets the logger first. To log only real lookups, put logging inside the cache.' },
    { question: 'What is the main difference between Decorator and Adapter?', options: ['Decorator only exists in Python', 'There is no difference', 'Decorator keeps the interface and adds behavior, Adapter changes the interface'], answer: 2, why: 'Both wrap an object, but for different purposes.' },
  ],
  further: [{ label: 'Refactoring Guru: Decorator', url: 'https://refactoring.guru/design-patterns/decorator' }],
};

export const summaries: Record<string, string> = {
  srp: 'A module has a single reason to change.',
  ocp: 'Add new behavior without reopening working code.',
  lsp: 'A subtype keeps the promises of its supertype.',
  isp: 'Don’t depend on methods you don’t use.',
  dip: 'Separate business rules from technical details.',
  'factory-method': 'Leave creating an object to the subclasses of a shared flow.',
  builder: 'Create objects with many options in named steps.',
  singleton: 'Keep a single instance, and the price of doing so.',
  adapter: 'Translate an interface into the one you need.',
  decorator: 'Add behavior by wrapping, without changing the object.',
  strategy: 'Make rules interchangeable.',
  observer: 'Announce an event without knowing who listens.',
  'god-object': 'One class that knows and does everything.',
};
