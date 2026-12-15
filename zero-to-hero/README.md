# Neural Networks · Zero to Hero

Build up from scalar gradients to character models, GPT, tokenization and the GPT-2 training run. The boards follow Andrej Karpathy’s YouTube playlist, including his Microsoft Build talk in position 8.

[Source playlist](https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ) · [Download 10 Excalidraw boards and Python examples](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/zero-to-hero/Zero-to-Hero-Boards.zip) · [Download the Obsidian folder](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/zero-to-hero/Zero-to-Hero-Obsidian.zip)

**10 lessons · 100 frames.** Open a drawing in Excalidraw and follow its numbers across each row. Choose **Replay** to revisit a chapter or **Open video** to start the talk. Change the diagrams and double-click **Your answer** to write. Predict the Python output before reading the walkthrough. The last three frames contain practice, sketch and code answers, and the practice key.

In Obsidian, unzip the Obsidian download into a vault with the Excalidraw plugin enabled. Open **00 - Zero to Hero Index** and expand a question to choose a frame. Save a separate copy if you want to retry the exercises.

![Scaling query and key scores before softmax](../previews/zero-to-hero-board.png)

## Pick a video

| No. | Drawing | Frames | Python | Video |
| ---: | --- | ---: | --- | --- |
| 01 | [Build micrograd from scratch](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/zero-to-hero/boards/01-Build-micrograd-from-scratch.excalidraw) | 9 | [hero01.py](code/hero01.py) | [2:25:52](https://www.youtube.com/watch?v=VMj-3S1tku0) |
| 02 | [Makemore - a character bigram model](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/zero-to-hero/boards/02-Makemore-a-character-bigram-model.excalidraw) | 8 | [hero02.py](code/hero02.py) | [1:57:45](https://www.youtube.com/watch?v=PaCmpygFfXo) |
| 03 | [Makemore - learn a character embedding](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/zero-to-hero/boards/03-Makemore-learn-a-character-embedding.excalidraw) | 9 | [hero03.py](code/hero03.py) | [1:15:40](https://www.youtube.com/watch?v=TCH_1BHY58I) |
| 04 | [Makemore - activations and BatchNorm](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/zero-to-hero/boards/04-Makemore-activations-and-BatchNorm.excalidraw) | 9 | [hero04.py](code/hero04.py) | [1:55:58](https://www.youtube.com/watch?v=P6sfmUTpUmc) |
| 05 | [Makemore - backpropagation by hand](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/zero-to-hero/boards/05-Makemore-backpropagation-by-hand.excalidraw) | 9 | [hero05.py](code/hero05.py) | [1:55:24](https://www.youtube.com/watch?v=q8SA3rM6ckI) |
| 06 | [Makemore - a WaveNet-style hierarchy](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/zero-to-hero/boards/06-Makemore-a-WaveNet-style-hierarchy.excalidraw) | 9 | [hero06.py](code/hero06.py) | [56:22](https://www.youtube.com/watch?v=t3YJ5hKiMQ0) |
| 07 | [Build GPT from scratch](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/zero-to-hero/boards/07-Build-GPT-from-scratch.excalidraw) | 11 | [hero07.py](code/hero07.py) | [1:56:20](https://www.youtube.com/watch?v=kCc8FmEb1nY) |
| 08 | [State of GPT - from model to assistant](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/zero-to-hero/boards/08-State-of-GPT-from-model-to-assistant.excalidraw) | 9 | [hero08.py](code/hero08.py) | [42:40](https://www.youtube.com/watch?v=bZQun8Y4L2A) |
| 09 | [Build a GPT tokenizer](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/zero-to-hero/boards/09-Build-a-GPT-tokenizer.excalidraw) | 14 | [hero09.py](code/hero09.py) | [2:13:35](https://www.youtube.com/watch?v=zduSFxRajkE) |
| 10 | [Reproduce GPT-2 - 124M](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/zero-to-hero/boards/10-Reproduce-GPT-2-124M.excalidraw) | 13 | [hero10.py](code/hero10.py) | [4:01:26](https://www.youtube.com/watch?v=l8pRSuU81PU) |

## Chapters and code checks

The standalone Python 3 examples use the standard library. Each tests a small part of the lesson. The numbers and diagrams are original study examples.

<details>
<summary>01 · Build micrograd from scratch</summary>

**If the input moves a little, how much will the output move?**

- [08:08](https://www.youtube.com/watch?v=VMj-3S1tku0&t=488s) · A derivative is a local prediction
- [32:10](https://www.youtube.com/watch?v=VMj-3S1tku0&t=1930s) · Read a graph in two directions
- [1:22:28](https://www.youtube.com/watch?v=VMj-3S1tku0&t=4948s) · Add every route back to a value
- [1:43:55](https://www.youtube.com/watch?v=VMj-3S1tku0&t=6235s) · Build a network out of scalars
- [2:01:12](https://www.youtube.com/watch?v=VMj-3S1tku0&t=7272s) · Close the training loop

[Run the example](code/hero01.py) with `python3 code/hero01.py` from this course folder. Expected output follows.

```text
8.0 8.0
3.0
```

</details>

<details>
<summary>02 · Makemore - a character bigram model</summary>

**How can a model learn both the first and last letter of a name?**

- [06:24](https://www.youtube.com/watch?v=PaCmpygFfXo&t=384s) · Turn names into transitions
- [36:17](https://www.youtube.com/watch?v=PaCmpygFfXo&t=2177s) · Read a row as a distribution
- [1:00:50](https://www.youtube.com/watch?v=PaCmpygFfXo&t=3650s) · Give unseen pairs a chance
- [1:10:01](https://www.youtube.com/watch?v=PaCmpygFfXo&t=4201s) · Look up the same row with a neuron

[Run the example](code/hero02.py) with `python3 code/hero02.py` from this course folder. Expected output follows.

```text
[0.4, 0.2, 0.4]
1.609
```

</details>

<details>
<summary>03 · Makemore - learn a character embedding</summary>

**How can a model tell the ending of "an" apart from the ending of "in"?**

- [09:03](https://www.youtube.com/watch?v=TCH_1BHY58I&t=543s) · Predict from several characters
- [12:19](https://www.youtube.com/watch?v=TCH_1BHY58I&t=739s) · Use an embedding table
- [32:49](https://www.youtube.com/watch?v=TCH_1BHY58I&t=1969s) · Score the correct next letter
- [45:40](https://www.youtube.com/watch?v=TCH_1BHY58I&t=2740s) · Tune the step before scaling up
- [53:20](https://www.youtube.com/watch?v=TCH_1BHY58I&t=3200s) · Keep the test names unseen

[Run the example](code/hero03.py) with `python3 code/hero03.py` from this course folder. Expected output follows.

```text
0.462
-0.462
```

</details>

<details>
<summary>04 · Makemore - activations and BatchNorm</summary>

**Why should an untrained network already have a predictable score?**

- [04:19](https://www.youtube.com/watch?v=P6sfmUTpUmc&t=259s) · Audit the very first loss
- [12:59](https://www.youtube.com/watch?v=P6sfmUTpUmc&t=779s) · Keep tanh responsive
- [27:53](https://www.youtube.com/watch?v=P6sfmUTpUmc&t=1673s) · Balance the incoming variance
- [40:40](https://www.youtube.com/watch?v=P6sfmUTpUmc&t=2440s) · Normalize a channel across a batch
- [1:39:55](https://www.youtube.com/watch?v=P6sfmUTpUmc&t=5995s) · Measure a learning step in context

[Run the example](code/hero04.py) with `python3 code/hero04.py` from this course folder. Expected output follows.

```text
[-1.0, 0.0, 1.0]
1.0
2.0
```

</details>

<details>
<summary>05 · Makemore - backpropagation by hand</summary>

**A bias is added once in code. Why does its gradient collect three terms?**

- [13:01](https://www.youtube.com/watch?v=q8SA3rM6ckI&t=781s) · Reverse a broadcast
- [13:01](https://www.youtube.com/watch?v=q8SA3rM6ckI&t=781s) · Transpose the linear map
- [1:26:31](https://www.youtube.com/watch?v=q8SA3rM6ckI&t=5191s) · Collapse the cross-entropy chain
- [1:36:37](https://www.youtube.com/watch?v=q8SA3rM6ckI&t=5797s) · Trace the shared statistics
- [1:50:02](https://www.youtube.com/watch?v=q8SA3rM6ckI&t=6602s) · Test a whole backward pass

[Run the example](code/hero05.py) with `python3 code/hero05.py` from this course folder. Expected output follows.

```text
-0.5
-0.5
```

</details>

<details>
<summary>06 · Makemore - a WaveNet-style hierarchy</summary>

**How does a change in architecture stop turning into a rewrite of the training loop?**

- [09:16](https://www.youtube.com/watch?v=t3YJ5hKiMQ0&t=556s) · Give layers a shared interface
- [21:36](https://www.youtube.com/watch?v=t3YJ5hKiMQ0&t=1296s) · Grow a receptive field in pairs
- [21:36](https://www.youtube.com/watch?v=t3YJ5hKiMQ0&t=1296s) · Reshape without mixing examples
- [38:50](https://www.youtube.com/watch?v=t3YJ5hKiMQ0&t=2330s) · Fix normalization after grouping
- [47:44](https://www.youtube.com/watch?v=t3YJ5hKiMQ0&t=2864s) · Space the taps of a causal filter

[Run the example](code/hero06.py) with `python3 code/hero06.py` from this course folder. Expected output follows.

```text
[3, 7, 11, 15]
[10, 26]
[36]
```

</details>

<details>
<summary>07 · Build GPT from scratch</summary>

**How does one Shakespeare excerpt create many prediction problems?**

- [14:27](https://www.youtube.com/watch?v=kCc8FmEb1nY&t=867s) · Make targets from raw characters
- [22:11](https://www.youtube.com/watch?v=kCc8FmEb1nY&t=1331s) · Start with a bigram baseline
- [51:54](https://www.youtube.com/watch?v=kCc8FmEb1nY&t=3114s) · Mix past context without a loop
- [1:02:00](https://www.youtube.com/watch?v=kCc8FmEb1nY&t=3720s) · Learn what to look for
- [1:21:59](https://www.youtube.com/watch?v=kCc8FmEb1nY&t=4919s) · Run heads side by side
- [1:32:51](https://www.youtube.com/watch?v=kCc8FmEb1nY&t=5571s) · Stack blocks without erasing the input
- [1:48:53](https://www.youtube.com/watch?v=kCc8FmEb1nY&t=6533s) · Generate one token at a time

[Run the example](code/hero07.py) with `python3 code/hero07.py` from this course folder. Expected output follows.

```text
1 2.0
2 2.538
3 3.12
```

</details>

<details>
<summary>08 · State of GPT - from model to assistant</summary>

**Where do plain text, ideal answers and human comparisons enter training?**

- [00:58](https://www.youtube.com/watch?v=bZQun8Y4L2A&t=58s) · Four jobs in the 2023 pipeline
- [13:24](https://www.youtube.com/watch?v=bZQun8Y4L2A&t=804s) · Turn a comparison into feedback
- [18:47](https://www.youtube.com/watch?v=bZQun8Y4L2A&t=1127s) · Notice when variety disappears
- [25:50](https://www.youtube.com/watch?v=bZQun8Y4L2A&t=1550s) · Test several candidate answers
- [32:13](https://www.youtube.com/watch?v=bZQun8Y4L2A&t=1933s) · Give the assistant the right resource

[Run the example](code/hero08.py) with `python3 code/hero08.py` from this course folder. Expected output follows.

```text
36
[40]
```

</details>

<details>
<summary>09 · Build a GPT tokenizer</summary>

**How can five visible letters reach a model as just two numbers?**

- [05:50](https://www.youtube.com/watch?v=zduSFxRajkE&t=350s) · Look through the token boundary
- [18:15](https://www.youtube.com/watch?v=zduSFxRajkE&t=1095s) · Start with 256 possible bytes
- [28:35](https://www.youtube.com/watch?v=zduSFxRajkE&t=1715s) · Count pairs before replacing them
- [34:58](https://www.youtube.com/watch?v=zduSFxRajkE&t=2098s) · Train a second merge
- [42:47](https://www.youtube.com/watch?v=zduSFxRajkE&t=2567s) · Decode by rebuilding the bytes
- [48:21](https://www.youtube.com/watch?v=zduSFxRajkE&t=2901s) · Encode with the saved priorities
- [57:36](https://www.youtube.com/watch?v=zduSFxRajkE&t=3456s) · Draw boundaries before merging
- [1:18:26](https://www.youtube.com/watch?v=zduSFxRajkE&t=4706s) · Separate markers from ordinary text
- [1:43:27](https://www.youtube.com/watch?v=zduSFxRajkE&t=6207s) · Pay for the vocabulary
- [1:51:41](https://www.youtube.com/watch?v=zduSFxRajkE&t=6701s) · Diagnose an unexpected split

[Run the example](code/hero09.py) with `python3 code/hero09.py` from this course folder. Expected output follows.

```text
[98, 256, 97]
baba
```

</details>

<details>
<summary>10 · Reproduce GPT-2 - 124M</summary>

**How do 12 attention heads share a 768-wide residual stream?**

- [13:47](https://www.youtube.com/watch?v=l8pRSuU81PU&t=827s) · Follow one token through GPT-2
- [28:08](https://www.youtube.com/watch?v=l8pRSuU81PU&t=1688s) · Load the checkpoint as a test
- [45:50](https://www.youtube.com/watch?v=l8pRSuU81PU&t=2750s) · Turn a stream into training targets
- [1:06:14](https://www.youtube.com/watch?v=l8pRSuU81PU&t=3974s) · Initialize a fresh model
- [1:22:18](https://www.youtube.com/watch?v=l8pRSuU81PU&t=4938s) · Measure throughput as you optimize
- [2:21:06](https://www.youtube.com/watch?v=l8pRSuU81PU&t=8466s) · Plan an optimizer update
- [2:34:09](https://www.youtube.com/watch?v=l8pRSuU81PU&t=9249s) · Fit one update across workers
- [3:10:21](https://www.youtube.com/watch?v=l8pRSuU81PU&t=11421s) · Keep a held-out stream
- [3:28:23](https://www.youtube.com/watch?v=l8pRSuU81PU&t=12503s) · Score four candidate endings

[Run the example](code/hero10.py) with `python3 code/hero10.py` from this course folder. Expected output follows.

```text
Workers 1 Passes 8
Workers 2 Passes 4
Workers 8 Passes 1
```

</details>

## Sources

See the [course syllabus](https://karpathy.ai/zero-to-hero.html) and [lecture notebooks](https://github.com/karpathy/nn-zero-to-hero). Replay links use video chapter starts, with [conference chapter timings](https://confpad.io/conferences/microsoft-build-2023/state-of-gpt) for [State of GPT](https://www.youtube.com/watch?v=bZQun8Y4L2A). That talk describes the 2023 pipeline.

The GPT example follows the [lecture corrections](https://www.youtube.com/watch?v=kCc8FmEb1nY) on masking and head width. For complete implementations, see [the GPT lecture](https://github.com/karpathy/ng-video-lecture), [minBPE](https://github.com/karpathy/minbpe) and [the GPT-2 training code and errata](https://github.com/karpathy/build-nanogpt#errata).
