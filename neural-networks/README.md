# Neural networks

Trace a handwritten digit through a network, update weights, follow the attention calculation and explore how generative models work. The final talk is the guest lesson by Welch Labs.

[Source playlist](https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi) · [Download 10 Excalidraw boards and Python examples](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/neural-networks/Neural-Networks-Boards.zip) · [Download the Obsidian folder](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/neural-networks/Neural-Networks-Obsidian.zip)

[Handwritten notebook · 44 pages](Neural-Networks.pdf) · [Individual lesson PDFs](lessons/)

**10 lessons · 85 frames.** Open a drawing in Excalidraw and follow its numbers across each row. Choose **Replay** to revisit a chapter or **Open video** to start the talk. Change the diagrams and double-click **Your answer** to write. Predict the Python output before reading the walkthrough. The last three frames contain practice, sketch and code answers, and the practice key.

In Obsidian, unzip the Obsidian download into a vault with the Excalidraw plugin enabled. Open **00 - Neural Networks Index** and expand a question to choose a frame. Save a separate copy if you want to retry the exercises.

![A worked attention calculation](../previews/neural-networks-board.png)

## Pick a video

| No. | Drawing | Frames | Python | Video | PDF |
| ---: | --- | ---: | --- | --- | --- |
| 01 | [Inside a neural network](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/neural-networks/boards/01-Inside-a-neural-network.excalidraw) | 8 | [nn01.py](code/nn01.py) | [18:40](https://www.youtube.com/watch?v=aircAruvnKk) | [Notes](lessons/01-What-is-a-neural-network.pdf) |
| 02 | [Gradient descent](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/neural-networks/boards/02-Gradient-descent.excalidraw) | 8 | [nn02.py](code/nn02.py) | [20:33](https://www.youtube.com/watch?v=IHZwWFHWa-w) | [Notes](lessons/02-Gradient-descent.pdf) |
| 03 | [Backpropagation by intuition](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/neural-networks/boards/03-Backpropagation-by-intuition.excalidraw) | 8 | [nn03.py](code/nn03.py) | [12:47](https://www.youtube.com/watch?v=Ilg3gGewQ5U) | [Notes](lessons/03-Backpropagation-intuitively.pdf) |
| 04 | [Backpropagation calculus](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/neural-networks/boards/04-Backpropagation-calculus.excalidraw) | 8 | [nn04.py](code/nn04.py) | [10:18](https://www.youtube.com/watch?v=tIeHLnjs5U8) | [Notes](lessons/04-Backpropagation-calculus.pdf) |
| 05 | [Large language models](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/neural-networks/boards/05-Large-language-models.excalidraw) | 8 | [nn05.py](code/nn05.py) | [07:58](https://www.youtube.com/watch?v=LPZh9BOjkQs) | [Notes](lessons/05-Large-language-models.pdf) |
| 06 | [Inside a transformer](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/neural-networks/boards/06-Inside-a-transformer.excalidraw) | 8 | [nn06.py](code/nn06.py) | [27:14](https://www.youtube.com/watch?v=wjZofJX0v4M) | [Notes](lessons/06-Transformers.pdf) |
| 07 | [Attention in transformers](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/neural-networks/boards/07-Attention-in-transformers.excalidraw) | 9 | [nn07.py](code/nn07.py) | [26:10](https://www.youtube.com/watch?v=eMlx5fFNoYc) | [Notes](lessons/07-Attention-in-transformers.pdf) |
| 08 | [How models might store facts](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/neural-networks/boards/08-How-models-might-store-facts.excalidraw) | 9 | [nn08.py](code/nn08.py) | [22:43](https://www.youtube.com/watch?v=9-Jl0dxWQs8) | [Notes](lessons/08-How-LLMs-store-facts.pdf) |
| 09 | [Cross-entropy and compression](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/neural-networks/boards/09-Cross-entropy-and-compression.excalidraw) | 9 | [nn09.py](code/nn09.py) | [33:51](https://www.youtube.com/watch?v=GlYgs6v2YfU) | [Notes](lessons/09-Cross-entropy-and-compression.pdf) |
| 10 | [Generating images and video](https://raw.githubusercontent.com/MidNight91119/handwritten-notes-for-youtube-playlists/main/neural-networks/boards/10-Generating-images-and-video.excalidraw) | 10 | [nn10.py](code/nn10.py) | [37:20](https://www.youtube.com/watch?v=iv-5mZ_9CPY) | [Notes](lessons/10-Generating-images-and-video.pdf) |

## Chapters and code checks

The standalone Python 3 examples use the standard library. Each tests a small part of the lesson. The numbers and diagrams are original study examples.

<details>
<summary>01 · Inside a neural network</summary>

**How does a 28 × 28 picture become one prediction?**

- [03:03](https://www.youtube.com/watch?v=aircAruvnKk&t=183s) · Read the winning digit
- [09:27](https://www.youtube.com/watch?v=aircAruvnKk&t=567s) · Make a thin stroke stand out
- [10:57](https://www.youtube.com/watch?v=aircAruvnKk&t=657s) · Turn a sum into an activation
- [13:26](https://www.youtube.com/watch?v=aircAruvnKk&t=806s) · Count every trainable number

[Run the example](code/nn01.py) with `python3 code/nn01.py` from this course folder. Expected output follows.

```text
0.953 0.047
```

</details>

<details>
<summary>02 · Gradient descent</summary>

**A classifier picks the right digit. Why does training still have work to do?**

- [03:36](https://www.youtube.com/watch?v=IHZwWFHWa-w&t=216s) · Measure the size of a miss
- [06:00](https://www.youtube.com/watch?v=IHZwWFHWa-w&t=360s) · Take a downhill step
- [07:26](https://www.youtube.com/watch?v=IHZwWFHWa-w&t=446s) · Move several weights at once
- [13:01](https://www.youtube.com/watch?v=IHZwWFHWa-w&t=781s) · Separate learning from memorising

[Run the example](code/nn02.py) with `python3 code/nn02.py` from this course folder. Expected output follows.

```text
4.0 4.0
3.0 1.0
2.5 0.25
```

</details>

<details>
<summary>03 · Backpropagation by intuition</summary>

**The input shows a 2. Which scores should rise and which should fall?**

- [01:43](https://www.youtube.com/watch?v=Ilg3gGewQ5U&t=103s) · Two passes through one example
- [05:14](https://www.youtube.com/watch?v=Ilg3gGewQ5U&t=314s) · Trace the strongest influence
- [07:42](https://www.youtube.com/watch?v=Ilg3gGewQ5U&t=462s) · Combine competing requests
- [09:33](https://www.youtube.com/watch?v=Ilg3gGewQ5U&t=573s) · Average a small shuffled batch

[Run the example](code/nn03.py) with `python3 code/nn03.py` from this course folder. Expected output follows.

```text
0.1
1.02
```

</details>

<details>
<summary>04 · Backpropagation calculus</summary>

**Which intermediate values separate a weight from the cost?**

- [01:01](https://www.youtube.com/watch?v=tIeHLnjs5U8&t=61s) · Read a computation graph
- [03:45](https://www.youtube.com/watch?v=tIeHLnjs5U8&t=225s) · Multiply local derivatives
- [05:46](https://www.youtube.com/watch?v=tIeHLnjs5U8&t=346s) · Reuse the same upstream signal
- [08:28](https://www.youtube.com/watch?v=tIeHLnjs5U8&t=508s) · Add all paths into the loss

[Run the example](code/nn04.py) with `python3 code/nn04.py` from this course folder. Expected output follows.

```text
-0.2
-0.2
```

</details>

<details>
<summary>05 · Large language models</summary>

**If mat is most likely, why might the model finish the sentence with rug?**

- [00:51](https://www.youtube.com/watch?v=LPZh9BOjkQs&t=51s) · Sample a continuation
- [01:28](https://www.youtube.com/watch?v=LPZh9BOjkQs&t=88s) · Learn from ordinary text
- [03:45](https://www.youtube.com/watch?v=LPZh9BOjkQs&t=225s) · Learn which replies people prefer
- [05:10](https://www.youtube.com/watch?v=LPZh9BOjkQs&t=310s) · Let the context change a word

[Run the example](code/nn05.py) with `python3 code/nn05.py` from this course folder. Expected output follows.

```text
mat
rug
sofa
```

</details>

<details>
<summary>06 · Inside a transformer</summary>

**What happens after a generative pre-trained transformer reads The small cat?**

- [03:03](https://www.youtube.com/watch?v=wjZofJX0v4M&t=183s) · Follow a token through a block
- [12:27](https://www.youtube.com/watch?v=wjZofJX0v4M&t=747s) · Choose a column and compare directions
- [20:22](https://www.youtube.com/watch?v=wjZofJX0v4M&t=1222s) · Score the possible next tokens
- [23:55](https://www.youtube.com/watch?v=wjZofJX0v4M&t=1435s) · Control the spread with temperature

[Run the example](code/nn06.py) with `python3 code/nn06.py` from this course folder. Expected output follows.

```text
[86.7, 11.7, 1.6]
[66.5, 24.5, 9.0]
[50.6, 30.7, 18.6]
```

</details>

<details>
<summary>07 · Attention in transformers</summary>

**In small black cat, which words describe cat and what information do they carry?**

- [04:29](https://www.youtube.com/watch?v=eMlx5fFNoYc&t=269s) · Make three views of the same token
- [07:41](https://www.youtube.com/watch?v=eMlx5fFNoYc&t=461s) · Compute matching weights
- [11:08](https://www.youtube.com/watch?v=eMlx5fFNoYc&t=668s) · Block the future during training
- [13:10](https://www.youtube.com/watch?v=eMlx5fFNoYc&t=790s) · Mix the messages and add them back
- [19:19](https://www.youtube.com/watch?v=eMlx5fFNoYc&t=1159s) · Run several heads in parallel

[Run the example](code/nn07.py) with `python3 code/nn07.py` from this course folder. Expected output follows.

```text
[1.665, 2.245]
```

</details>

<details>
<summary>08 · How models might store facts</summary>

**How might a model associate Michael Jordan with basketball?**

- [02:15](https://www.youtube.com/watch?v=9-Jl0dxWQs8&t=135s) · Bring two clues to one position
- [04:38](https://www.youtube.com/watch?v=9-Jl0dxWQs8&t=278s) · Represent a feature as a direction
- [07:44](https://www.youtube.com/watch?v=9-Jl0dxWQs8&t=464s) · Use one row as a detector
- [12:10](https://www.youtube.com/watch?v=9-Jl0dxWQs8&t=730s) · Write a feature with a column
- [17:37](https://www.youtube.com/watch?v=9-Jl0dxWQs8&t=1057s) · Share dimensions across features

[Run the example](code/nn08.py) with `python3 code/nn08.py` from this course folder. Expected output follows.

```text
[0, 0, 0, 1]
(1, 1, 1)
```

</details>

<details>
<summary>09 · Cross-entropy and compression</summary>

**Can a compressor help identify the language of a short text?**

- [00:00](https://www.youtube.com/watch?v=GlYgs6v2YfU&t=0s) · Predict a pattern and save bytes
- [03:02](https://www.youtube.com/watch?v=GlYgs6v2YfU&t=182s) · Spend short codes on common moves
- [07:15](https://www.youtube.com/watch?v=GlYgs6v2YfU&t=435s) · Read cross-entropy from area
- [14:55](https://www.youtube.com/watch?v=GlYgs6v2YfU&t=895s) · Turn next-token guesses into loss
- [26:13](https://www.youtube.com/watch?v=GlYgs6v2YfU&t=1573s) · Distil a distribution into a student

[Run the example](code/nn09.py) with `python3 code/nn09.py` from this course folder. Expected output follows.

```text
2.625 1.75 0.875
```

</details>

<details>
<summary>10 · Generating images and video</summary>

**How can a model judge whether a picture fits the caption desert tree?**

- [03:58](https://www.youtube.com/watch?v=iv-5mZ_9CPY&t=238s) · Connect a caption to a picture
- [10:43](https://www.youtube.com/watch?v=iv-5mZ_9CPY&t=643s) · Make labelled examples from noise
- [16:14](https://www.youtube.com/watch?v=iv-5mZ_9CPY&t=974s) · View an image as a point
- [23:00](https://www.youtube.com/watch?v=iv-5mZ_9CPY&t=1380s) · Compare two reverse samplers
- [30:18](https://www.youtube.com/watch?v=iv-5mZ_9CPY&t=1818s) · Steer the reverse process
- [01:13](https://www.youtube.com/watch?v=iv-5mZ_9CPY&t=73s) · Keep a clip coherent over time

[Run the example](code/nn10.py) with `python3 code/nn10.py` from this course folder. Expected output follows.

```text
0 2
1 5
2 8
```

</details>

## Sources

The [original playlist](https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi) includes the introductory language model lesson, the cross-entropy lesson and the guest video from Welch Labs. Replay times follow the linked [handwritten notebook](Neural-Networks.pdf).
