/* The one place for feature text: one entry per finished feature.
   Groups are what the person is trying to do, in this order. */
window.NETLENS = {
  groups: [
    { id: 'again', title: 'Find it again',
      lede: 'The request you need happened earlier, maybe before a restart.' },
    { id: 'faster', title: 'Make it faster',
      lede: 'Nothing fails, and it is still slow.' }
  ],
  features: [
    {
      id: 'history', group: 'again', title: 'Saved history',
      summary: 'Finished requests are written to disk and are back after a restart. Sessions can be started, named, reopened and deleted, and a size limit (500 MB by default) removes the oldest sessions, then the oldest requests.',
      situation: 'The checkout failed before lunch. You have restarted since.',
      action: 'Turn on History. Each request is written to disk when it finishes, with its headers and bodies.',
      result: 'The session is back after a restart, under the name you gave it. A size limit, 500 MB by default, removes the oldest sessions first.',
      shot: { src: 'img/history.png', w: 1280, h: 475,
        alt: 'The History tool: the list now holds the session Orders page is slow, with Rename and New session buttons; below, the saved session Checkout fails on retry, 6 requests, 16.0 KB, with Open, Rename and Delete.' }
    },
    {
      id: 'search', group: 'again', title: 'Search everywhere',
      summary: 'Find a word, a token or an id in the URLs, headers and bodies of every request: the ones in the list and every session History has saved. Results are grouped by session with the match marked in a short snippet; clicking a match selects the request, opens the right tab and marks the match there.',
      situation: 'A log line gives you one request id and nothing else.',
      action: 'Search everywhere for it: URLs, headers and bodies, in the list and in every saved session.',
      result: 'Matches grouped by session, marked in a short snippet. Click one and netlens opens the session, selects the request and marks the match.',
      shot: { src: 'img/search.png', w: 1280, h: 1040,
        alt: 'Search everywhere for req_9b2f41d3: 2 requests found in the saved session Checkout fails on retry, both POST 500 to api.shop.test/v1/checkout, with the id marked in the response header and the response body.' }
    },
    {
      id: 'audit', group: 'faster', title: 'Performance audit',
      summary: 'Looks through the captured requests for waste you can fix: text sent without compression, static files the client cannot keep, very large responses, the same call sent twice within a few seconds, and bursts of one call per item where a single call would do. Each finding says what it means, what to do, how much could be saved where that can be measured, and lists the requests behind it.',
      situation: 'The orders page is slow, and every request in the list says 200.',
      action: 'Run the Performance audit on the captured requests. It runs only when asked and never touches traffic.',
      result: 'Findings, most important first, each with what to do and the requests behind it. On this capture: 7 findings in 20 requests, about 101.2 KB that could be saved.',
      shot: { src: 'img/audit.png', w: 1280, h: 1270,
        alt: 'The Performance audit of 20 requests: 2 not compressed, 1 not cacheable, 1 large response, 2 duplicate calls, 1 one call per item; about 101.2 KB could be saved. The first finding is open: app.js from cdn.shop.test sent uncompressed, 66.6 KB, about 7.6 KB gzipped.' }
    }
  ]
};
