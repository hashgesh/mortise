import type { Lesson } from './types';

export const srp: Lesson = {
  problem: 'Accounting wants to change the VAT rate, design is refreshing the invoice template, and infrastructure is moving files to the cloud. All three requests land in the same Invoice class. Whoever fixes the template can break the tax calculation without noticing.',
  idea: [
    'The Single Responsibility Principle asks that a module have only one reason to change. That reason is usually a person or a team: who would ask for this code to change?',
    'It does not mean “a class does one thing” or “a class has one method”. Invoice may have five methods. If all of them change because of accounting rules, it still has a single responsibility.',
    'A practical test: look at the last few changes. If unrelated requests keep opening the same file, it holds more than one responsibility.',
  ],
  bad: 'Accounting, presentation and storage share one class. Requests from three teams collide in the same file.',
  good: 'Each part changes at the request of one team. The tax calculation can be tested without a file system.',
  avoidWhen: [
    'The parts always change together. Splitting them spreads one change over four files.',
    'The code is small and short-lived. A one-off script does not need three classes.',
  ],
  quiz: [
    { question: 'What is the best reading of “single responsibility”?', options: ['The class has one public method', 'The class has one reason to change', 'The class stays under 100 lines'], answer: 1, why: 'The measure is the number of reasons for change, not the number of methods or lines.' },
    { question: 'Which is the strongest sign of an SRP violation?', options: ['The same file changes for both tax and template requests', 'The class has six methods', 'The class uses another class'], answer: 0, why: 'When unrelated requests meet in one file, one can break the other.' },
    { question: 'You have four small classes that are edited together in every change. What do you think?', options: ['SRP is applied perfectly', 'They should be split even further', 'The responsibility may be split too far, so I consider merging them'], answer: 2, why: 'Things that change together belong together. SRP is about gathering as much as separating.' },
  ],
  further: [{ label: 'Refactoring Guru: Divergent Change', url: 'https://refactoring.guru/smells/divergent-change' }],
};

export const ocp: Lesson = {
  problem: 'You have a shipping module that works well with three carriers. When the fourth arrives, you open the same function and add another branch. With the fifth, someone accidentally breaks the second carrier’s calculation. The bug is not in the new code but in code that had worked for months.',
  idea: [
    'The Open/Closed Principle asks that a module be open to extension and closed to modification. New behavior is added by writing new code where possible, while working, tested code stays as it is.',
    'You get there by finding the part that varies and putting it behind a contract (an interface). The main module knows the contract, not who fulfills it.',
    '“Closed” does not mean “never touched”. You still open code to fix bugs. It is closed against one kind of change you anticipated; here, that is “a new carrier”. The startup code that wires objects together also changes to register the new part, and that is normal.',
  ],
  bad: 'All carriers share the same code. Adding one means testing all of them again.',
  good: 'A new carrier is a new part that fulfills the shared contract. The shipping service does not change.',
  avoidWhen: [
    'The options really are fixed. For a state with two values, a plain if is easier to read.',
    'You do not know the direction of change yet. An abstraction built on the first example often abstracts the wrong thing; waiting for the second or third is cheap.',
    'New operations are added often, not new types. Then each operation changes every class, and one branching function may be better.',
  ],
  quiz: [
    { question: 'Which of these fits OCP best?', options: ['Adding an else if to ReportService for a new report format', 'Writing a new class for the format and registering it in the startup code', 'Copying ReportService into ReportService2'], answer: 1, why: 'The working service stays the same. The only existing place that changes is the code that wires the parts together.' },
    { question: 'You found a calculation bug in ShippingService. What do you do under OCP?', options: ['The class is closed, so I fix it in a subclass', 'I open the class and fix the bug', 'I compensate for the bug in the calling code'], answer: 1, why: 'The principle does not forbid bug fixes. It aims to reduce the need to open old code when adding new behavior.' },
    { question: 'You turned an if chain into a lookup table inside the same class ({ fast: ..., economy: ... }). What did you gain?', options: ['The class is now fully closed to new carriers', 'Nothing, the two are identical', 'Tidier code, but the class still changes for a new carrier'], answer: 2, why: 'The table is easier to read. To close the class, the contents of the table must come from outside.' },
    { question: 'When is it better to postpone an abstraction?', options: ['You have one notification channel and may never get a second', 'Three payment providers were added in the last three sprints', 'Other teams will write the plugins'], answer: 0, why: 'An abstraction built without evidence adds complexity and often sits in the wrong place.' },
  ],
  further: [
    { label: 'Refactoring Guru: Strategy', url: 'https://refactoring.guru/design-patterns/strategy' },
    { label: 'Refactoring Guru: Switch Statements', url: 'https://refactoring.guru/smells/switch-statements' },
    { label: 'Refactoring Guru: Replace Conditional with Polymorphism', url: 'https://refactoring.guru/replace-conditional-with-polymorphism' },
  ],
};

export const lsp: Lesson = {
  problem: 'Your backup code expects a Storage and has worked for months. One day it is given a ReadOnlyStorage. The compiler does not object, because the type fits. The code crashes in the middle of the night, at the moment it writes.',
  idea: [
    'The Liskov Substitution Principle asks that a subtype work wherever its supertype is expected. Calling code should not need to know which subtype it was handed.',
    'It is about the promise made, not the method signatures. A subtype cannot demand more, deliver less, or break the rules its supertype protects.',
    'The symptoms are familiar: methods that throw “not supported”, overrides left empty, and ifs in calling code that check for a subtype. They usually mean the hierarchy is wrong.',
  ],
  bad: 'The read-only store poses as a subtype of a writable store but cannot keep the promise to write.',
  good: 'Reading and writing are separate promises. Code that writes asks for Writable, so misuse is prevented up front.',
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
  problem: 'You are adding a lamp to your smart home app. The SmartDevice interface also requires temperature control and music playback, so you write empty methods and move on. Then someone adds a volume parameter to play, and the lamp class, which has nothing to do with music, no longer compiles.',
  idea: [
    'The Interface Segregation Principle asks that no code depend on methods it does not use. Prefer small contracts shaped by what the user of the code needs over one large contract.',
    'The boundary is set by the code that uses the interface, not by the class that implements it. If “evening mode” only needs an on switch, that is all it should ask for.',
    'It is a close relative of LSP. A bloated interface leads to empty or throwing methods, and those break LSP.',
  ],
  bad: 'The lamp carries two methods it will never use and is affected whenever they change.',
  good: 'Each device states only what it can do. A device with several abilities fulfills several contracts.',
  avoidWhen: [
    'The methods are always used together. Splitting inseparable parts such as read and close only adds clutter.',
    'You have started writing one interface per method. The goal is the contract that fits its user best, not the smallest one.',
  ],
  quiz: [
    { question: 'What best determines the boundary of an interface?', options: ['The needs of the code that uses it', 'All the methods of the implementing class', 'The number of classes in the project'], answer: 0, why: 'A contract describes what its user wants.' },
    { question: 'Which is a typical sign of an ISP violation?', options: ['A class implements two interfaces', 'Empty methods written just to satisfy an interface', 'An interface has three methods'], answer: 1, why: 'An empty method shows that the class was forced into a contract it does not want.' },
    { question: 'read and close are called together every time. Should you separate them?', options: ['Yes, an interface should have one method', 'Yes, SRP requires it', 'No, users need both'], answer: 2, why: 'If no user depends on a method it does not need, splitting brings no benefit.' },
  ],
  further: [],
};

export const dip: Lesson = {
  problem: 'You want to test order confirmation, but every test run sends a real email. When the company moves from email to text messages, you have to open OrderService even though the order rules have not changed at all.',
  idea: [
    'The Dependency Inversion Principle asks that business rules not depend on technical details; both should depend on an abstraction. Email, databases and file systems are details.',
    'What gets inverted is who owns the contract. The order module defines Notifier in its own terms, and the SMTP code conforms to it. The detail depends on the business rule, not the other way round.',
    'Dependency injection is not the principle itself but one way to apply it: an object receives what it needs instead of creating it. You do not need a framework for this; a constructor is enough.',
  ],
  bad: 'OrderService creates the SMTP class itself. It cannot be tested without a real mail server.',
  good: 'The order rule only says “notify the customer”. Tests pass in a fake, production passes in SMTP.',
  avoidWhen: [
    'The dependency is stable. Abstracting the standard library’s string or list classes gains nothing.',
    'The interface is an exact copy of a single class, with no need for testing or change. Then it only makes the code harder to read.',
  ],
  quiz: [
    { question: 'Where does the Notifier interface belong?', options: ['Next to the SMTP library', 'Next to the order module that uses it', 'In a shared package that holds all interfaces'], answer: 1, why: 'The business rule owns the contract. That is exactly the dependency being inverted.' },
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

export const abstractFactory: Lesson = {
  problem: 'Reports are produced as HTML or Markdown. The code that writes the heading asks for the format, and so does the code that writes the list. When a third format was added, you forgot to update one of them: an HTML list appeared under a Markdown heading, and nothing reported an error.',
  idea: [
    'Abstract Factory provides objects that must fit together from a single place. The format is decided once, when the factory is chosen; the heading and the list can no longer come from different formats.',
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
    'Prototype gives the job of copying to the object itself. Code that wants a copy only calls copy(); it needs to know neither the type of the object nor its private fields.',
    'The real decision is how deep the copy goes. In a shallow copy, both objects share the same list; in a deep copy, each has its own. Make that decision deliberately for every part that can change later.',
    'Languages offer ready-made tools, but they do not all do the same thing. In Python, deepcopy copies deeply. In C#, with is shallow, and so is struct assignment in Go. In TypeScript, structuredClone does not carry over class methods. In Java, prefer your own copy() method or a copy constructor to Cloneable.',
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

export const summaries: Record<string, string> = {
  srp: 'A module has a single reason to change.',
  ocp: 'Add new behavior without reopening working code.',
  lsp: 'A subtype keeps the promises of its supertype.',
  isp: 'Don’t depend on methods you don’t use.',
  dip: 'Separate business rules from technical details.',
  'factory-method': 'Leave creating an object to the subclasses of a shared flow.',
  'abstract-factory': 'Get objects that must fit together from a single place.',
  prototype: 'Let an object make its own copy.',
  builder: 'Create objects with many options in named steps.',
  singleton: 'Keep a single instance, and the price of doing so.',
  adapter: 'Translate an interface into the one you need.',
  decorator: 'Add behavior by wrapping, without changing the object.',
  strategy: 'Make rules interchangeable.',
  observer: 'Announce an event without knowing who listens.',
  'god-object': 'One class that knows and does everything.',
};
