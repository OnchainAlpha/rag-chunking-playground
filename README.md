# RAG chunking playground

**[Try the live demo →](https://onchainalpha.github.io/rag-chunking-playground/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Experiment with retrieval-augmented generation (RAG) chunking in a browser. Compare the best matching passage, its exact word range and the cost of processing overlapping text.

![A sample partner brief beside three ranked passages and their matching query terms.](preview.png)

## Try it in your browser

Search for **workshop recording**. Move the overlap to zero and compare the number of repeated words. Try a five-word window to see how a phrase can straddle two chunks.

Each distinct query term adds one point if the passage contains it. Repetition adds no points. Ties favor the earliest word position. The preview shows the top three passages.

This retrieval-augmented generation demo counts words and matches keywords locally. It uses no embedding model or API. Punctuation inside a word can split it into multiple search terms.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { retrieve } = require("./model.js");
const result = retrieve("a b c d e", "d", 3, 1);
console.log(result.chunks[0].content); // c d e
console.log(result.processed); // 6 words including one repeated word
```

[Download the demo](https://github.com/OnchainAlpha/rag-chunking-playground/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20rag-chunking-playground) to request access. Mention `rag-chunking-playground` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
