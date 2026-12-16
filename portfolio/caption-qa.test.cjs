const assert = require("node:assert/strict");
const {analyseSrt} = require("./caption-qa.js");
const tests = [
  [
    "empty input",
    "",
    0,
    []
  ],
  [
    "valid CRLF",
    "1\r\n00:00:00,000 --> 00:00:04,000\r\nHello.",
    1,
    []
  ],
  [
    "BOM and Unicode",
    "﻿1\n00:00:00,000 --> 00:00:03,000\nCaffè e tè.",
    1,
    []
  ],
  [
    "invalid timing",
    "1\n00:00:05,000 --> 00:00:01,000\nHi.",
    0,
    [
      "INVALID_TIME"
    ]
  ],
  [
    "missing timing",
    "1\nHello.",
    0,
    [
      "MISSING_TIME"
    ]
  ],
  [
    "overlap",
    "1\n00:00:00,000 --> 00:00:04,000\nHello.\n\n2\n00:00:03,000 --> 00:00:07,000\nWelcome.",
    2,
    [
      "OVERLAP"
    ]
  ],
  [
    "high reading speed",
    "1\n00:00:00,000 --> 00:00:01,000\nThis caption is much too long.",
    1,
    [
      "SPEED"
    ]
  ],
  [
    "line length",
    "1\n00:00:00,000 --> 00:00:10,000\nThis line is intentionally longer than forty-two characters.",
    1,
    [
      "LINE_LENGTH"
    ]
  ],
  [
    "empty cue",
    "1\n00:00:00,000 --> 00:00:03,000",
    1,
    [
      "EMPTY"
    ]
  ],
  [
    "out of order",
    "1\n00:00:04,000 --> 00:00:08,000\nOne.\n\n2\n00:00:01,000 --> 00:00:03,000\nTwo.",
    2,
    [
      "ORDER",
      "OVERLAP"
    ]
  ],
  [
    "missing id",
    "00:00:00,000 --> 00:00:03,000\nHello.",
    1,
    [
      "CUE_ID"
    ]
  ],
  [
    "three lines",
    "1\n00:00:00,000 --> 00:00:06,000\nFirst\nSecond\nThird",
    1,
    [
      "LINE_COUNT"
    ]
  ]
];
for(const [name,input,valid,codes] of tests){const result=analyseSrt(input);assert.equal(result.valid,valid,name);assert.deepEqual(result.flags.map(x=>x.code),codes,name);console.log("PASS",name);}
console.log(tests.length+" tests passed.");
