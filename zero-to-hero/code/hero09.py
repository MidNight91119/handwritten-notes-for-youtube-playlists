ids = list(b"baba")
vocab = [bytes([i]) for i in range(256)]
for pair in [(97, 98), (98, 97)]:
    vocab.append(b"".join(vocab[i] for i in pair))
    out = []
    i = 0
    while i < len(ids):
        hit = tuple(ids[i:i+2]) == pair
        out.append(len(vocab)-1 if hit else ids[i])
        i += 2 if hit else 1
    ids = out
print(ids)
print(b"".join(vocab[i] for i in ids).decode())
