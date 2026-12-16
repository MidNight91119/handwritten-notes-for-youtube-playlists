# How language models work · Active recall

[Complete AI Bootcamp](https://www.youtube.com/watch?v=G-l9gNeaYY4&t=91s) · Harkirat Singh · 15 December 2026

[32-page handwritten notebook](AI-Bootcamp-Language-Models.pdf#page=1) · [MCQs](AI-Bootcamp-Language-Models.pdf#page=20) · [Gotchas](AI-Bootcamp-Language-Models.pdf#page=25) · [Interview practice](AI-Bootcamp-Language-Models.pdf#page=27) · [Closed-book test](AI-Bootcamp-Language-Models.pdf#page=30)

## How to use the cards

Answer out loud before expanding a question. Give yourself 2 for a correct explanation with an example, 1 if you needed a clue and 0 if you missed it. Retry every 0 or 1 tomorrow. A lucky guess gets 1.

## Review schedule

Start when you first study the notebook. Record a score after each review. Retry missed cards the following day, even between scheduled reviews.

- [ ] **Today** · Attempt the closed-book map on page 30. Check page 31 only after drawing.  Score … / …
- [ ] **Day 1** · Answer cards 1 to 10, then check just the steps you missed.  Score … / …
- [ ] **Day 3** · Answer cards 11 to 18 and try all 18 MCQs on pages 20 to 22.  Score … / …
- [ ] **Day 7** · Explain the two different softmax operations. Try cards 19 to 24.  Score … / …
- [ ] **Day 14** · Try cards 25 to 30 aloud. Give a counterexample for every weak answer.  Score … / …
- [ ] **Day 30** · Redraw the model using a different sentence. Retest the five hardest cards.  Score … / …

## Missed questions

| Date | Card | What fooled me | Example for my next try |
| --- | --- | --- | --- |
|  |  |  |  |

## Foundations

<details>
<summary>01 · What happens to a dot product if you double exactly one of the vectors?</summary>

Doubling one input doubles its dot product with the other. A zero product stays zero.

[Review page 2](AI-Bootcamp-Language-Models.pdf#page=2)
</details>

<details>
<summary>02 · Multiply [1,2,10] by a column [2,5,4]. Can a length-4 vector use that column?</summary>

The second column gives 1 x 2 + 2 x 5 + 10 x 4 = 52. Four input entries cannot multiply a three-row matrix.

[Review page 3](AI-Bootcamp-Language-Models.pdf#page=3)
</details>

<details>
<summary>03 · Can two classifiers have equal accuracy but different log losses? Give numbers.</summary>

Yes. Two correct predictions at 0.55 and 0.90 give different costs of about 0.598 and 0.105.

[Review page 4](AI-Bootcamp-Language-Models.pdf#page=4)
</details>

<details>
<summary>04 · Where are the biases in a fully connected 2 to 3 to 2 network?</summary>

The three hidden neurons and two output neurons each have a bias. Inputs add no trainable biases.

[Review page 5](AI-Bootcamp-Language-Models.pdf#page=5)
</details>

<details>
<summary>05 · Can a final softmax alone turn a linear class boundary into a curved one?</summary>

No. Softmax preserves score order. If the affine class scores tie on a line, this stays the decision boundary.

[Review page 6](AI-Bootcamp-Language-Models.pdf#page=6)
</details>

<details>
<summary>06 · How would you find out which digits a classifier confuses most often?</summary>

Inspect a confusion matrix with actual digits on rows and predicted digits on columns. Look for large off-diagonal cells.

[Review page 7](AI-Bootcamp-Language-Models.pdf#page=7)
</details>

## Tokens and attention

<details>
<summary>07 · Can the same text occupy different numbers of tokens in two models? Why?</summary>

Yes. Vocabularies and merge ranks vary. A frequent whole word for one tokenizer might take multiple pieces in another.

[Review page 8](AI-Bootcamp-Language-Models.pdf#page=8)
</details>

<details>
<summary>08 · For abc, a+b outranks b+c. Those are the only rules. Which pieces remain?</summary>

Merge a+b first. With no rule for ab+c, the final pieces are ab and c.

[Review page 9](AI-Bootcamp-Language-Models.pdf#page=9)
</details>

<details>
<summary>09 · The word money occurs twice with the same ID. What stays the same and what can change?</summary>

The shared token ID retrieves the same embedding. Its learned position vectors and available context can differ.

[Review page 10](AI-Bootcamp-Language-Models.pdf#page=10)
</details>

<details>
<summary>10 · Are Q, K and V learned directly? What changes when you change the prompt?</summary>

The projection matrices are model parameters. Q, K and V are activations computed from the current rows.

[Review page 11](AI-Bootcamp-Language-Models.pdf#page=11)
</details>

<details>
<summary>11 · How many entries does a six-position causal mask allow, including the diagonal?</summary>

The rows expose 1 + 2 + 3 + 4 + 5 + 6 = 21 cells including their diagonals.

[Review page 12](AI-Bootcamp-Language-Models.pdf#page=12)
</details>

<details>
<summary>12 · Can changing only the last value in a five-token causal layer alter the output at position four?</summary>

No. The last key is masked for that row. Its weight is zero, so changing that value has no effect there.

[Review page 13](AI-Bootcamp-Language-Models.pdf#page=13)
</details>

## Blocks and prediction

<details>
<summary>13 · Two heads return three features each. How wide is their concatenation?</summary>

Two width-3 heads concatenate to width 6. An output projection can then restore the model width.

[Review page 14](AI-Bootcamp-Language-Models.pdf#page=14)
</details>

<details>
<summary>14 · A 3 to 12 to 3 shared MLP sees a sixth position. What grows, and what stays fixed?</summary>

Only the amount of computation and temporary storage changes. Each position reuses the same two maps and biases.

[Review page 15](AI-Bootcamp-Language-Models.pdf#page=15)
</details>

<details>
<summary>15 · Which axis does attention normalize over? Which axis does the output normalize over?</summary>

Attention normalizes over visible positions for a given query. The output normalizes over possible next token IDs.

[Review page 16](AI-Bootcamp-Language-Models.pdf#page=16)
</details>

<details>
<summary>16 · A unique logit wins at temperature 1. What changes if temperature doubles?</summary>

With a unique highest logit, its probability goes down at higher positive T, but its rank stays first.

[Review page 17](AI-Bootcamp-Language-Models.pdf#page=17)
</details>

<details>
<summary>17 · During next-token training on A B C D, which position predicts D?</summary>

The state at C predicts D, while seeing only A, B and C.

[Review page 18](AI-Bootcamp-Language-Models.pdf#page=18)
</details>

<details>
<summary>18 · A forbidden future score rises from 9 to 90. How does that change the prediction at B?</summary>

Nothing changes for B. Replacing the masked entry by negative infinity before softmax makes its weight zero in either case.

[Review page 19](AI-Bootcamp-Language-Models.pdf#page=19)
</details>

## Interview · Explain

<details>
<summary>19 · Where does order enter a GPT-2 prompt?</summary>

The token table gives an identity vector. A learned position row adds index information before the first block. Causal masking restricts access to earlier or equal positions. Swap two IDs and explain which position vectors stay put.

[Review page 10](AI-Bootcamp-Language-Models.pdf#page=10)
</details>

<details>
<summary>20 · Why do we use a bias in a neuron?</summary>

For z = xW + b, the bias lets the zero crossing move away from the origin. With one feature, z = 2x - 6 turns positive above 3. Without the offset, the threshold would be 0. Draw both thresholds before mentioning ReLU.

[Review page 5](AI-Bootcamp-Language-Models.pdf#page=5)
</details>

<details>
<summary>21 · What makes a small vocabulary expensive?</summary>

A fixed context holds a limited number of tokens. Shorter pieces can consume it faster and increase attention work. A larger vocabulary costs more rows in the embedding table and more output scores. Compare token counts on code, ordinary text and unfamiliar names.

[Review page 8](AI-Bootcamp-Language-Models.pdf#page=8)
</details>

<details>
<summary>22 · How do you diagnose a digit classifier?</summary>

Use held-out examples. Put true classes in rows and predictions in columns of a confusion matrix. Inspect off-diagonal counts and normalize each row to see which true classes fail often. High accuracy can hide a rare class. Ask for per-class recall.

[Review page 7](AI-Bootcamp-Language-Models.pdf#page=7)
</details>

## Interview · Derive

<details>
<summary>23 · Why do keys and values need separate projections?</summary>

A key determines relevance to a query. The value determines the transmitted content. Separate maps let a token match on one feature and send another. Sharing them is possible but imposes a constraint. Change one value while fixing Q and K. The weights stay the same.

[Review page 11](AI-Bootcamp-Language-Models.pdf#page=11)
</details>

<details>
<summary>24 · Where does the square root in attention come from?</summary>

If independent centered query and key coordinates have unit variance, each product has variance one. Summing d such terms gives variance d. Dividing by sqrt(d) keeps the scale near one. These assumptions motivate a scale. Learned coordinates need not be independent.

[Review page 12](AI-Bootcamp-Language-Models.pdf#page=12)
</details>

<details>
<summary>25 · Does the MLP mix different positions?</summary>

The same network processes each row separately. Earlier attention has already mixed information across positions, so two instances of the same word can arrive with different context and leave differently. Name both axes of a 5 x 12 intermediate tensor.

[Review page 15](AI-Bootcamp-Language-Models.pdf#page=15)
</details>

<details>
<summary>26 · What does a residual connection buy us?</summary>

The block can learn an update to a representation. If the update is zero, the input survives. Gradients also have an identity path through the addition. Both summands must have the same shape. If heads return width 12 and the stream is 8, project 12 to 8.

[Review page 14](AI-Bootcamp-Language-Models.pdf#page=14)
</details>

## Interview · Debug

<details>
<summary>27 · Why can training run in parallel but decoding cannot?</summary>

In training every target is known. A causal mask allows all prefix predictions in one pass. During generation the input to the next step depends on the token actually chosen at this step. Predicting a whole batch of sequences is a different source of parallelism.

[Review page 18](AI-Bootcamp-Language-Models.pdf#page=18)
</details>

<details>
<summary>28 · What does a KV cache save, and what grows?</summary>

A decoder stores old keys and values per layer. For a new token it computes fresh projections and compares its query with stored keys. Reusing the prefix saves work while cache memory grows with length. For standard attention, doubling the cached length doubles its K and V storage.

[Review page 18](AI-Bootcamp-Language-Models.pdf#page=18)
</details>

<details>
<summary>29 · A padded batch gives strange completions. What do you check?</summary>

Verify the padding mask as well as the causal mask. Check position IDs, then gather each example's last real row for next-token scoring. Compare that first distribution with an unpadded run. Right padding can make the final physical row a padding position.

[Review page 16](AI-Bootcamp-Language-Models.pdf#page=16)
</details>

<details>
<summary>30 · Can high confidence guarantee a correct fact?</summary>

The probabilities describe continuation under the model and prompt. They do not directly measure factual truth. Check against trusted evidence and evaluate on held-out tasks with explicit correctness criteria. Changing temperature changes sampling. It does not teach a missing fact.

[Review page 17](AI-Bootcamp-Language-Models.pdf#page=17)
</details>
