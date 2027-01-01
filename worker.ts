/** Only runs when this site has no such file. The page a friend's link opens, and its files, come from the deckd-web Worker on the same address. */
const worker = { fetch: (request: Request) => fetch(request) };

export default worker;
