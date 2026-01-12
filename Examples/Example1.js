// length
console.log("hello".length);
console.log("JavaScript".length);
console.log("".length);
console.log("   spaces   ".length);

// charAt()
console.log("JavaScript".charAt(0));
console.log("Hello".charAt(4));
console.log("World".charAt(2));
console.log("ABC".charAt(1));

// slice()
console.log("HelloWorld".slice(0, 5));
console.log("JavaScript".slice(4));
console.log("Programming".slice(-6));
console.log("Coding".slice(1, 4));

// substring()
console.log("HelloWorld".substring(0, 5));
console.log("JavaScript".substring(4));
console.log("Programming".substring(3, 8));
console.log("Coding".substring(1, 4));

// toUpperCase()
console.log("hello".toUpperCase());
console.log("javaScript".toUpperCase());
console.log("world".toUpperCase());
console.log("test".toUpperCase());

// toLowerCase()
console.log("HELLO".toLowerCase());
console.log("JavaScript".toLowerCase());
console.log("WORLD".toLowerCase());
console.log("TEST".toLowerCase());

// trim()
console.log("   Hi   ".trim());
console.log("  JavaScript".trim());
console.log("Hello  ".trim());
console.log("    spaced text    ".trim());

// trimStart()
console.log("   Hi".trimStart());
console.log("   JavaScript".trimStart());
console.log("   Test  ".trimStart());
console.log("       Code".trimStart());

// trimEnd()
console.log("Hi   ".trimEnd());
console.log("JavaScript   ".trimEnd());
console.log("Test     ".trimEnd());
console.log("Code    ".trimEnd());

// includes()
console.log("Hello World".includes("World"));
console.log("JavaScript".includes("Script"));
console.log("Coding is fun".includes("fun"));
console.log("Programming".includes("gram"));

// startsWith()
console.log("JavaScript".startsWith("Java"));
console.log("Hello".startsWith("He"));
console.log("Coding".startsWith("Cod"));
console.log("World".startsWith("W"));

// endsWith()
console.log("JavaScript".endsWith("Script"));
console.log("Hello".endsWith("lo"));
console.log("Coding".endsWith("ing"));
console.log("World".endsWith("d"));

// indexOf()
console.log("banana".indexOf("a"));
console.log("Hello World".indexOf("o"));
console.log("JavaScript".indexOf("S"));
console.log("Programming".indexOf("g"));

// lastIndexOf()
console.log("banana".lastIndexOf("a"));
console.log("Hello World".lastIndexOf("o"));
console.log("JavaScript".lastIndexOf("a"));
console.log("Programming".lastIndexOf("g"));

// replace()
console.log("apple apple".replace("apple", "banana"));
console.log("Hello World".replace("World", "JavaScript"));
console.log("test test".replace("test", "code"));
console.log("Coding fun".replace("fun", "awesome"));

// replaceAll()
console.log("apple apple apple".replaceAll("apple", "banana"));
console.log("test test test".replaceAll("test", "code"));
console.log("111-111-111".replaceAll("1", "9"));
console.log("aaa bbb aaa".replaceAll("aaa", "zzz"));

// split()
console.log("a,b,c".split(","));
console.log("Hello World".split(" "));
console.log("2024-01-01".split("-"));
console.log("JavaScript".split("").slice(0, 4));

// repeat()
console.log("Hi ".repeat(3));
console.log("*".repeat(10));
console.log("JS".repeat(4));
console.log("Hello ".repeat(2));

// padStart()
console.log("5".padStart(3, "0"));
console.log("123".padStart(5, "0"));
console.log("7".padStart(4, "*"));
console.log("42".padStart(6, "#"));

// padEnd()
console.log("5".padEnd(3, "0"));
console.log("123".padEnd(5, "0"));
console.log("7".padEnd(4, "*"));
console.log("42".padEnd(6, "#"));

// search() - simplified examples
console.log("abc123".search("1"));
console.log("Hello 99".search("9"));
console.log("Test123".search("1"));
console.log("NoMatch".search("z"));