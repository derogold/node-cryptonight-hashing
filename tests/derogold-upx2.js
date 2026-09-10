"use strict";

const assert = require("assert");
const hashing = require("../");

const fixtures = [
    {
        name: "accepted_branch0",
        convertedBlob: "0100efbf8cd50615648cdc6bb433bd09d505901a4f203529e10fb074078fbb979ba16a4df48bdcceab00004763ad24b81b02008bfd548aa95e7e4d11571839abd436c1e7c1b37afb4b1fa801",
        expectedHash: "6e49d0e9630640ff0d0a388eb26b28128f832360e07f628fa091c8c94f4f0000"
    },
    {
        name: "accepted_branch1",
        convertedBlob: "0100efbf8cd50615648cdc6bb433bd09d505901a4f203529e10fb074078fbb979ba16a4df48bdc6e6d00004763ad24b81b02008bfd548aa95e7e4d11571839abd436c1e7c1b37afb4b1fa801",
        expectedHash: "660acde3bfc56fb2399afa9d762475f5dd4a51633287d95b11937bb79b480500"
    },
    {
        name: "accepted_branch3",
        convertedBlob: "0100efbf8cd50615648cdc6bb433bd09d505901a4f203529e10fb074078fbb979ba16a4df48bdc46e200004763ad24b81b02008bfd548aa95e7e4d11571839abd436c1e7c1b37afb4b1fa801",
        expectedHash: "abb322792486a1099a3829dd1f3bfde7f5f3d165caa20ccd17a37359443e0600"
    },
    {
        name: "false_reject_branch2_a",
        convertedBlob: "0100efbf8cd50615648cdc6bb433bd09d505901a4f203529e10fb074078fbb979ba16a4df48bdc3a3802004763ad24b81b02008bfd548aa95e7e4d11571839abd436c1e7c1b37afb4b1fa801",
        expectedHash: "13b0b0ee10820ff6c6139cf9d2ca29700dd040fdc00966903797b24fa0cc0100",
        badOfastHash: "49aaa136ba7daf5ada48aa7154707a13640c56ebe498d91573b1618092e06cad"
    },
    {
        name: "false_reject_branch2_b",
        convertedBlob: "0100efbf8cd50615648cdc6bb433bd09d505901a4f203529e10fb074078fbb979ba16a4df48bdcb86204004763ad24b81b02008bfd548aa95e7e4d11571839abd436c1e7c1b37afb4b1fa801",
        expectedHash: "588dcafc2f14dc8f93b5e814f4b9000316b298c507cf94fe16aa8781ffff0400",
        badOfastHash: "752f1231bc9226fc133102fae5e55286dbd6ec53ba91e4d6269d74a9816d9072"
    },
    {
        name: "false_reject_branch2_c",
        convertedBlob: "0100efbf8cd50615648cdc6bb433bd09d505901a4f203529e10fb074078fbb979ba16a4df48bdc108e04004763ad24b81b02008bfd548aa95e7e4d11571839abd436c1e7c1b37afb4b1fa801",
        expectedHash: "d8779a964ac53e2e4b6969a368985e35dca00a9dfe525f9dde66625cfdbf0400",
        badOfastHash: "98a0ea43914c0c903cc620fab5ed2caf4ecf30b96ed43dc0a0929cf6ac442b1b"
    }
];

for (const fixture of fixtures) {
    const actual = hashing.cryptonight_plex(Buffer.from(fixture.convertedBlob, "hex"), 8).toString("hex");
    assert.strictEqual(actual, fixture.expectedHash, fixture.name);
    if (fixture.badOfastHash) {
        assert.notStrictEqual(actual, fixture.badOfastHash, `${fixture.name}: known -Ofast miscompile hash`);
    }
    console.log(`${fixture.name}: ${actual}`);
}

console.log(`DeroGold UPX2 vectors passed: ${fixtures.length}/${fixtures.length}`);
