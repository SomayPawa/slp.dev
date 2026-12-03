// Blog Posts - Technical Articles

const blogs = [
  {
    id: 1,
    title: "Building a URL Shortener with Spring Boot and Base62",
    slug: "spring-boot-url-shortener-base62",
    excerpt:
      "In this era of social media and character limits, long, bulky URLs are a nightmare. Whether it’s a deep link to a photo that Google or other platforms struggle to process, or just a messy tracking link, we need a way to make them cleaner.",
    featured: false,
    difficulty: "Medium",
    tags: [
      "Spring Boot",
      "Java",
      "System Design",
      "Base62 Encoding",
      "Backend",
    ],
    author: "SomayCoder880",
    date: "2026-02-15",
    readTime: 10,
    likes: 0,
    content: `
# Building a URL Shortener with Spring Boot and Base62

## What is a URL Shortener?

The URL shortener is a service that takes a long URL Example of leetcode website (https://www.google.com/search?q=linkedin&sca_esv=9459100d7edd2511&sxsrf=ANbL-n7WJoW9Wq9jZt7H29qYZJ39C8SaHg%3A1771073639566) and turns it into a much shorter version Example (https://somay/Dfgb12Ak). When a user hits the short URL, the system identifies the unique code and redirects them back to the original destination.

## Why do we need one?

1. Space Management: Large URLs for photos or cloud storage often exceed text limits
2. Aesthetics: Short URLs look cleaner in LinkedIn posts or emails
3. Tracking: It's easier to count clicks and analyze traffic on a shortened link
4. Compatibility: Some platforms have trouble rendering extremely long URLs with complex query parameters

## The Logic: Base62 Encoding

To create a unique short code, we use the Base62 Algorithm.
Why Base62? It uses a combination of:
- \`0-9\` (10 characters)
- \`a-z\` (26 characters)
- \`A-Z\` (26 characters)

Total = 62 characters
By converting a Database ID (Long) into a Base62 string, we can represent billions of URLs using only 5 or 6 characters.

## Step-by-Step Implementation

1. User Request: The user sends a long URL via a POST request
2. Database Storage: We save the URL in the database to generate a unique auto-incrementing ID
3. Encoding: We take that ID and pass it through our Base62Encoder
4. Final Save: We update the record with the generated shortCode
5. Response: The user receives the shortened URL

## The Core Components (Code)

The Algorithm: Base62Encoder

This component is responsible for turning our database numeric IDs into short, alphanumeric strings.

\`\`\`java
package com.example.url.project.util;

import org.springframework.stereotype.Component;

@Component
public class Base62Encoder {
    private static final String ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    private final Long BASE = 62L;

    public String ShortCodeById(Long id) {
        if (id == 0) return String.valueOf(ALPHABET.charAt(0));

        StringBuilder sb = new StringBuilder();
        while (id > 0) {
            int pos = (int) (id % BASE);
            sb.append(ALPHABET.charAt(pos));
            id = id / BASE;
        }
        return sb.reverse().toString();
    }
}
\`\`\`

The Service Layer: Managing the Flow

This is where the business logic lives. We check if the URL already exists; if not, we save it and encode it.

\`\`\`java
@Service
public class UrlServiceImp implements UrlService {
    private static final String BASE_URL = "https://somay/";
    private final UrlRepository urlRepository;
    private final Base62Encoder base62Encoder;

    public UrlServiceImp(UrlRepository urlRepository, Base62Encoder base62Encoder) {
        this.urlRepository = urlRepository;
        this.base62Encoder = base62Encoder;
    }

    @Override
    public UrlResponse shortenUrl(UrlRequest request) {
        // Check if URL exists to avoid duplicates
        return urlRepository.findByOriginalUrl(request.getOriginalUrl())
                .map(this::buildResponse)
                .orElseGet(() -> {
                    Url url = new Url();
                    url.setOriginalUrl(request.getOriginalUrl());
                    url.setCreatedAt(LocalDateTime.now());
                    url.setClickCount(0L);
                    
                    Url savedUrl = urlRepository.save(url);
                    String shortCode = base62Encoder.ShortCodeById(savedUrl.getId());
                    savedUrl.setShortCode(shortCode);
                    urlRepository.save(savedUrl);
                    
                    return buildResponse(savedUrl);
                });
    }

    @Override
    public String getOriginalUrl(String shortCode) {
        Url url = urlRepository.findByShortCode(shortCode)
                .orElseThrow(() -> new RuntimeException("Short URL not found"));

        url.setClickCount(url.getClickCount() + 1);
        urlRepository.save(url);
        return url.getOriginalUrl();
    }
}
\`\`\`

The Input and Output (DTOs)

When you call the API with a JSON body, here is what the request and response look like:

Request:
\`\`\`json
{
   "originalUrl": "https://leetcode.com/problemset/"
}
\`\`\`

Response:
\`\`\`json
{
    "shortUrl": "https://somay/D",
    "shortCode": "D",
    "originalUrl": "https://leetcode.com/problemset/"
}
\`\`\`


## Future Enhancements

This is just the beginning! To make this production-ready for millions of users, consider implementing:

1. Redis Caching: To avoid hitting the database every time a popular link is clicked.

2. Kafka Event Streaming: For event streaming to handle analytics (like click tracking) asynchronously.

3. Thread Pooling: To optimize the server's ability to handle concurrent requests without crashing.

Stay tuned for Part 2 where we integrate Redis and Kafka!

Happy Coding! 
    `,
  },
  {
    id: 2,
    title: "Mastering Digit DP: Build Numbers, Not Problems",
    slug: "digit-dp-intuition-and-examples",
    excerpt:
      "Struggling with counting problems on massive ranges like 10^18? Discover the elegant Digit DP technique that transforms impossible brute force into elegant digit-by-digit construction. Learn to 'build' valid numbers instead of checking each one—a game-changer for competitive programming.",
    featured: true,
    difficulty: "Hard",
    tags: [
      "Advanced DP",
      "Digit DP Technique",
      "Competitive Programming",
      "Number Theory",
      "C++ Algorithms",
      "Interview Pattern",
      "Optimization",
    ],
    author: "SomayCoder880",
    date: "2026-02-15",
    readTime: 20,
    likes: 0,

    content: `
# Mastering Digit DP: From Zero to Hero 

## The Problem That Changed Everything

LeetCode 233: Count the Number of Digit 1s

Given an integer n, count the total number of digit 1 appearing in all non-negative integers less than or equal to n.

Examples:
- n = 13 → Answer: 6 (count 1s in 0,1,2,...,13)
- n = 0 → Answer: 0 
- n = 824883294 → Answer: ? (Your CPU fans about to sound like a helicopter )

This innocent-looking problem is the PERFECT gateway to understanding Digit DP. It's like a trojan horse for competitive programming.
##  Why Brute Force FAILS (A Tragedy in O(n))

Let's try the obvious approach:

\`\`\`cpp
int countDigitOne(int n) {
    int count = 0;
    for (int i = 1; i <= n; i++) {  //  We iterate 1 BILLION times
        int num = i;
        while (num) {
            if (num % 10 == 1) count++;
            num /= 10;
        }
    }
    return count;  // After 10 years of waiting...
}
\`\`\`

The Problem:
- With n = 10^9: Loop 1 billion times  ~10 seconds (Your lunch break) 
- With n = 10^18: Loop 10^18 times Your grandchildren will get the answer 
- Memory + Time: Both explode harder than your laptop trying to run Chrome! 
- Coffee refills needed: (10 cups minimum)

Why it fails:
- We're iterating through EVERY. SINGLE. NUMBER. (Talk about overkill!)
- We're checking EVERY digit in EVERY number
- Complexity: O(n * log n) = O(10^9 * 10) ≈ 10^10 operations
- Time to submit: Forever (Or until your online judge gives up)

##  The Digit DP Insight (Plot Twist! )

What if I told you... instead of checking every number, we could build valid numbers and count as we go?  

### Key Idea: Process only the digits of n (≈10 digits for 10^9), not every number!

It's like this:
- Brute Force: "Hi, let me check all 1 billion numbers for you!" 
- Digit DP: "I've already figured it out in 2000 steps. You're welcome!" 

New Approach:
- Extract digits: 824883294 → [8, 2, 4, 8, 8, 3, 2, 9, 4]
- Recursively decide: "What digit should I place at each position?"
- Track: "Am I still bounded by n, or am I free to use all numbers?" 
- Memoize: "Oh wait, I've seen this before!" (Time to reuse!)

Complexity: O(digits * 2 * (digit_range)) = O(10 * 2 * 10) ≈ O(200)

Speedup: 10^9 → 200 = 5,000,000x faster!  
(Translation: Your code is 5 million times cooler now)

## The Three Core Components

### 1. The DP State: What Information Do We Need?

To solve the problem at each position, we remember:

\`\`\`cpp
dp[ind][tight][sum]
    ↓      ↓      ↓
   pos?  bound? count?
\`\`\`

- ind: Current digit position we're deciding (0 = leftmost)
- tight: Are we still bounded by n? (1 = yes, 0 = nope)
- sum: How many 1s have we counted so far?

Why These Three?
- ind ensures we process each digit once (no double-counting parties!)
- tight determines which digits we can legally pick (the bouncer at the club)
- sum accumulates the answer as we go (our scoreboard)

### 2. The "Tight" Variable: The MAGIC Part 

This is THE KEY to Digit DP! Seriously, if you don't understand tight, you'll be back here next week. 

tight = 1 (BOUNDED - You're in jail):
- We're still building numbers ≤ n
- At position i, we can only pick digits 0 to digit[i]
- Example: For n=13, at position 0, we can only pick 0 or 1

tight = 0 (FREE - Break out of jail!):
- We've already gone below n
- At position i, we can pick ANY digit 0 to 9 (YOLO!)
- Example: If we picked 0 at position 0 of n=13, at position 1 we can go wild!

Why This Matters:
- Without tight, we'd need to track the actual number we're building (10^9 possibilities)
- With tight, we only have 2 states! (Yes or No)

### 3. The Recursive Transition (The Recipe)

At each position, follow this magic formula:

\`\`\`cpp
int solve(int ind, int tight, int sum) {
    // 1. Base case: all digits placed
    if (ind == len) return sum;
    
    // 2. Check memoization
    if (dp[ind][tight][sum] != -1) 
        return dp[ind][tight][sum];
    
    // 3. Decide which digits we can place 
    int range = tight ? digit[ind] : 9;  // tight=chef's rules, tight=0=let's go wild!
    
    // 4. Try each valid digit
    int res = 0;
    for (int i = 0; i <= range; i++) {
        // 5. Update tight
        int newtight = tight & (i == range);
        
        // 6. Update sum (found a 1? add it)
        int newsum = sum + (i == 1 ? 1 : 0);
        
        // 7. Recur to next position
        res += solve(ind + 1, newtight, newsum);
    }
    
    // 8. Memoize and return
    return dp[ind][tight][sum] = res;
}
\`\`\`


## Why This Works: The Magic of Digit DP

### The Tight Variable is EVERYTHING (Like gravity for algorithms)

Imagine without tight tracking:
- At position 0 with n=13, you pick digit 5
- At position 1, which digits can you pick? 0-9? Or Limited?
- Without tight, you'd have to magically track the entire number! 

With tight:
- tight=1: You picked 1 (matched the bound) → Still restricted (no fun for you)
- tight=0: You picked 0 (went below) → Everything is free! (PARTY MODE!)
- One bit of binary information solves the problem!

### Exponential → Polynomial (The Transformation )

Without DP (The nightmare):
- 10 digits * 10 choices each = 10^10 paths to explore
- This is exponential! (Your CPU needs life insurance!)

With DP (The dream):
- ind: 0 to 10 (11 values)
- tight: 0 or 1 (2 values)
- sum: 0 to 10 (11 values, max 10 ones in 10 digits)
- Total unique states: 11 * 2 * 11 = 242 (Polynomial! )

### Memoization Saves the Day (The unsung hero )

Many different number-building paths lead to the same state (ind, tight, sum).

Example of coincidence:
- Path A: Build via 0→1→0: Results in (ind=2, tight=0, sum=1)
- Path B: Build via 0→2→0: Results in (ind=2, tight=0, sum=1)

"Wait, we're in the same state?!"

Both paths reach the SAME state! By memoizing, we compute once and reuse forever.

Result: Exponential becomes polynomial! 

##  Complexity Analysis (The Plot Summary)


Time Complexity : O(len * 2 * (len * 10)) ≈ O(10 * 2 * 100) = O(2000)
Space Complexity : O(DP table) ≈ O(2000) 
vs Brute Force : 10^9 operations → 2000 operations = 500,000x faster!
Can Handle : Instantly solve for n = 10^18 (brute force: millions of years)
Your CPU's Reaction : "Is that all?" (Actually happy!)


## Key Insights to Remember 

Insight 1 : Tight Controls Which Digits Are Legal (The Bouncer)
- tight=1: Limited to 0...digit[ind] (Only VIPs!)
- tight=0: Free to pick 0...9 (Come one, come all!)
- This creates a finite number of states! (Finally some control!)

Insight 2 : Memoization Prevents Exponential Explosion (The Safety Net)
- Same (ind, tight, sum) state reached from different paths
- Compute once, cache forever (Big brain energy!)
- This is why the algorithm is fast! (The secret sauce )

Insight 3 : We Build Numbers, Not Check Them (The Mindset Shift )
- We don't iterate through 10^9 numbers (That would be insane!)
- We build the valid numbers digit-by-digit (Smart people!)
- We count as we build (Multitasking at its finest!)
- This is the elegance of Digit DP! (Poetry in algorithms )

##  How to Extend This Pattern (Once You Go Digit DP...)

The beauty of this approach is that you can extend it to similar problems:

For counting 0s instead of 1s:
- Change \`if (i == 1)\` to \`if (i == 0)\`
- Everything else stays the same! (It's that easy!)

For counting digit 7s:
- Change \`if (i == 1)\` to \`if (i == 7)\`
- Works immediately! (Copy-paste programming at its finest!)

For digit sums:
- Change \`newsum++\` to \`newsum += i\`
- Same DP structure! (One algorithm to rule them all! )


##  Final Thoughts (The Moral of the Story)

Digit DP is one of the most elegant algorithmic techniques because:

It transforms the impossible into the tractable
- Brute force: 10^9 operations, millions of years (Use your grandkid's computer?)
- Digit DP: 2000 operations, milliseconds (Your CPU will still be cold!)

The core idea is simple:
- Extract digits (Easy!)
- Recursively decide digit-by-digit (Simple!)
- Use tight to track if we're bounded (Clever!)
- Memoize to avoid recomputation (Smart!)

The pattern is reusable:
- Digit 1s, digit sums, divisibility, palindromes—same structure!
- It's like the LEGO of competitive programming! 

Once you understand "tight," Digit DP clicks. And when it clicks, you'll solve problems that seem impossible to mere mortals!

### Ready to Practice? (The Challenge Awaits!)

Now that you understand the core pattern through this example, you're ready to tackle:
- LeetCode 233 (Digit 1s) - Start here!
- LeetCode 2376 (Count Special Integers) - Getting spicy!
- LeetCode 3869 (Count Fancy Numbers in a Range) - Godmode unlocked!

Pro Tip: Start with the code, trace through examples until your brain hurts, and let the pattern sink in. The eureka moment is coming! 

\`\`\`
"Digit DP: Where exponential meets polynomial.
 Where confusion becomes clarity.
 Where 10^18 becomes 200.
 Understanding tight is understanding the magic." 
\`\`\`

Once you understand "tight," Digit DP clicks. And when it clicks, you'll solve problems that seem impossible!
`,
  },
  //   {
  //     id: 3,
  //     title: "Java OOP Part 1: The Object Model — Class, Object, Primitives, Constructors, this",
  //     slug: "java-oop-object-model-class-object-primitives-constructors",
  //     excerpt:
  //       "The foundation of Java OOP, in depth: what a class and object actually are, why 'primitives on stack, objects on heap' is a half-truth, the real mechanics of pass-by-value, why constructors exist to make invalid objects impossible, and what this is really doing. Part 1 of 4.",
  //     featured: true,
  //     difficulty: "Medium",
  //     tags: ["Java", "OOP", "Interview Prep", "Fundamentals", "Software Design"],
  //     author: "SomayCoder880",
  //     date: "2026-08-02",
  //     readTime: 15,
  //     likes: 0,
  //     content: `
  // # Java OOP Part 1: The Object Model

  // This is Part 1 of a 4-part series walking through Java OOP the way it should be taught — the deeper rule, a real-world analogy, working code, and then a "Going Deeper" section with the nuance that separates people who write Java from people who understand it.

  // **Post 1 — The Object Model:** Class vs Object · Primitives vs References · Pass-by-Value · Constructors · this Keyword

  // **Post 2 — Controlling Access:** Encapsulation · Access Modifiers · static vs Instance

  // **Post 3 — Inheritance & Polymorphism:** Inheritance · IS-A vs HAS-A · super · Overriding vs Overloading · @Override · Polymorphism

  // **Post 4 — Contracts & Correctness:** Abstraction & Interfaces · equals()/hashCode() · Enums · Exceptions · Bonus Gotchas · Interview Questions · Cheat Sheet

  // ## 1. Class vs Object

  // **Theory:** The class is the blueprint; the object is the built thing. The deeper point is independent state — even though \`SavingsAccount\` and \`CheckingAccount\` both come from the same class definition, each object gets its own separate copy of every field. This is why OOP works at all: if instances shared state, you couldn't have two different bank accounts existing simultaneously.

  // **Analogy:** A class is an architect's blueprint for a house. The object is an actual house built from it. One blueprint, many houses — each with its own paint color, furniture, and address, even though they share the same design.

  // \`\`\`java
  // class Account { String owner; long balance; }

  // Account a = new Account();   // one house
  // Account b = new Account();   // another house, same blueprint
  // a.balance = 500;
  // b.balance = 1000;            // independent — a is untouched
  // \`\`\`

  // Depositing into Somay's account never touches Nikhil's balance, even though both came from the identical \`BankAccount\` class.

  // **Going Deeper:**

  // - What \`new\` actually does, step by step: (1) allocates memory on the heap for the object, (2) runs the constructor to initialize its fields, (3) returns the memory address, which gets stored in your variable. Nothing about this is instant magic — it's a real, ordered sequence.
  // - Multiple references, one object: \`Account b = a;\` doesn't copy the object — now \`a\` and \`b\` are two variables pointing at the same object. Change \`b.balance\`, and reading \`a.balance\` shows the change too.
  // - Garbage collection, briefly: when no reference points to an object anymore, it becomes eligible for garbage collection — the JVM reclaims that heap memory automatically. You never manually free objects in Java, unlike C/C++.
  // - Object identity vs equality: two objects can be "equal" (same data) without being the "same object" (same memory address) — the seed for \`equals()\`/\`hashCode()\` later in this series.

  // ## 2. Primitives vs Reference Types

  // **Theory:** The nuance that trips people up: it's not "primitives live on the stack, objects live on the heap" — that's a half-truth. The real rule is that local variables live on the stack (whether they're primitives or references); objects themselves, and any fields inside them, live on the heap. A primitive field inside an object (like \`balance\` inside a \`BankAccount\`) lives on the heap too, because it's part of the object.

  // **Analogy:** A primitive is like writing a number directly on a sticky note — the value is right there. A reference is like a sticky note with an address written on it — you have to go to that address to see what's actually there.

  // \`\`\`java
  // int x = 5;                  // value lives directly in the box
  // String s = "hello";         // box holds an address; "hello" lives elsewhere
  // \`\`\`

  // **Going Deeper:**

  // - The full primitive list: \`byte, short, int, long, float, double, char, boolean\` — every other type (String, arrays, custom classes) is a reference type built on top of these.
  // - Autoboxing/unboxing: Java auto-converts between a primitive and its wrapper (\`int\` ↔ \`Integer\`). Unboxing a null wrapper throws \`NullPointerException\` — \`Integer x = null; int y = x + 1;\` explodes at runtime.
  // - The Integer cache trap: \`Integer a = 127, b = 127; a == b\` is true (cached objects), but \`Integer c = 128, d = 128; c == d\` is false (separate objects) — same code, different result, because Java caches small Integers (-128 to 127). A real, reproducible interview question.
  // - The String pool: string literals (\`"hello"\`) are cached in a special pool; \`new String("hello")\` forces a new object outside the pool — why \`==\` on Strings is unreliable and dangerous.

  // ## 3. Pass-by-Value (the reference nuance)

  // **Theory:** Java is always pass-by-value — there's no pass-by-reference. The subtlety is *what value gets copied*. For a primitive, the value copied is the number, so the method literally cannot affect the caller. For an object, the value copied is the reference (the address) — a method can mutate the object through that copied address, but cannot make the caller's variable point somewhere else. One sentence ends every debate on this: "Java passes references by value."

  // **Analogy:** Handing someone a photocopy of a document. If they scribble on the photocopy, your original is untouched. But if the photocopy has your home address written on it and they go paint your actual house, that's real — you were both pointing at the same house, even though they only got a copy of the address, not the house itself.

  // \`\`\`java
  // void tryChange(int n) { n = 99; }
  // int x = 5;
  // tryChange(x);
  // // x is still 5 — primitive copy, untouched

  // void mutate(int[] arr) { arr[0] = 99; }
  // int[] nums = {1, 2, 3};
  // mutate(nums);
  // // nums[0] is now 99 — same shared object, reached through the copied address
  // \`\`\`

  // **Going Deeper:**

  // - Trace it with actual stack frames: calling a method creates a new stack frame holding copies of whatever was passed. The caller's frame is untouched by definition — there's no mechanism for a callee to reach back into it.
  // - Why "Java is pass-by-reference" is a common wrong claim: objects appear shared because a copy of the reference is passed — not the object, and not a reference to the reference. Proof: reassigning the parameter never affects the caller's variable, which true pass-by-reference would allow.
  // - Precise definition to memorize: "Java passes references by value" — not "by reference." Every argument, primitive or object, is copied on the way in.

  // ## 4. Constructors

  // **Theory:** A constructor's real job isn't just "set the fields" — it's guaranteeing an object can never be created in an invalid state. That's why validation belongs here: throwing before any field gets set makes a negative-balance \`BankAccount\` structurally impossible, not just "checked elsewhere and hopefully caught." The nitpick that catches everyone: Java gives you a free no-argument constructor only if you write no constructor of your own. The moment you write any constructor, that free default vanishes — this is exactly why frameworks like Hibernate demand a no-arg constructor on entity classes.

  // **Analogy:** A hospital checklist before a baby leaves the ward — name recorded, health checked, nothing skipped. A baby (object) is never allowed to leave without this. If someone tries to skip a required step, it's rejected right there.

  // \`\`\`java
  // public BankAccount(String owner, long balance) {
  //     if (owner == null || owner.isBlank())
  //         throw new IllegalArgumentException("owner is required");
  //     if (balance < 0)
  //         throw new IllegalArgumentException("balance cannot be negative");
  //     this.owner = owner;
  //     this.balance = balance;
  // }
  // \`\`\`

  // **Going Deeper:**

  // - Initialization order, precisely: static fields/blocks run once when the class loads → instance field initializers run in declared order → then the constructor body runs. Get this wrong and a field can appear to have the "old" value inside the constructor.
  // - Constructors are not inherited: a subclass must define its own, even if just to call \`super(...)\`.
  // - The implicit \`super()\` call: every constructor that doesn't explicitly call \`this(...)\` or \`super(...)\` as its first line gets an invisible \`super()\` inserted by the compiler. If the parent has no no-arg constructor, this fails to compile — forcing you to be explicit.
  // - Constructor overloading + chaining: multiple constructors with different parameter lists, ideally chained via \`this(...)\` so validation logic lives in exactly one place.

  // ## 5. this Keyword

  // **Theory:** Two jobs. First, disambiguation — when a constructor parameter shares a name with a field, \`this.owner = owner\` says "the field belonging to this specific object gets the parameter's value." Without \`this.\`, writing \`owner = owner\` just assigns the parameter to itself — a silent no-op bug. Second, constructor chaining via \`this(...)\` to avoid duplicating initialization logic. Hard rule: \`this(...)\` must be the very first statement, because Java needs the delegated constructor to fully finish setting up the object before anything else touches it.

  // **Analogy:** Saying "my" instead of a stranger's name when you're at home. "My room," "my balance" — \`this\` is just the object saying "the one that belongs to me," not someone else's.

  // \`\`\`java
  // public void setOwner(String owner) {
  //     this.owner = owner;   // this.owner = the field, owner = the parameter
  // }

  // public BankAccount(String owner) {
  //     this(owner, 0);        // calls the other constructor
  // }
  // \`\`\`

  // **Going Deeper:**

  // - Returning \`this\` for method chaining (the builder pattern, seen constantly in real frameworks):

  // \`\`\`java
  // public BankAccount setOwner(String owner) { this.owner = owner; return this; }
  // public BankAccount setBalance(long balance) { this.balance = balance; return this; }
  // // usage: new BankAccount().setOwner("Somay").setBalance(1000);
  // \`\`\`

  // - \`this\` inside \`equals()\`: the very first line of a correct \`equals()\` override is almost always \`if (this == obj) return true;\` — a fast-path skipping deeper comparison when it's literally the same object.

  // ## Coming Up in Part 2

  // Part 1 covered the object model — how objects are created, how data moves through the stack and heap, and how a constructor and \`this\` keep an object honest at birth. Part 2 picks up right where this leaves off: how a class controls who's allowed to touch its data at all, and the difference between something every object owns versus something the whole class shares.

  // Happy Coding!
  //     `,
  //   },
  //   {
  //     id: 4,
  //     title: "Java OOP Part 2: Controlling Access — Encapsulation, Access Modifiers, static vs Instance",
  //     slug: "java-oop-encapsulation-access-modifiers-static",
  //     excerpt:
  //       "Part 2 of the Java OOP series: why a class should be the sole authority over its own rules, the beginner mix-up between 'no modifier' and public, and the one-sentence test that always tells you whether a member should be static or instance.",
  //     featured: true,
  //     difficulty: "Medium",
  //     tags: ["Java", "OOP", "Interview Prep", "Fundamentals", "Software Design"],
  //     author: "SomayCoder880",
  //     date: "2026-08-02",
  //     readTime: 12,
  //     likes: 0,
  //     content: `
  // # Java OOP Part 2: Controlling Access

  // This is Part 2 of a 4-part series on Java OOP. Part 1 covered the object model — class vs object, primitives vs references, pass-by-value, constructors, and \`this\`. This post covers who gets to touch a class's data, and what "shared" really means in Java.

  // **Post 1 — The Object Model:** Class vs Object · Primitives vs References · Pass-by-Value · Constructors · this Keyword

  // **Post 2 — Controlling Access:** Encapsulation · Access Modifiers · static vs Instance

  // **Post 3 — Inheritance & Polymorphism:** Inheritance · IS-A vs HAS-A · super · Overriding vs Overloading · @Override · Polymorphism

  // **Post 4 — Contracts & Correctness:** Abstraction & Interfaces · equals()/hashCode() · Enums · Exceptions · Bonus Gotchas · Interview Questions · Cheat Sheet

  // ## 6. Encapsulation

  // **Theory:** The deep point isn't "make fields private" — it's that a class should be the single authority over its own rules. If \`balance\` were public, anyone anywhere in the codebase could set it to a negative number directly, bypassing every check the constructor and \`withdraw()\` enforce. The more advanced idea: don't reflexively add a setter for every field. A \`setBalance(long)\` method would let anyone overwrite the balance to anything, defeating the whole point of \`deposit()\`/\`withdraw()\` enforcing rules about how balance may change. Expose behavior (verbs: deposit, withdraw, freeze), not data (nouns: balance itself) — a class full of mindless getters/setters is barely better than public fields, sometimes called an "anemic" object.

  // **Analogy:** A bank vault. You don't get to walk in and rearrange the cash yourself — you go to a teller (a method) who follows the bank's rules (validation) before touching anything. The vault (private data) is protected; the teller (public method) is the only door in.

  // \`\`\`java
  // private long balance;

  // public long getBalance() { return balance; }   // read-only access
  // // no setBalance() — only these can change it:
  // public void deposit(long amount) {
  //     if (amount <= 0) throw new IllegalArgumentException("invalid amount");
  //     balance += amount;
  // }
  // \`\`\`

  // **Going Deeper:**

  // - Immutability as the ultimate encapsulation: \`private final\` fields, no setters, every field set once in the constructor — the object can never change after creation. \`String\` itself is immutable for this exact reason.
  // - Defensive copying: even with private fields, returning a mutable reference leaks control. \`public List<Book> getBooks() { return books; }\` lets the caller mutate your internal list! Fix: \`return new ArrayList<>(books);\` — return a copy.
  // - The JavaBeans convention isn't just style: Spring and Hibernate use reflection to find \`getX()\`/\`setX()\` by name pattern and call them automatically — breaking the naming convention can silently break framework features.

  // ## 7. Access Modifiers

  // **Theory:** Four levels, and the one everyone gets wrong: "no modifier" is package-private, not public. It's visible within the same package only — more restrictive than public, less restrictive than private. The architect's default is: start with private, and only loosen to protected/public when something genuinely needs to be seen from outside — least privilege, same principle you'd apply to database permissions or API access later.

  // **Analogy:** Levels of privacy in a house — a diary under your pillow (private, only you), family photos in the living room (package-private, only people in the house), a note left for close relatives (protected), and a welcome mat outside (public, anyone can see it).

  // \`\`\`java
  // private long balance;          // this class only
  // protected String owner;        // this class + subclasses
  // public long getBalance() { }   // anyone
  // \`\`\`

  // **Going Deeper — the full visibility table:**

  // | Modifier | Same class | Same package | Subclass (diff. package) | Everywhere |
  // |---|---|---|---|---|
  // | private | ✅ | ❌ | ❌ | ❌ |
  // | (none) | ✅ | ✅ | ❌ | ❌ |
  // | protected | ✅ | ✅ | ✅ | ❌ |
  // | public | ✅ | ✅ | ✅ | ✅ |

  // - Top-level classes have restricted modifiers: a file's outermost class can only be \`public\` or package-private — never \`private\`/\`protected\`. Only members get all four options.
  // - Private constructors exist and are useful: they're how the Singleton pattern prevents anyone outside the class from calling \`new\`.

  // ## 8. static vs Instance Members

  // **Theory:** The one-sentence test that resolves any confusion: a static member belongs to the class, existing once no matter how many objects you make (or even zero); an instance member belongs to each object, with one independent copy per instance. The practical test: "if this were static, would every object wrongly share it?" \`balance\` must be instance — if static, depositing into one account would change every account's balance. \`accountCount\` correctly is static, because "how many accounts exist total" is a property of the whole system. Follow-on rule: a static method has no \`this\`, so it cannot directly access instance fields — the compiler error is literally "non-static variable X cannot be referenced from a static context."

  // **Analogy:** Instance = each student's own notebook (personal, separate). Static = the classroom's shared whiteboard — one whiteboard, everyone in the room sees the same thing on it, and if one student changes it, everyone sees that change.

  // \`\`\`java
  // private static int accountCount;   // ONE shared counter, all objects
  // private long balance;              // one PER object

  // public BankAccount(String owner, long balance) {
  //     accountCount++;   // shared, increments for every account ever created
  //     this.balance = balance;
  // }
  // \`\`\`

  // **Going Deeper:**

  // - Static initializer blocks: \`static { ... }\` runs once when the class first loads — for one-time setup that's more complex than a simple assignment.
  // - Where statics actually live: the JVM's method area (loosely "metaspace" in modern JVMs) — separate from the heap where objects live.
  // - Static nested classes: \`static class Inner { }\` doesn't need an instance of the outer class to exist, unlike a regular inner class.

  // ## Coming Up in Part 3

  // With encapsulation, access control, and static vs instance settled, Part 3 moves to how classes relate to each other — inheritance, when to use it (and when composition is the better call), and the mechanism that lets one line of code behave differently depending on the real object behind it: polymorphism.

  // Happy Coding!
  //     `,
  //   },
  //   {
  //     id: 5,
  //     title: "Java OOP Part 3: Inheritance & Polymorphism — extends, super, Overriding, Dynamic Dispatch",
  //     slug: "java-oop-inheritance-polymorphism-super-overriding",
  //     excerpt:
  //       "Part 3 of the Java OOP series: when 'IS-A' actually justifies extends, why super(...) always runs first, the classic overriding-vs-overloading interview trap, and how dynamic dispatch is the exact mechanism frameworks like Spring rely on.",
  //     featured: true,
  //     difficulty: "Medium",
  //     tags: ["Java", "OOP", "Interview Prep", "Fundamentals", "Software Design"],
  //     author: "SomayCoder880",
  //     date: "2026-08-02",
  //     readTime: 16,
  //     likes: 0,
  //     content: `
  // # Java OOP Part 3: Inheritance & Polymorphism

  // This is Part 3 of a 4-part series on Java OOP. Part 1 covered the object model, Part 2 covered access control. This post covers how classes relate to each other, and the payoff mechanism that makes all of it worthwhile: polymorphism.

  // **Post 1 — The Object Model:** Class vs Object · Primitives vs References · Pass-by-Value · Constructors · this Keyword

  // **Post 2 — Controlling Access:** Encapsulation · Access Modifiers · static vs Instance

  // **Post 3 — Inheritance & Polymorphism:** Inheritance · IS-A vs HAS-A · super · Overriding vs Overloading · @Override · Polymorphism

  // **Post 4 — Contracts & Correctness:** Abstraction & Interfaces · equals()/hashCode() · Enums · Exceptions · Bonus Gotchas · Interview Questions · Cheat Sheet

  // ## 9. Inheritance

  // **Theory:** \`extends\` lets a subclass acquire everything a superclass has — fields, methods — and then add or override. The access-modifier consequence: shared fields the child needs to touch directly must be \`protected\`, not \`private\` (private excludes even subclasses).

  // **Analogy:** A child inheriting traits from a parent — eye color, last name, certain habits — but also growing their own unique personality on top of what they inherited.

  // \`\`\`java
  // class Account {
  //     protected long balance;
  //     public void deposit(long amount) { balance += amount; }
  // }
  // class SavingsAccount extends Account {
  //     private double interestRate;
  //     public void addInterest() { balance += (long)(balance * interestRate); }
  // }
  // \`\`\`

  // **Going Deeper:**

  // - Java has single inheritance for classes, deliberately: \`extends\` only ever takes one class — avoiding the "diamond problem" (ambiguity when two parents define the same method differently).
  // - Everything extends \`Object\` eventually: where \`toString()\`, \`equals()\`, \`hashCode()\` come from by default.
  // - \`final\` prevents inheritance: \`final class Account {}\` cannot be extended; \`final\` on a method prevents overriding.

  // ## 10. IS-A vs HAS-A

  // **Theory:** The test that decides whether inheritance is even the right tool: can you say "child IS-A parent" and have it sound true? \`SavingsAccount\` IS-A \`Account\` — yes, use \`extends\`. \`Car\` IS-A \`Engine\` — no, that's absurd; a car HAS-A engine, so that should be composition, not inheritance. This leads to one of the most-repeated principles in software design — "favor composition over inheritance" — because inheritance creates tight coupling between parent and child that's hard to change later.

  // **Analogy:** "A dog IS-A animal" (inheritance — true, direct relationship) vs "a car HAS-A engine" (composition — the car contains one, but a car isn't a type of engine).

  // \`\`\`java
  // class SavingsAccount extends Account { }   // IS-A: SavingsAccount IS an Account

  // class CheckingAccount extends Account {
  //     private long overdraftLimit;
  //     @Override public String type() { return "Checking"; }
  // }

  // class Car {
  //     private Engine engine;                  // HAS-A: Car HAS an Engine (composition)
  // }
  // \`\`\`

  // **Going Deeper:**

  // - The Liskov Substitution Principle (the formal version of "is-a"): anywhere an \`Account\` is expected, a \`SavingsAccount\` should work without surprising behavior. If substituting breaks the caller's expectations, the inheritance is wrong even if it looks correct on paper.
  // - Classic misuse example: \`class Square extends Rectangle\` looks geometrically correct, but if \`Rectangle\` has independent \`setWidth()\`/\`setHeight()\`, a \`Square\` violates the constraint that both stay equal — a subtle LSP violation.
  // - Aggregation vs composition: composition means the part cannot exist without the whole (an \`Engine\` inside one specific \`Car\`); aggregation means the part can exist independently (a \`Student\` in a \`Course\` still exists if the course is deleted).

  // ## 11. super Keyword

  // **Theory:** Two jobs, mirroring \`this\`. \`super(...)\` calls the parent's constructor — must be the first statement in the child's constructor. If you don't write it explicitly, Java inserts an implicit no-arg \`super()\`, which fails to compile if the parent has no no-arg constructor. \`super.method()\` calls the parent's version of a method you've overridden, when you still need its behavior as part of your new behavior.

  // **Analogy:** A child saying "like my parent taught me, but..." — calling back to how the parent originally did something before adding your own twist.

  // \`\`\`java
  // class SavingsAccount extends Account {
  //     public SavingsAccount(String owner, long balance, double rate) {
  //         super(owner, balance);   // call parent constructor first
  //         this.interestRate = rate;
  //     }
  //     @Override
  //     public String type() {
  //         return super.type() + " (Savings)";
  //     }
  // }
  // \`\`\`

  // **Going Deeper:**

  // - Why Java only ever inserts a no-arg \`super()\` implicitly: the compiler can't guess which parent constructor you meant if there are several, so it only tries the no-arg one.
  // - \`super\` resolves the diamond problem for interface default methods too: if two implemented interfaces have a conflicting default method, Java forces you to override and explicitly call \`InterfaceName.super.methodName()\` to resolve it — never left ambiguous.

  // ## 12. Overriding vs Overloading

  // **Theory:** A classic interview trap. Overloading: same method name, different parameter list, within the same class, resolved by the compiler at compile time based on the arguments you pass. Overriding: same name, identical parameter list, parent vs child class, resolved at runtime based on the actual object. The nitpick that catches people repeatedly: return type alone never makes something a valid overload — same name and same parameters with different return types simply won't compile.

  // **Analogy:** Overloading is like a restaurant menu item with the same name but different sizes — "Coffee (small)," "Coffee (medium)" — you pick based on what you order. Overriding is like a family recipe passed down, where the child changes the recipe slightly while keeping the same dish name.

  // \`\`\`java
  // // Overloading — same class, different params
  // int add(int a, int b) { return a + b; }
  // int add(int a, int b, int c) { return a + b + c; }

  // // Overriding — parent vs child, same signature
  // class Account {
  //     public String type() { return "Generic"; }
  // }
  // class SavingsAccount extends Account {
  //     @Override
  //     public String type() { return "Savings"; }
  // }
  // \`\`\`

  // **Going Deeper:**

  // - Covariant return types are allowed: an override can narrow the return type:

  // \`\`\`java
  // class Account { public Account copy() { return new Account(); } }
  // class SavingsAccount extends Account {
  //     @Override public SavingsAccount copy() { return new SavingsAccount(); }   // legal
  // }
  // \`\`\`

  // - You cannot reduce visibility when overriding — a public parent method can't become protected in the override, only stay the same or widen.
  // - \`static\` methods can't be overridden, only hidden: a same-signature static method in a subclass is "method hiding" — resolved at compile time by the reference type, not runtime polymorphism. A commonly-tested distinction.

  // ## 13. @Override Annotation

  // **Theory:** A small but load-bearing annotation: it tells the compiler "I intend this to override a parent method." If you've typo'd the method name or gotten a parameter wrong, without \`@Override\` you'd silently create an unrelated new method (a bug that's nearly invisible); with \`@Override\`, the compiler refuses to compile until you fix it. Always write it.

  // **Analogy:** Like putting a "replaces the original" sticker on a form — if what you wrote doesn't actually match an existing form, the whole thing gets flagged before it's even accepted.

  // \`\`\`java
  // @Override
  // public String type() {   // compiler checks this actually matches a parent method
  //     return "Savings";
  // }
  // \`\`\`

  // **Going Deeper:**

  // - Purely a compile-time check — zero runtime effect. Exists solely to catch a mismatch the compiler would otherwise accept as a brand-new, unrelated method.
  // - Other annotations worth knowing exist: \`@Deprecated\` (discouraged), \`@SuppressWarnings\` (ignore a specific warning) — many more (\`@Component\`, \`@Autowired\`) await in Spring.

  // ## 14. Polymorphism (Dynamic Dispatch)

  // **Theory:** This is the payoff of everything above it. A variable's declared type decides what you're allowed to call; the actual object's type at runtime decides which version actually runs — dynamic dispatch, or late binding, because the decision is made at runtime, not compile time. Architecturally, this means you can write a single loop over \`Account[]\` calling \`type()\`, and it correctly produces different behavior for every subclass — including ones written after that loop was written — with zero changes to the loop. This is literally the mechanism that lets frameworks like Spring call your code through a base type they don't know the specifics of.

  // **Analogy:** A universal remote control. You press the same "power" button, but it turns on a TV, a soundbar, or an AC depending on which actual device it's pointed at. Same button, different real behavior depending on what's really there.

  // \`\`\`java
  // Account acc = new SavingsAccount("Somay", 1000, 0.05);
  // System.out.println(acc.type());   // prints "Savings" — runtime picks the REAL object's version

  // Account[] accounts = { new SavingsAccount(/*...*/), new CheckingAccount(/*...*/) };
  // for (Account a : accounts) {
  //     System.out.println(a.type());   // different output per object, same loop
  // }
  // \`\`\`

  // **Going Deeper:**

  // - Compile-time vs runtime polymorphism: overloading is sometimes called "compile-time polymorphism"; true polymorphism (what most people mean) is runtime/dynamic dispatch.
  // - Upcasting and downcasting: \`Account acc = new SavingsAccount(...);\` is upcasting (always safe, implicit). \`SavingsAccount s = (SavingsAccount) acc;\` is downcasting — not always safe.
  // - \`ClassCastException\`: downcasting to a type the object isn't actually an instance of throws at runtime. Always guard: \`if (acc instanceof SavingsAccount s) { ... }\` (Java 16+ pattern-matching \`instanceof\`).

  // ## Coming Up in Part 4

  // Inheritance and polymorphism let objects of different types behave correctly through a shared reference. Part 4 closes the series with the flip side of that flexibility — the contracts (abstract classes, interfaces) that guarantee objects actually honor what they promise, plus the correctness rules (\`equals\`/\`hashCode\`, enums, exceptions) that keep those objects behaving predictably in collections and under failure.

  // Happy Coding!
  //     `,
  //   },
  //   {
  //     id: 6,
  //     title: "Java OOP Part 4: Contracts & Correctness — Abstraction, Interfaces, equals/hashCode, Enums, Exceptions",
  //     slug: "java-oop-contracts-correctness-interfaces-equals-exceptions",
  //     excerpt:
  //       "The final part of the Java OOP series: abstract classes vs interfaces, why forgetting hashCode() after overriding equals() silently breaks a HashMap, why enums beat Strings for fixed value sets, and the exception type that tells a caller whether a failure was their fault or the object's. Includes a full cheat sheet and interview Q&A.",
  //     featured: true,
  //     difficulty: "Medium",
  //     tags: ["Java", "OOP", "Interview Prep", "Fundamentals", "Software Design"],
  //     author: "SomayCoder880",
  //     date: "2026-08-02",
  //     readTime: 20,
  //     likes: 0,
  //     content: `
  // # Java OOP Part 4: Contracts & Correctness

  // This is the final part of a 4-part series on Java OOP. Parts 1–3 covered the object model, access control, inheritance, and polymorphism. This post closes it out with contracts — abstract classes and interfaces — and the correctness rules that keep objects behaving predictably: \`equals()\`/\`hashCode()\`, enums, and exceptions. It ends with a bonus section, quick-fire interview questions, and a full cheat sheet for the whole series.

  // **Post 1 — The Object Model:** Class vs Object · Primitives vs References · Pass-by-Value · Constructors · this Keyword

  // **Post 2 — Controlling Access:** Encapsulation · Access Modifiers · static vs Instance

  // **Post 3 — Inheritance & Polymorphism:** Inheritance · IS-A vs HAS-A · super · Overriding vs Overloading · @Override · Polymorphism

  // **Post 4 — Contracts & Correctness:** Abstraction & Interfaces · equals()/hashCode() · Enums · Exceptions · Bonus Gotchas · Interview Questions · Cheat Sheet

  // ## 15. Abstraction & Abstract Classes

  // **Theory:** An abstract class cannot be instantiated — \`new Account()\` on an abstract \`Account\` is a compile error. It exists purely to be extended, and can declare abstract methods — signature only, no body — which force every concrete subclass to implement them or also be declared abstract. This models "every account type must be able to calculate interest, but the actual formula depends on the type" — a guarantee of capability without dictating implementation.

  // **Analogy:** A job description template — "must be able to cook" — without saying exactly how to cook. Every chef hired must be able to cook, but each brings their own recipes.

  // \`\`\`java
  // abstract class Account {
  //     public abstract long calculateInterest();   // no body — subclass MUST implement
  // }
  // class SavingsAccount extends Account {
  //     @Override
  //     public long calculateInterest() { return (long)(balance * 0.05); }
  // }
  // // new Account();  ← compile error, can't instantiate an abstract class
  // \`\`\`

  // **Going Deeper:**

  // - Abstract classes CAN have constructors — even though you can't \`new\` them, their constructor still runs when a subclass is constructed via \`super()\`.
  // - Can mix abstract and fully-implemented methods — shared working code in concrete methods, variable parts as abstract.
  // - A class with zero abstract methods can still be declared abstract, purely to block direct instantiation.

  // ## 16. Interfaces

  // **Theory:** The purest form of contract: a list of method signatures with no bodies (traditionally), and a class implements it, promising to provide every method or the code won't compile. The critical structural difference from abstract classes: a class can implement many interfaces but extend only one class — Java's answer to multiple inheritance without its complications, because interfaces traditionally have no state to conflict. The architecturally important idea: "program to an interface, not an implementation." Your code depends on \`UserRepository\` (the interface), not on a specific database implementation — meaning you can swap the real database for an in-memory fake or a test mock without touching any code that depends on the interface. This principle is the entire foundation of dependency injection, the core mechanism of Spring.

  // **Analogy:** A power socket standard. Any device — a lamp, a phone charger, a laptop — that has the right plug shape can use the socket, even though a lamp and a laptop are completely unrelated things. The socket doesn't care what you are, only that you fit the plug.

  // \`\`\`java
  // interface Payable {
  //     long amountDue();
  // }
  // class Invoice implements Payable {
  //     private long total;
  //     @Override public long amountDue() { return total; }
  // }
  // class Subscription implements Payable {
  //     private long monthlyFee;
  //     @Override public long amountDue() { return monthlyFee; }
  // }
  // \`\`\`

  // **Going Deeper:**

  // - A class can implement unlimited interfaces: \`class SavingsAccount extends Account implements Payable, Auditable { }\`
  // - Interface fields are implicitly \`public static final\` — automatically constants.
  // - \`default\` methods (Java 8+) and the diamond problem returning: interfaces can now have method bodies. If two implemented interfaces conflict on a default method, Java forces you to override and resolve it explicitly.
  // - Functional interfaces (a preview): an interface with exactly one abstract method can be implemented with a lambda instead of a full class — the gateway to Java's functional style, covered later in this series.

  // ## 17. equals() and hashCode()

  // **Theory:** Every object inherits both from \`Object\`, and the defaults compare by reference (memory address), not meaningful content. Overriding \`equals()\` to compare actual data is common — but there's an ironclad contract: if two objects are \`equals()\`, they must return the same \`hashCode()\`. Why this is dangerous if broken: \`HashMap\`/\`HashSet\` first compute an object's \`hashCode()\` to pick a storage "bucket," then use \`equals()\` within that bucket to find the exact match. If you override \`equals()\` but forget \`hashCode()\`, two "equal" objects can land in different buckets — you \`put()\` something and then \`get()\` with an equal key and receive null, because the lookup searched the wrong bucket entirely. No exception, no crash — just silently wrong, and this exact bug has broken real caches and dedup logic in production.

  // **Analogy:** A library card catalog. If two books are "the same book" by title, but the catalog filed them under different aisle numbers, you'll never find the second copy when you search — even though it's sitting right there. The catalog number (hashCode) and the actual title check (equals) both have to agree.

  // \`\`\`java
  // class User {
  //     String email;
  //     @Override
  //     public boolean equals(Object obj) {
  //         if (this == obj) return true;
  //         if (!(obj instanceof User)) return false;
  //         return Objects.equals(this.email, ((User) obj).email);
  //     }
  //     @Override
  //     public int hashCode() { return Objects.hash(email); }
  // }
  // \`\`\`

  // **Going Deeper:**

  // - The full \`equals()\` contract:
  //   - Reflexive: \`a.equals(a)\` is always true.
  //   - Symmetric: \`a.equals(b)\` implies \`b.equals(a)\`.
  //   - Transitive: \`a.equals(b)\` and \`b.equals(c)\` implies \`a.equals(c)\`.
  //   - Consistent: repeated calls return the same result if nothing changed.
  //   - Never throws on null: \`a.equals(null)\` must be false, never an exception.
  // - How a \`HashMap\` bucket actually works, one level deeper: the hash code goes through an internal "spreading" function before being reduced (via modulo) to fit the table's size — you don't implement this, but it explains why hash codes don't need to be "clean" numbers.
  // - IDEs/Lombok can generate equals/hashCode for you — but understanding the contract is what lets you debug it when a mutable field used in \`hashCode()\` changes after the object's already in a \`HashSet\`.

  // ## 18. Enums

  // **Theory:** A fixed, compiler-enforced set of named constants — a typo with a String compiles fine and fails silently; the same typo with an enum is a compile error.

  // **Analogy:** A traffic light — physically can only be red, yellow, or green.

  // \`\`\`java
  // enum AccountStatus { ACTIVE, FROZEN, CLOSED }
  // private AccountStatus status = AccountStatus.ACTIVE;
  // \`\`\`

  // **Going Deeper:**

  // - Enums can have fields, constructors, and methods:

  // \`\`\`java
  // enum AccountStatus {
  //     ACTIVE(true), FROZEN(false), CLOSED(false);
  //     private final boolean canTransact;
  //     AccountStatus(boolean canTransact) { this.canTransact = canTransact; }
  //     public boolean canTransact() { return canTransact; }
  // }
  // \`\`\`

  // - \`ordinal()\` and \`name()\`: position index and declared name — relying on \`ordinal()\` is fragile since reordering constants silently changes the numbers.
  // - \`switch\` on enums, cleanly, with compiler warnings for missed cases:

  // \`\`\`java
  // switch (status) {
  //     case ACTIVE -> System.out.println("can transact");
  //     case FROZEN, CLOSED -> System.out.println("blocked");
  // }
  // \`\`\`

  // - Enums can implement interfaces, letting each constant override a method differently.

  // ## 19. Exceptions

  // **Theory:** \`IllegalArgumentException\` = bad input. \`IllegalStateException\` = bad state — input's fine, but the object's condition forbids the operation. Uncaught exceptions unwind every calling method above, skipping remaining code, until something catches them.

  // **Analogy:** A restaurant sending back an order — "wrong ingredients" vs "kitchen is closed."

  // \`\`\`java
  // if (owner == null)
  //     throw new IllegalArgumentException("owner is required");
  // if (status == AccountStatus.FROZEN)
  //     throw new IllegalStateException("account is frozen");
  // \`\`\`

  // **Going Deeper:**

  // - The exception hierarchy: everything extends \`Throwable\`, splitting into \`Error\` (serious JVM-level issues, generally not caught) and \`Exception\` (problems your code should handle).
  // - Checked vs unchecked: checked exceptions (\`IOException\`) must be declared or caught, enforced by the compiler; unchecked (\`RuntimeException\` and subclasses, including \`IllegalArgumentException\`/\`IllegalStateException\`) are not — preferred for programming errors and invariant violations.
  // - \`finally\` always runs (except truly extreme JVM crashes) — used for guaranteed cleanup.
  // - Try-with-resources:

  // \`\`\`java
  // try (FileReader reader = new FileReader("data.txt")) {
  //     // use reader
  // } // reader.close() called automatically, even on exception
  // \`\`\`

  // - Custom exceptions: extend \`RuntimeException\` for domain-specific, self-documenting errors — e.g., \`class InsufficientFundsException extends RuntimeException { }\`.

  // ## Bonus: Three Gotchas Beginners Hit

  // **Money & precision.** Never use \`double\` for money — \`0.1 + 0.2\` isn't \`0.3\`, it's \`0.30000000000000004\`. Store money as \`long\` cents, or use \`BigDecimal\`.

  // \`\`\`java
  // double bad = 0.1 + 0.2;   // 0.30000000000000004
  // long cents = 10 + 20;     // exact
  // \`\`\`

  // **== vs .equals() on objects.** \`==\` compares references, \`.equals()\` compares content.

  // \`\`\`java
  // String a = new String("hello");
  // String b = new String("hello");
  // System.out.println(a == b);        // false
  // System.out.println(a.equals(b));   // true
  // \`\`\`

  // **Default toString().** Every class inherits \`Object\`'s \`toString()\` — prints \`Account@1b6d3586\` unless overridden.

  // \`\`\`java
  // @Override
  // public String toString() {
  //     return "Account[owner=" + owner + ", balance=" + balance + "]";
  // }
  // \`\`\`

  // ## Quick-Fire Interview Questions

  // **Q: Can two overloaded methods differ only by return type?**
  // A: No — the parameter list defines an overload; return type alone isn't enough.

  // **Q: What happens if you override equals() but not hashCode()?**
  // A: HashMap/HashSet can silently fail to find a stored object — equal objects must produce equal hash codes.

  // **Q: Why does "no access modifier" surprise people?**
  // A: It's package-private, not public.

  // **Q: Can a static method access an instance field directly?**
  // A: No — no \`this\`, no object to pull it from.

  // **Q: Why favor composition over inheritance?**
  // A: \`extends\` should only be used when "child IS-A parent" truly holds; using it for "has-a" creates tight coupling.

  // **Q: Difference between overriding and overloading?**
  // A: Overloading = same name, different params, compile-time. Overriding = same name, same params, runtime, parent/child.

  // **Q: Why rarely add a setter for every field?**
  // A: A setter bypasses your class's own business rules — expose behavior, not raw data.

  // **Q: IllegalArgumentException vs IllegalStateException?**
  // A: Bad input vs bad current state.

  // **Q: Can a static method be overridden?**
  // A: No — it's "method hiding," resolved at compile time by reference type, not true polymorphism.

  // **Q: What's the equals() contract?**
  // A: Reflexive, symmetric, transitive, consistent, and always false (never throwing) against null.

  // ## Cheat Sheet

  // | Concept | One-Line Rule |
  // |---|---|
  // | Class vs Object | One blueprint, independent state per object |
  // | Primitives vs References | Locals on stack; objects (+ their fields) on heap |
  // | Pass-by-Value | Java copies values — for objects, that value is the reference |
  // | Constructors | Make invalid objects impossible to create |
  // | this | Refers to the current object; disambiguates field vs parameter |
  // | Encapsulation | Expose behavior, not data |
  // | Access Modifiers | Default to private; "no modifier" = package-private |
  // | static vs Instance | static = shared by the class; instance = one per object |
  // | Inheritance | extends acquires parent's fields/methods |
  // | IS-A vs HAS-A | extends only if "child IS-A parent" truly holds |
  // | super | Calls parent constructor/method; super(...) must be first |
  // | Overriding vs Overloading | Overload = compile-time, same class; Override = runtime, parent/child |
  // | @Override | Turns a silent typo bug into a compile error |
  // | Polymorphism | Object's real type decides which method runs |
  // | Abstract Classes | Can't instantiate; forces subclasses to implement |
  // | Interfaces | Pure contract; implement many, extend only one class |
  // | equals/hashCode | Equal objects MUST have equal hash codes |
  // | Enums | Fixed set of values, typos become compile errors |
  // | Exceptions | IllegalArgumentException = bad input; IllegalStateException = bad state |

  // ## Closing Thought

  // Notice how every one of these ideas showed up in the same tiny \`BankAccount\` example across all four posts — that's not a coincidence. OOP isn't 19 disconnected rules; it's one consistent way of thinking about state, access, and responsibility, and a bank account is just concrete enough to make every rule visible at once.

  // If you can explain *why* \`balance\` must be instance and not static, *why* \`setBalance()\` is a bad idea, and *why* forgetting \`hashCode()\` silently breaks a \`HashMap\` — you don't just know Java OOP, you understand it.

  // Happy Coding!
  //     `,
  //   },
];

export default blogs;
